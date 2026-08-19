<?php
// Server-side validation for a proposed shift change, used by the Shift Change Console
// in app.js before it commits a request to DB.shiftRequests.
//
// This endpoint deliberately performs NO writes. Persistence for shift requests goes
// through the same path as every other table — saveDB() -> state_save.php — so there is
// only ever one writer. What lives here is the part that genuinely belongs on the server:
// checking a proposal against the authoritative roster, leave book and pending queue,
// and reporting how shift coverage changes if the request is approved.
declare(strict_types=1);

require __DIR__ . '/db.php';
header('Content-Type: application/json');

// Saturdays run a skeleton crew by design, so they carry a lower floor than weekdays.
const MIN_SATURDAY = 1;

// Overlapping day shifts, no night duty. Must stay in step with SHIFTS in app.js.
// `min` is the weekday cover floor per shift — the Opening Shift is worked by specific
// individuals, so one person on it is normal rather than a shortfall.
const SHIFTS = [
    'opening' => ['label' => 'Opening Shift', 'start' => '06:00', 'end' => '16:00', 'min' => 1],
    'early'   => ['label' => 'Early Shift',   'start' => '08:00', 'end' => '17:00', 'min' => 2],
    'late'    => ['label' => 'Late Shift',    'start' => '09:00', 'end' => '18:00', 'min' => 2],
];
// Only the standard shifts are handed out by the automatic fallback; the Opening Shift
// is assigned deliberately in Settings › Shift plan. This list and its ORDER must match
// FALLBACK_SHIFTS in app.js — the derivation indexes into it by hash.
const FALLBACK_SHIFTS = ['early', 'late'];
const SAT_GROUPS = ['none', 'A', 'B'];
const SAT_LB = ['none' => 'No Saturday duty', 'A' => 'Group A', 'B' => 'Group B'];

/**
 * FNV-1a 32-bit — a byte-for-byte port of hash32() in app.js so the server derives the
 * same fallback assignment the client shows. Employee ids are ASCII, so iterating bytes
 * here matches charCodeAt() there. PHP's 64-bit ints hold the intermediate product
 * exactly (2^32 * 16777619 < 2^63), and the mask reproduces Math.imul's low-32-bit result.
 */
function hash32(string $s): int
{
    $h = 2166136261;
    $len = strlen($s);
    for ($i = 0; $i < $len; $i++) {
        $h ^= ord($s[$i]);
        $h = ($h * 16777619) & 0xFFFFFFFF;
    }
    return $h;
}

/**
 * HR's assignment for an employee, falling back to a derived default. Mirrors
 * shiftPlanFor() in app.js — $h is already masked non-negative, so PHP's >> matches
 * JavaScript's >>> here.
 */
function shiftPlanFor(string $empId, array $stored): array
{
    $keys = FALLBACK_SHIFTS;
    $n = count($keys);
    $h = hash32('shift:' . $empId);
    $plan = [
        'wk'       => $keys[$h % $n],
        'sat'      => SAT_GROUPS[($h >> 5) % count(SAT_GROUPS)],
        'satShift' => $keys[($h >> 11) % $n],
    ];
    if (isset($stored[$empId]) && is_array($stored[$empId])) {
        foreach (['wk', 'sat', 'satShift'] as $k) {
            if (isset($stored[$empId][$k]) && $stored[$empId][$k] !== '') $plan[$k] = $stored[$empId][$k];
        }
    }
    return $plan;
}

/** Which rotation group stands the Saturday of this week. date('W') is the ISO week. */
function satGroupOn(DateTime $d): string
{
    return ((int)$d->format('W')) % 2 === 0 ? 'A' : 'B';
}

function jsonFail(int $code, string $msg): void
{
    http_response_code($code);
    echo json_encode(['error' => $msg]);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) jsonFail(400, 'Invalid JSON body');

