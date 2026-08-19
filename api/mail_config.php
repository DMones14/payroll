<?php
// Edit these to match your SMTP provider (e.g. Brevo, SendGrid, Mailgun, Gmail).
//
// ACTIVE: Gmail via an App Password. Paste the 16-character App Password
// below (myaccount.google.com/apppasswords — requires 2-Step Verification
// to be turned on first). Nothing will send until SMTP_PASS is filled in.
$SMTP_HOST = 'smtp.gmail.com';
$SMTP_PORT = 587;
$SMTP_SECURE = 'tls'; // 'tls' or 'ssl'
$SMTP_USER = 'deejiemones1@gmail.com';
$SMTP_PASS = 'njghjzgkxgaovqhr';
$SMTP_FROM_EMAIL = 'deejiemones1@gmail.com';
$SMTP_FROM_NAME = 'Oceanwide Maritime Services Corp. Payroll';

// Ethereal Email test sandbox (used earlier to verify the send pipeline
// works end-to-end). Mail sent through it is NOT delivered to real inboxes
// — only viewable at https://ethereal.email. Uncomment to fall back to it:
// $SMTP_HOST = 'smtp.ethereal.email';
// $SMTP_USER = 'osbwln5ilb4baaty@ethereal.email';
// $SMTP_PASS = 'DSZEfFyNPE65QG91Mh';
// $SMTP_FROM_EMAIL = 'osbwln5ilb4baaty@ethereal.email';
