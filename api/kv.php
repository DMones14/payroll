<?php
// Small key/value endpoint used for the 'payrollx-session' key (which login persistence uses).
require __DIR__ . '/db.php';
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $key = $_GET['key'] ?? '';
    $stmt = $pdo->prepare("SELECT value FROM kv_store WHERE name = ?");
    $stmt->execute([$key]);
    $row = $stmt->fetch();
    echo json_encode(['value' => $row ? $row['value'] : null]);
} else {
    $body = json_decode(file_get_contents('php://input'), true) ?: [];
    $key = $body['key'] ?? '';
    $value = $body['value'] ?? '';
    $pdo->prepare("REPLACE INTO kv_store (name, value, updated_at) VALUES (?, ?, ?)")
        ->execute([$key, $value, round(microtime(true) * 1000)]);
    echo json_encode(['ok' => true]);
}