$empId     = trim((string)($data['empId'] ?? ''));
$mode      = trim((string)($data['mode'] ?? 'reassign'));
$toShift   = trim((string)($data['toShift'] ?? ''));
$withEmpId = trim((string)($data['withEmpId'] ?? ''));
$excludeId = trim((string)($data['excludeId'] ?? ''));   // set when re-validating an edit
// A request covers a period. `date` is still accepted for a single day.
$start = trim((string)($data['start'] ?? $data['date'] ?? ''));
$end   = trim((string)($data['end']   ?? $start));

if ($empId === '') jsonFail(400, 'empId is required');
if (!in_array($mode, ['reassign', 'swap'], true)) jsonFail(400, 'mode must be reassign or swap');
$mkDate = function (string $s, string $field): DateTime {
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $s)) jsonFail(400, "$field must be YYYY-MM-DD");
    $d = DateTime::createFromFormat('!Y-m-d', $s);
    if (!$d || $d->format('Y-m-d') !== $s) jsonFail(400, "$field is not a real calendar date");
    return $d;
};
$dStart = $mkDate($start, 'start');
$dEnd   = $mkDate($end, 'end');
if ($end < $start) jsonFail(400, 'end must be on or after start');
if ((int)$dStart->diff($dEnd)->format('%a') > 366) jsonFail(400, 'period cannot exceed one year');

$isRange = $end !== $start;
$date    = $start;      // the day the figures are anchored on, for single-day requests
$d       = $dStart;

/* Days the request actually changes. A period covers weekdays only — Saturday staffing
   follows the rotation groups, so Saturdays keep their assigned shift. A single-day
   request filed on a Saturday still applies. Mirrors srCoversDay() in app.js. */
$covered = [];
for ($c = clone $dStart; $c <= $dEnd; $c->modify('+1 day')) {
    $n = (int)$c->format('N');
    if ($n === 7) continue;                 // Sunday
    if ($n === 6 && $isRange) continue;     // Saturdays excluded from periods
    $covered[] = $c->format('Y-m-d');
}
$isSunday   = !$isRange && (int)$d->format('N') === 7;
$isSaturday = !$isRange && (int)$d->format('N') === 6;
// Per-shift floors are resolved in the coverage loop; $isSaturday lowers them all to 1.

// ---------- load the authoritative state ----------
$employees = [];
foreach ($pdo->query("SELECT id, emp_no, first_name, last_name, dept, pos, archived FROM employees") as $r) {
    $employees[$r['id']] = [
        'id'    => $r['id'],
        'empNo' => $r['emp_no'],
        'name'  => trim($r['first_name'] . ' ' . $r['last_name']),
        'dept'  => $r['dept'],
        'pos'   => $r['pos'],
        'archived' => (bool)$r['archived'],
    ];
}
if (!$employees) jsonFail(409, 'No employees on file yet — seed the database first.');

$holidays = [];
$storedPlan = [];
// shift_plan was added after the first release; fall back for installs without it.
try {
    $srow = $pdo->query("SELECT holidays, shift_plan FROM settings WHERE id=1")->fetch();
    if ($srow && !empty($srow['shift_plan'])) $storedPlan = json_decode($srow['shift_plan'], true) ?: [];
} catch (PDOException $e) {
    $srow = $pdo->query("SELECT holidays FROM settings WHERE id=1")->fetch();
}
if ($srow && $srow['holidays']) {
    foreach (json_decode($srow['holidays'], true) ?: [] as $h) {
        if (!empty($h['date'])) $holidays[$h['date']] = $h['name'] ?? 'Holiday';
    }
}

