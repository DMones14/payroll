<?php
// Assembles the whole app state (matching the DB object shape app.js expects) from the
// relational tables and returns it as one JSON blob, wrapped as {value: "<json string>"}
// to match the Store/window.storage contract already used in app.js.
require __DIR__ . '/db.php';
header('Content-Type: application/json');

$srow = $pdo->query("SELECT * FROM settings WHERE id=1")->fetch();
if (!$srow) {
    // No data yet — app.js will fall back to seeding demo data client-side.
    echo json_encode(['value' => null]);
    exit;
}

$settings = [
    'company' => [
        'name' => $srow['company_name'], 'short' => $srow['company_short'], 'addr' => $srow['company_addr'],
        'tin' => $srow['company_tin'], 'phone' => $srow['company_phone'], 'email' => $srow['company_email'],
        'payrollOfficerName' => $srow['payroll_officer_name'], 'payrollOfficerTitle' => $srow['payroll_officer_title'],
    ],
    'theme' => $srow['theme'], 'divisor' => (int)$srow['divisor'], 'govSched' => $srow['gov_sched'],
    'leaveCredits' => json_decode($srow['leave_credits'], true) ?: new stdClass(),
    'holidays' => json_decode($srow['holidays'], true) ?: [],
    'govRates' => json_decode($srow['gov_rates'], true) ?: new stdClass(),
    // Column added after the first release, so tolerate its absence on older installs.
    'shiftPlan' => json_decode($srow['shift_plan'] ?? '', true) ?: new stdClass(),
];

$users = [];
foreach ($pdo->query("SELECT * FROM users") as $r) {
    $u = ['id' => $r['id'], 'role' => $r['role'], 'username' => $r['username'], 'pass' => $r['pass'],
        'name' => $r['name'], 'hue' => $r['hue'] !== null ? (int)$r['hue'] : null];
    if ($r['face_descriptor']) $u['faceDescriptor'] = json_decode($r['face_descriptor'], true);
    if ($r['face_enrolled_at']) $u['faceEnrolledAt'] = (int)$r['face_enrolled_at'];
    $users[] = $u;
}

$employees = [];
foreach ($pdo->query("SELECT * FROM employees") as $r) {
    $e = [
        'id' => $r['id'], 'empNo' => $r['emp_no'], 'status' => $r['status'], 'nationality' => $r['nationality'],
        'pass' => $r['pass'], 'archived' => (bool)$r['archived'], 'hue' => (int)$r['hue'],
        'first' => $r['first_name'], 'last' => $r['last_name'], 'pos' => $r['pos'], 'dept' => $r['dept'],
        'salaryType' => $r['salary_type'],
        'tin' => $r['tin'], 'sss' => $r['sss'], 'phic' => $r['phic'], 'hdmf' => $r['hdmf'],
        'bday' => $r['bday'], 'gender' => $r['gender'], 'civil' => $r['civil'], 'address' => $r['address'],
        'email' => $r['email'], 'phone' => $r['phone'],
        'emerg' => ['name' => $r['emerg_name'], 'phone' => $r['emerg_phone']],
        'supervisor' => $r['supervisor'], 'dateHired' => $r['date_hired'],
        'bank' => ['method' => $r['bank_method'], 'acct' => $r['bank_acct']],
        'allowances' => json_decode($r['allowances'], true) ?: new stdClass(),
        'docs' => json_decode($r['docs'], true) ?: [],
        'sigStyle' => (int)$r['sig_style'],
        'photo' => $r['photo'],
    ];
    if ($r['monthly'] !== null) $e['monthly'] = (float)$r['monthly'];
    if ($r['daily'] !== null) $e['daily'] = (float)$r['daily'];
    if ($r['hourly'] !== null) $e['hourly'] = (float)$r['hourly'];
    if ($r['face_descriptor']) $e['faceDescriptor'] = json_decode($r['face_descriptor'], true);
    if ($r['face_enrolled_at']) $e['faceEnrolledAt'] = (int)$r['face_enrolled_at'];
    if (!empty($r['leave_credits'])) $e['leaveCredits'] = json_decode($r['leave_credits'], true) ?: null;
    $employees[] = $e;
}

$attendance = [];
foreach ($pdo->query("SELECT * FROM attendance") as $r) {
    $attendance[$r['emp_id']][$r['att_date']] = json_decode($r['data'], true);
}

