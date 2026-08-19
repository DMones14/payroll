<?php
// Accepts the whole DB object (as JSON, exactly what app.js's saveDB() produces) and
// replaces every table's contents to match, inside one transaction.
require __DIR__ . '/db.php';
header('Content-Type: application/json');

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON body']);
    exit;
}

try {
    $pdo->beginTransaction();

    // settings (single row upsert)
    $s = $data['settings'] ?? [];
    $co = $s['company'] ?? [];
    $pdo->prepare("REPLACE INTO settings
        (id, company_name, company_short, company_addr, company_tin, company_phone, company_email, payroll_officer_name, payroll_officer_title, theme, divisor, gov_sched, leave_credits, holidays, gov_rates, shift_plan)
        VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
        ->execute([
            $co['name'] ?? '', $co['short'] ?? '', $co['addr'] ?? '', $co['tin'] ?? '', $co['phone'] ?? '', $co['email'] ?? '',
            $co['payrollOfficerName'] ?? 'Jose Andres Dela Cruz', $co['payrollOfficerTitle'] ?? 'Payroll Officer',
            $s['theme'] ?? 'dark', $s['divisor'] ?? 26, $s['govSched'] ?? 'second',
            json_encode($s['leaveCredits'] ?? new stdClass()), json_encode($s['holidays'] ?? []),
            json_encode($s['govRates'] ?? new stdClass()),
            // Cast so an empty plan stores as {} rather than [] — json_decode(assoc)
            // turns {} into an empty PHP array, which would otherwise re-encode as [].
            json_encode((object)($s['shiftPlan'] ?? [])),
        ]);

    // users
    $pdo->exec("DELETE FROM users");
    $ins = $pdo->prepare("INSERT INTO users (id, role, username, pass, name, hue, face_descriptor, face_enrolled_at) VALUES (?,?,?,?,?,?,?,?)");
    foreach ($data['users'] ?? [] as $u) {
        $ins->execute([
            $u['id'], $u['role'], $u['username'], $u['pass'], $u['name'], $u['hue'] ?? null,
            isset($u['faceDescriptor']) ? json_encode($u['faceDescriptor']) : null,
            $u['faceEnrolledAt'] ?? null,
        ]);
    }

    // employees (deleting cascades attendance rows via FK)
    $pdo->exec("DELETE FROM employees");
    $ins = $pdo->prepare("INSERT INTO employees
        (id, emp_no, status, nationality, pass, archived, hue, first_name, last_name, pos, dept, salary_type,
         monthly, daily, hourly, allowances, tin, sss, phic, hdmf, bday, gender, civil, address, email, phone,
         emerg_name, emerg_phone, supervisor, date_hired, bank_method, bank_acct, docs, sig_style, face_descriptor, face_enrolled_at, photo,
         leave_credits)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)");
    foreach ($data['employees'] ?? [] as $e) {
        $ins->execute([
            $e['id'], $e['empNo'], $e['status'] ?? null, $e['nationality'] ?? null, $e['pass'] ?? null,
            !empty($e['archived']) ? 1 : 0, $e['hue'] ?? null,
            $e['first'], $e['last'], $e['pos'] ?? null, $e['dept'] ?? null, $e['salaryType'] ?? null,
            $e['monthly'] ?? null, $e['daily'] ?? null, $e['hourly'] ?? null,
            json_encode($e['allowances'] ?? new stdClass()),
            $e['tin'] ?? null, $e['sss'] ?? null, $e['phic'] ?? null, $e['hdmf'] ?? null,
            $e['bday'] ?: null, $e['gender'] ?? null, $e['civil'] ?? null, $e['address'] ?? null,
            $e['email'] ?? null, $e['phone'] ?? null,
            $e['emerg']['name'] ?? null, $e['emerg']['phone'] ?? null,
            $e['supervisor'] ?? null, $e['dateHired'] ?: null,
            $e['bank']['method'] ?? null, $e['bank']['acct'] ?? null,
            json_encode($e['docs'] ?? []), $e['sigStyle'] ?? 1,
            isset($e['faceDescriptor']) ? json_encode($e['faceDescriptor']) : null,
            $e['faceEnrolledAt'] ?? null,
            $e['photo'] ?? null,
            !empty($e['leaveCredits']) ? json_encode($e['leaveCredits']) : null,
        ]);
    }

    // attendance
    $pdo->exec("DELETE FROM attendance");
    $ins = $pdo->prepare("INSERT INTO attendance (emp_id, att_date, data) VALUES (?,?,?)");
    foreach ($data['attendance'] ?? [] as $empId => $days) {
        foreach ($days as $date => $rec) {
            $ins->execute([$empId, $date, json_encode($rec)]);
        }
    }

    // leaves
    $pdo->exec("DELETE FROM leaves");
    $ins = $pdo->prepare("INSERT INTO leaves (id, emp_id, type, start_date, end_date, days, reason, attach, status, stage, filed_at, history) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)");
    foreach ($data['leaves'] ?? [] as $l) {
        $ins->execute([
            $l['id'], $l['empId'], $l['type'], $l['start'], $l['end'], $l['days'],
            $l['reason'] ?? '', $l['attach'] ?? null, $l['status'], $l['stage'] ?? null,
            $l['filedAt'] ?? 0, json_encode($l['history'] ?? []),
        ]);
    }

    // shift change requests
    $pdo->exec("DELETE FROM shift_requests");
    $ins = $pdo->prepare("INSERT INTO shift_requests (id, emp_id, mode, start_date, end_date, from_shift, to_shift, with_emp_id, reason, status, filed_at, history) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)");
    foreach ($data['shiftRequests'] ?? [] as $s2) {
        // Records written before periods existed carry only `date`.
        $srStart = $s2['start'] ?? $s2['date'] ?? null;
        $srEnd   = $s2['end'] ?? $srStart;
        $ins->execute([
            $s2['id'], $s2['empId'], $s2['mode'], $srStart, $srEnd,
            $s2['fromShift'], $s2['toShift'], $s2['withEmpId'] ?? null,
            $s2['reason'] ?? '', $s2['status'], $s2['filedAt'] ?? 0,
            json_encode($s2['history'] ?? []),
        ]);
    }

    // loans
    $pdo->exec("DELETE FROM loans");
    $ins = $pdo->prepare("INSERT INTO loans (id, emp_id, type, principal, balance, per_cutoff, started) VALUES (?,?,?,?,?,?,?)");
    foreach ($data['loans'] ?? [] as $l) {
        $ins->execute([$l['id'], $l['empId'], $l['type'], $l['principal'], $l['balance'], $l['perCutoff'], $l['started']]);
    }

    // payroll runs
    $pdo->exec("DELETE FROM payroll_runs");
    $ins = $pdo->prepare("INSERT INTO payroll_runs (id, period, status, created_at, created_by, approved_by, payroll_no, items, totals) VALUES (?,?,?,?,?,?,?,?,?)");
    foreach ($data['payrollRuns'] ?? [] as $r) {
        $ins->execute([
            $r['id'], json_encode($r['period']), $r['status'], $r['createdAt'], $r['createdBy'] ?? null,
            $r['approvedBy'] ?? null, $r['payrollNo'], json_encode($r['items']), json_encode($r['totals']),
        ]);
    }

    // 13th month pay runs
    $pdo->exec("DELETE FROM th13_runs");
    $ins = $pdo->prepare("INSERT INTO th13_runs (id, year, status, created_at, created_by, approved_by, run_no, items, totals) VALUES (?,?,?,?,?,?,?,?,?)");
    foreach ($data['th13Runs'] ?? [] as $r) {
        $ins->execute([
            $r['id'], $r['year'], $r['status'], $r['createdAt'], $r['createdBy'] ?? null,
            $r['approvedBy'] ?? null, $r['runNo'], json_encode($r['items']), json_encode($r['totals']),
        ]);
    }

    // announcements
    $pdo->exec("DELETE FROM announcements");
    $ins = $pdo->prepare("INSERT INTO announcements (id, title, body, ann_date, by_whom) VALUES (?,?,?,?,?)");
    foreach ($data['announcements'] ?? [] as $a) {
        $ins->execute([$a['id'], $a['title'], $a['body'], $a['date'], $a['by'] ?? null]);
    }

    // notifications
    $pdo->exec("DELETE FROM notifications");
    $ins = $pdo->prepare("INSERT INTO notifications (id, to_whom, icon, title, body, at, is_read) VALUES (?,?,?,?,?,?,?)");
    foreach ($data['notifications'] ?? [] as $n) {
        $ins->execute([$n['id'], $n['to'], $n['icon'] ?? null, $n['title'], $n['body'] ?? '', $n['at'], !empty($n['read']) ? 1 : 0]);
    }

    // audit log
    $pdo->exec("DELETE FROM audit_log");
    $ins = $pdo->prepare("INSERT INTO audit_log (at, who, role, action, detail) VALUES (?,?,?,?,?)");
    foreach ($data['audit'] ?? [] as $a) {
        $ins->execute([$a['at'], $a['who'] ?? null, $a['role'] ?? null, $a['action'] ?? null, $a['detail'] ?? null]);
    }

    $pdo->commit();
    echo json_encode(['ok' => true]);
} catch (Exception $e) {
    $pdo->rollBack();
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