// Approved leave overlapping the period. Per-day, so a two-day absence inside a
// month-long request only removes those two days.
$leaveDays = [];   // empId => [date => type]
$q = $pdo->prepare("SELECT emp_id, type, start_date, end_date FROM leaves
                    WHERE status='Approved' AND start_date <= ? AND end_date >= ?");
$q->execute([$end, $start]);
foreach ($q as $r) {
    foreach ($covered as $ds) {
        if ($ds >= $r['start_date'] && $ds <= $r['end_date']) $leaveDays[$r['emp_id']][$ds] = $r['type'];
    }
}
$leaveOn = function (string $id, string $ds) use ($leaveDays) { return $leaveDays[$id][$ds] ?? null; };

// Every shift request overlapping the period.
$overlapping = [];
$q = $pdo->prepare("SELECT * FROM shift_requests WHERE start_date <= ? AND end_date >= ?");
$q->execute([$end, $start]);
foreach ($q as $r) $overlapping[] = $r;

/* Mirrors srCoversDay() in app.js: does an existing request change $ds? */
$reqCovers = function (array $r, string $ds): bool {
    if ($ds < $r['start_date'] || $ds > $r['end_date']) return false;
    $n = (int)(new DateTime($ds))->format('N');
    if ($n === 7) return false;
    if ($n === 6 && $r['end_date'] !== $r['start_date']) return false;
    return true;
};

// ---------- effective roster, per covered day ----------
$plans = [];
foreach ($employees as $id => $e) {
    if ($e['archived']) continue;
    $plans[$id] = shiftPlanFor($id, $storedPlan);
}
/* Rostered per the plan alone, before any approved swap. Mirrors baseDuty() in app.js. */
$baseDuty = function (string $id, string $ds) use ($plans) {
    if (!isset($plans[$id])) return false;
    $day = new DateTime($ds);
    $n = (int)$day->format('N');
    if ($n === 7) return false;
    if ($n === 6) return $plans[$id]['sat'] === satGroupOn($day);
    return true;
};
/* rosterFor() rebuilds the roster for one date: who is on duty and on which shift, with
   already-approved changes applied. An approved swap exchanges the two people's rosters,
   so duty travels with the shift — that is how a same-shift Saturday trade works. */
$rosterFor = function (string $ds) use ($plans, $overlapping, $reqCovers, $baseDuty) {
    $day = new DateTime($ds);
    $n = (int)$day->format('N');
    $sat = $n === 6;
    $duty = [];
    foreach ($plans as $id => $p) $duty[$id] = $baseDuty($id, $ds);
    // Swaps trade duty first, so a colleague who is off that Saturday can come on.
    foreach ($overlapping as $r) {
        if ($r['status'] !== 'Approved' || $r['mode'] !== 'swap' || !$reqCovers($r, $ds)) continue;
        $a = $r['emp_id']; $b = $r['with_emp_id'];
        if (!$b || !isset($duty[$a]) || !isset($duty[$b])) continue;
        $da = $baseDuty($a, $ds); $db = $baseDuty($b, $ds);
        $duty[$a] = $db; $duty[$b] = $da;
    }
    $on = [];
    foreach ($plans as $id => $p) {
        if (!$duty[$id]) continue;
        $on[$id] = $sat ? $p['satShift'] : $p['wk'];
    }
    foreach ($overlapping as $r) {
        if ($r['status'] !== 'Approved' || !$reqCovers($r, $ds)) continue;
        if (isset($on[$r['emp_id']]))  $on[$r['emp_id']]  = $r['to_shift'];
        if ($r['mode'] === 'swap' && $r['with_emp_id'] && isset($on[$r['with_emp_id']])) {
            $on[$r['with_emp_id']] = $r['from_shift'];
        }
    }
    return $on;
};

$anchor   = $covered[0] ?? $start;                 // first day the change actually bites
$roster   = $rosterFor($anchor);
$satGroup = satGroupOn($dStart);
$rostered = [];
foreach ($plans as $id => $p) $rostered[$id] = isset($roster[$id]);
// Days inside the period the requester is genuinely rostered for.
$myDays = [];
foreach ($covered as $ds) {
    $rr = $rosterFor($ds);
    if (isset($rr[$empId]) && !$leaveOn($empId, $ds)) $myDays[] = $ds;
}

$blockers = [];
$warnings = [];
$add = function (array &$bag, string $code, string $msg, string $detail = '') {
    $bag[] = ['code' => $code, 'msg' => $msg, 'detail' => $detail];
};

// ---------- requester ----------
$emp = $employees[$empId] ?? null;
if (!$emp)                 $add($blockers, 'no-employee', 'Employee not found.', $empId);
elseif ($emp['archived'])  $add($blockers, 'archived', 'That employee is archived.', $emp['name']);

$myPlan    = $plans[$empId] ?? shiftPlanFor($empId, $storedPlan);
$fromShift = $roster[$empId] ?? ($isSaturday ? $myPlan['satShift'] : $myPlan['wk']);

if ($start < (new DateTime('today'))->format('Y-m-d')) {
    $add($blockers, 'past-date', 'That date has already passed.', $start);
}
if ($isSunday) {
    $add($blockers, 'rest-day', 'Sundays are rest days.', 'Shift changes are not filed for Sundays.');
}
if ($isRange && !$covered) {
    $add($blockers, 'no-workdays', 'That period contains no weekdays.', $start . ' – ' . $end);
}
if ($emp && !$isSunday && !$myDays) {
    $add($blockers, $isRange ? 'no-workdays' : 'not-on-saturday',
        $isRange ? 'No days in that period are rostered for this employee.'
                 : 'Not on Saturday duty that week.',
        $isRange ? 'Check the Saturday rotation and approved leave.'
                 : SAT_LB[$myPlan['sat']] . ' — ' . SAT_LB[$satGroup] . ' is rostered for this Saturday.');
}
// Leave inside a period only removes those days; on a single day it blocks outright.
$myLeave = array_keys($leaveDays[$empId] ?? []);
if ($myLeave) {
    if ($isRange) {
        $add($warnings, 'leave-inside', count($myLeave) . ' day(s) in the period are on approved leave.',
            'The change simply will not apply on those days.');
    } else {
        $add($blockers, 'on-leave', 'Already on approved ' . $leaveDays[$empId][$myLeave[0]] . ' that day.',
            $emp['name'] ?? $empId);
    }
}
foreach ($overlapping as $r) {
    if ($r['id'] === $excludeId) continue;
    if (!in_array($r['status'], ['Pending', 'Awaiting partner'], true)) continue;
    if ($r['emp_id'] === $empId || $r['with_emp_id'] === $empId) {
        $add($blockers, 'duplicate', 'An overlapping shift request is already in the queue.',
            $r['start_date'] === $r['end_date'] ? $r['start_date'] : $r['start_date'] . ' – ' . $r['end_date']);
        break;
    }
}

// ---------- the proposed change ----------
$partner = null;
if ($mode === 'reassign') {
    if (!isset(SHIFTS[$toShift])) {
        $add($blockers, 'bad-shift', 'Pick a shift to move to.', $toShift);
    } elseif ($toShift === $fromShift) {
        $add($blockers, 'same-shift', 'That is already the assigned shift.', SHIFTS[$fromShift]['label']);
    }
} else {
    $partner = $employees[$withEmpId] ?? null;
    if ($withEmpId === '')            $add($blockers, 'no-partner', 'Choose who to swap with.');
    elseif (!$partner)                $add($blockers, 'no-partner', 'Swap partner not found.', $withEmpId);
    elseif ($withEmpId === $empId)    $add($blockers, 'self-swap', 'Cannot swap with yourself.');
    elseif ($partner['archived'])     $add($blockers, 'partner-archived', 'That employee is archived.', $partner['name']);
    else {
        $pPlan = $plans[$withEmpId] ?? shiftPlanFor($withEmpId, $storedPlan);
        $toShift = $roster[$withEmpId] ?? ($isSaturday ? $pPlan['satShift'] : $pPlan['wk']);

        /* A swap needs the two assignments to differ in something — the shift, the duty,
           or both. On a weekday two colleagues on the same shift are identical and there
           is nothing to trade; on a Saturday that same pair differ in duty, which is the
           ordinary same-shift Saturday trade. */
        $differs = [];   // covered days where an exchange would actually change something
        foreach ($covered as $ds) {
            if ($leaveOn($empId, $ds) || $leaveOn($withEmpId, $ds)) continue;
            $rr = $rosterFor($ds);
            $meOn = isset($rr[$empId]); $themOn = isset($rr[$withEmpId]);
            if (!$meOn && !$themOn) continue;                       // neither is working
            if ($meOn !== $themOn) { $differs[] = $ds; continue; }  // duty differs
            if ($rr[$empId] !== $rr[$withEmpId]) $differs[] = $ds;  // shift differs
        }
        // Saturday work stays inside the rota, so the partner must belong to a group.
        if ($isSaturday && $pPlan['sat'] === 'none') {
            $add($blockers, 'partner-no-saturday',
                $partner['name'] . ' is not on the Saturday rota.',
                'Only staff in Group A or Group B can take a Saturday.');
        } elseif (!$differs) {
            if ($toShift === $fromShift && !$isRange) {
                $add($blockers, 'same-assignment',
                    $partner['name'] . ' has exactly the same assignment that day.',
                    'Same shift and both on duty — there is nothing to trade.');
            } else {
                $add($blockers, 'partner-off',
                    $partner['name'] . ($isRange ? ' shares no working days in that period.' : ' is not on duty that day.'),
                    $isSaturday ? SAT_LB[$pPlan['sat']] . ' — not rostered this Saturday.' : '');
            }
        } elseif (count($differs) < count($myDays)) {
            $add($warnings, 'partial-swap',
                'The swap applies on ' . count($differs) . ' of your ' . count($myDays) . ' working days.',
                $partner['name'] . ' is off, on leave, or already matched for the rest.');
        }
        if ($differs && $toShift === $fromShift) {
            $add($warnings, 'duty-swap', 'Same shift — this trades duty, not hours.',
                $partner['name'] . ' takes your ' . ($isSaturday ? 'Saturday' : 'day') . ' and you come off.');
        }
        foreach ($overlapping as $r) {
            if ($r['id'] === $excludeId) continue;
            if (!in_array($r['status'], ['Pending', 'Awaiting partner'], true)) continue;
            if ($r['emp_id'] === $withEmpId || $r['with_emp_id'] === $withEmpId) {
                $add($blockers, 'partner-busy', $partner['name'] . ' already has an overlapping request.');
                break;
            }
        }
    }
}

// ---------- coverage ----------
/* Evaluated on every covered day, then reported at its worst — a month-long change is
   only as safe as its thinnest day. `worstDate` names that day so it can be shown. */
$countBy = function (array $r, string $ds) use ($leaveOn) {
    $c = array_fill_keys(array_keys(SHIFTS), 0);
    foreach ($r as $id => $k) {
        if ($leaveOn($id, $ds)) continue;
        if (isset($c[$k])) $c[$k]++;
    }
    return $c;
};
$before = array_fill_keys(array_keys(SHIFTS), PHP_INT_MAX);
$after  = array_fill_keys(array_keys(SHIFTS), PHP_INT_MAX);
$worstDate = null; $worstAfter = PHP_INT_MAX;

foreach (($covered ?: [$start]) as $ds) {
    $rr = $rosterFor($ds);
    $b = $countBy($rr, $ds);
    $a = $b;
    if (!$blockers) {
        $proj = $rr;
        $meOn = isset($rr[$empId]); $themOn = $withEmpId !== '' && isset($rr[$withEmpId]);
        if ($mode === 'swap') {
            // The pair exchange rosters outright: each takes the other's duty and shift,
            // so a same-shift Saturday trade moves one person off and the other on.
            if ($themOn) $proj[$empId] = $rr[$withEmpId]; else unset($proj[$empId]);
            if ($meOn)   $proj[$withEmpId] = $rr[$empId]; else unset($proj[$withEmpId]);
        } elseif ($meOn) {
            $proj[$empId] = $toShift;
        }
        $a = $countBy($proj, $ds);
    }
    foreach (SHIFTS as $k => $_) {
        $before[$k] = min($before[$k], $b[$k]);
        $after[$k]  = min($after[$k],  $a[$k]);
        if ($a[$k] > 0 && $a[$k] < $worstAfter) { $worstAfter = $a[$k]; $worstDate = $ds; }
    }
}
foreach (SHIFTS as $k => $_) {
    if ($before[$k] === PHP_INT_MAX) $before[$k] = 0;
    if ($after[$k]  === PHP_INT_MAX) $after[$k]  = 0;
}

$coverage = [];
foreach (SHIFTS as $k => $meta) {
    // A shift nobody is assigned to simply is not running — that is not a coverage
    // shortfall, so only flag shifts that are actually in use. And only flag a
    // shortfall this request causes: a shift that was already thin and stays thin is
    // a rostering matter, surfaced on the roster board rather than here.
    $floor  = $isSaturday ? MIN_SATURDAY : ($meta['min'] ?? 2);
    $inUse  = $before[$k] > 0 || $after[$k] > 0;
    $caused = $inUse && $after[$k] < $floor && $after[$k] < $before[$k];
    $coverage[$k] = [
        'label'  => $meta['label'],
        'window' => $meta['start'] . '–' . $meta['end'],
        'before' => $before[$k],
        'after'  => $after[$k],
        'min'    => $floor,
        'short'  => $caused,
    ];
    if (!$blockers && $caused) {
        $add($warnings, 'thin-shift', $meta['label'] . ' drops to ' . $after[$k] . ' on duty'
            . ($isRange ? ' on its thinnest day.' : '.'),
            'Minimum cover is ' . $floor . ($isSaturday ? ' on Saturdays.' : '.'));
    }
}

// ---------- contextual notes ----------
$holsInRange = [];
foreach ($covered as $ds) if (isset($holidays[$ds])) $holsInRange[$ds] = $holidays[$ds];
if ($holsInRange) {
    $first = array_key_first($holsInRange);
    $add($warnings, 'holiday',
        count($holsInRange) === 1
            ? $holsInRange[$first] . ' — holiday premium applies.'
            : count($holsInRange) . ' holidays fall inside the period.',
        implode(', ', array_keys($holsInRange)));
}
if ($isRange) {
    $add($warnings, 'weekdays-only', count($myDays) . ' working day(s) affected.',
        'Saturdays keep their assigned shift — Saturday staffing follows the rotation groups.');
}
if ($isSaturday && !$blockers) {
    $add($warnings, 'saturday', 'Saturday duty — ' . SAT_LB[$satGroup] . ' is rostered.',
        'Only the rostered group is on the floor.');
}
$notice = (int)(new DateTime('today'))->diff($dStart)->format('%r%a');
if ($notice >= 0 && $notice < 2) {
    $add($warnings, 'short-notice', 'Filed on ' . ($notice === 0 ? 'the day itself' : 'one day') . ' notice.',
        'Supervisors normally ask for two days.');
}

echo json_encode([
    'ok'         => count($blockers) === 0,
    'date'       => $start,      // kept for callers that only read a single date
    'start'      => $start,
    'end'        => $end,
    'isRange'    => $isRange,
    'workdays'   => count($myDays),
    'worstDate'  => $isRange ? $worstDate : null,
    'mode'       => $mode,
    'fromShift'  => $fromShift,
    'toShift'    => $toShift,
    'shifts'     => SHIFTS,
    'isSaturday' => $isSaturday,
    'isSunday'   => $isSunday,
    'satGroup'   => $satGroup,
    'onDuty'     => !empty($rostered[$empId]),
    'plan'       => $myPlan,
    'employee'   => $emp ? ['id' => $emp['id'], 'name' => $emp['name'], 'empNo' => $emp['empNo']] : null,
    'partner'    => $partner ? ['id' => $partner['id'], 'name' => $partner['name'], 'empNo' => $partner['empNo']] : null,
    'blockers'   => $blockers,
    'warnings'   => $warnings,
    'coverage'   => $coverage,
]);