$leaves = [];
foreach ($pdo->query("SELECT * FROM leaves") as $r) {
    $leaves[] = [
        'id' => $r['id'], 'empId' => $r['emp_id'], 'type' => $r['type'], 'start' => $r['start_date'], 'end' => $r['end_date'],
        'days' => (int)$r['days'], 'reason' => $r['reason'], 'attach' => $r['attach'], 'status' => $r['status'],
        'stage' => $r['stage'], 'filedAt' => (int)$r['filed_at'], 'history' => json_decode($r['history'], true) ?: [],
    ];
}

$shiftRequests = [];
foreach ($pdo->query("SELECT * FROM shift_requests ORDER BY filed_at DESC") as $r) {
    $shiftRequests[] = [
        'id' => $r['id'], 'empId' => $r['emp_id'], 'mode' => $r['mode'],
        'start' => $r['start_date'], 'end' => $r['end_date'],
        'date' => $r['start_date'],          // legacy readers expect a single date
        'fromShift' => $r['from_shift'], 'toShift' => $r['to_shift'], 'withEmpId' => $r['with_emp_id'],
        'reason' => $r['reason'], 'status' => $r['status'], 'filedAt' => (int)$r['filed_at'],
        'history' => json_decode($r['history'], true) ?: [],
    ];
}

$loans = [];
foreach ($pdo->query("SELECT * FROM loans") as $r) {
    $loans[] = [
        'id' => $r['id'], 'empId' => $r['emp_id'], 'type' => $r['type'], 'principal' => (float)$r['principal'],
        'balance' => (float)$r['balance'], 'perCutoff' => (float)$r['per_cutoff'], 'started' => $r['started'],
    ];
}

$payrollRuns = [];
foreach ($pdo->query("SELECT * FROM payroll_runs ORDER BY created_at ASC") as $r) {
    $payrollRuns[] = [
        'id' => $r['id'], 'period' => json_decode($r['period'], true), 'status' => $r['status'],
        'createdAt' => (int)$r['created_at'], 'createdBy' => $r['created_by'], 'approvedBy' => $r['approved_by'],
        'payrollNo' => $r['payroll_no'], 'items' => json_decode($r['items'], true), 'totals' => json_decode($r['totals'], true),
    ];
}

$th13Runs = [];
foreach ($pdo->query("SELECT * FROM th13_runs ORDER BY created_at ASC") as $r) {
    $th13Runs[] = [
        'id' => $r['id'], 'year' => $r['year'], 'status' => $r['status'],
        'createdAt' => (int)$r['created_at'], 'createdBy' => $r['created_by'], 'approvedBy' => $r['approved_by'],
        'runNo' => $r['run_no'], 'items' => json_decode($r['items'], true), 'totals' => json_decode($r['totals'], true),
    ];
}

$announcements = [];
foreach ($pdo->query("SELECT * FROM announcements ORDER BY ann_date DESC") as $r) {
    $announcements[] = ['id' => $r['id'], 'title' => $r['title'], 'body' => $r['body'], 'date' => $r['ann_date'], 'by' => $r['by_whom']];
}

$notifications = [];
foreach ($pdo->query("SELECT * FROM notifications ORDER BY at DESC") as $r) {
    $notifications[] = ['id' => $r['id'], 'to' => $r['to_whom'], 'icon' => $r['icon'], 'title' => $r['title'],
        'body' => $r['body'], 'at' => (int)$r['at'], 'read' => (bool)$r['is_read']];
}

$audit = [];
foreach ($pdo->query("SELECT * FROM audit_log ORDER BY seq DESC") as $r) {
    $audit[] = ['at' => (int)$r['at'], 'who' => $r['who'], 'role' => $r['role'], 'action' => $r['action'], 'detail' => $r['detail']];
}

$db = [
    'meta' => ['v' => 1, 'createdAt' => 0, 'updatedAt' => 0],
    'settings' => $settings,
    'users' => $users,
    'employees' => $employees,
    'attendance' => $attendance ?: new stdClass(),
    'leaves' => $leaves,
    'shiftRequests' => $shiftRequests,
    'loans' => $loans,
    'payrollRuns' => $payrollRuns,
    'th13Runs' => $th13Runs,
    'announcements' => $announcements,
    'notifications' => $notifications,
    'audit' => $audit,
    'loginHist' => [],
];

echo json_encode(['value' => json_encode($db)]);
