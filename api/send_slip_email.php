<?php
// Sends a payslip email using PHPMailer + the SMTP account configured in mail_config.php.
require __DIR__ . '/lib/PHPMailer/Exception.php';
require __DIR__ . '/lib/PHPMailer/SMTP.php';
require __DIR__ . '/lib/PHPMailer/PHPMailer.php';
require __DIR__ . '/mail_config.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception as PHPMailerException;

header('Content-Type: application/json');

$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON body']);
    exit;
}

$to = trim($data['to'] ?? '');
$subject = trim($data['subject'] ?? '');
$html = $data['html'] ?? '';
$qrPng = $data['qrPng'] ?? ''; // "data:image/png;base64,..." from qrPNG() in app.js

if (!filter_var($to, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'A valid recipient email address is required']);
    exit;
}
if ($subject === '' || $html === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Subject and message body are required']);
    exit;
}

$mail = new PHPMailer(true);
try {
    $mail->CharSet = 'UTF-8';
    $mail->isSMTP();
    $mail->Host = $SMTP_HOST;
    $mail->Port = $SMTP_PORT;
    $mail->SMTPSecure = $SMTP_SECURE;
    $mail->SMTPAuth = true;
    $mail->Username = $SMTP_USER;
    $mail->Password = $SMTP_PASS;

    $mail->setFrom($SMTP_FROM_EMAIL, $SMTP_FROM_NAME);
    $mail->addAddress($to);
    $mail->isHTML(true);

    $logoPath = __DIR__ . '/../images/logo-email.png';
    if (file_exists($logoPath)) {
        $mail->addEmbeddedImage($logoPath, 'payslip-logo');
    }
    // Verification QR: the body references cid:payslip-qr, so embed the bytes the
    // client rendered. Inline data: URIs are stripped by Gmail and Outlook.
    if (is_string($qrPng) && preg_match('#^data:image/png;base64,([A-Za-z0-9+/=]+)$#', $qrPng, $m)) {
        $bytes = base64_decode($m[1], true);
        if ($bytes !== false && $bytes !== '') {
            $mail->addStringEmbeddedImage($bytes, 'payslip-qr', 'payslip-qr.png', 'base64', 'image/png');
        }
    }
    $mail->Subject = $subject;
    $mail->Body = $html;
    $mail->AltBody = trim(strip_tags(str_replace(['<br>', '<br/>', '<br />', '</p>', '</div>'], "\n", $html)));

    $mail->send();
    echo json_encode(['ok' => true]);
} catch (PHPMailerException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Email send failed: ' . $mail->ErrorInfo]);
}
