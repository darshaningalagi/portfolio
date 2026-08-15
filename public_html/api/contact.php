<?php
/**
 * api/contact.php
 *
 * Receives JSON from the contact form, validates, sanitises, and emails
 * the operator. Returns a JSON response so the front-end can show a
 * terminal-style status.
 *
 * Designed for shared hosting (Serverbyt). No frameworks. No Composer.
 * Uses the host's native mail() — adjust the headers if your host
 * requires SMTP credentials.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');

// ---------------------------------------------------------
// Helpers
// ---------------------------------------------------------
function json_response(array $data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function client_ip(): string {
    foreach (['HTTP_X_FORWARDED_FOR', 'HTTP_X_REAL_IP', 'REMOTE_ADDR'] as $k) {
        if (!empty($_SERVER[$k])) {
            return explode(',', (string) $_SERVER[$k])[0];
        }
    }
    return '0.0.0.0';
}

// ---------------------------------------------------------
// Method + content type guard
// ---------------------------------------------------------
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    json_response(['ok' => false, 'error' => 'METHOD_NOT_ALLOWED'], 405);
}

$raw  = file_get_contents('php://input') ?: '';
$body = json_decode($raw, true);
if (!is_array($body)) {
    json_response(['ok' => false, 'error' => 'INVALID_JSON'], 400);
}

// ---------------------------------------------------------
// Config
// ---------------------------------------------------------
$config = require __DIR__ . '/../config/config.php';
$mail   = $config['mail'];
$sec    = $config['security'];

// ---------------------------------------------------------
// Honeypot — bots fill the hidden field
// ---------------------------------------------------------
if (!empty($body['company_website'])) {
    // Pretend success so bots don't iterate.
    json_response(['ok' => true, 'echo' => 'queued']);
}

// ---------------------------------------------------------
// Validate
// ---------------------------------------------------------
$name    = trim((string)($body['name']    ?? ''));
$email   = trim((string)($body['email']   ?? ''));
$message = trim((string)($body['message'] ?? ''));

if ($name === '' || $email === '' || $message === '') {
    json_response(['ok' => false, 'error' => 'MISSING_FIELDS'], 422);
}
if (mb_strlen($name) > 80) {
    json_response(['ok' => false, 'error' => 'NAME_TOO_LONG'], 422);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    json_response(['ok' => false, 'error' => 'INVALID_EMAIL'], 422);
}
if (mb_strlen($message) < $sec['min_message_length']) {
    json_response(['ok' => false, 'error' => 'MESSAGE_TOO_SHORT'], 422);
}
if (mb_strlen($message) > $sec['max_message_length']) {
    json_response(['ok' => false, 'error' => 'MESSAGE_TOO_LONG'], 422);
}

// Reject URLs in the message body — common spam signal.
if (preg_match('#https?://|www\.#i', $message) && mb_strlen($message) < 60) {
    json_response(['ok' => false, 'error' => 'MESSAGE_FLAGGED'], 422);
}

// Strip control chars from name and message.
$name    = preg_replace('/[\x00-\x1F\x7F]+/u', '', $name)    ?? $name;
$message = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]+/u', '', $message) ?? $message;

// ---------------------------------------------------------
// Naive in-process rate limit (best-effort on shared hosting)
// ---------------------------------------------------------
$bucket = sys_get_temp_dir() . '/di_contact_' . md5(client_ip());
$now    = time();
$times  = [];
if (is_file($bucket)) {
    $times = array_filter(array_map('intval', file($bucket, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: []),
        fn($t) => $t > $now - 60);
}
if (count($times) >= $sec['rate_limit_per_minute']) {
    json_response(['ok' => false, 'error' => 'RATE_LIMITED'], 429);
}
$times[] = $now;
file_put_contents($bucket, implode("\n", $times) . "\n", LOCK_EX);

// ---------------------------------------------------------
// Compose + send
// ---------------------------------------------------------
$subject = $mail['subject'] ?? 'New transmission';
$subject = $subject . ' // ' . substr($name, 0, 40);

$bodyTxt = "New transmission from the digital system\n"
         . "-----------------------------------------\n"
         . "Name:    $name\n"
         . "Email:   $email\n"
         . "IP:      " . client_ip() . "\n"
         . "Time:    " . gmdate('c') . "\n"
         . "-----------------------------------------\n\n"
         . $message . "\n";

$fromEmail = $mail['from']    ?? 'no-reply@example.com';
$toEmail   = $mail['to']      ?? 'hello@example.com';

$headers   = [];
$headers[] = 'From: '         . $fromEmail;
$headers[] = 'Reply-To: '     . $email;
$headers[] = 'X-Mailer: DI-SYSTEM/1.0';
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';

$sent = @mail($toEmail, $subject, $bodyTxt, implode("\r\n", $headers));

if (!$sent) {
    // On shared hosting, mail() can fail silently. We surface a clear error
    // so the operator can configure SMTP if needed.
    json_response([
        'ok'    => false,
        'error' => 'MAIL_NOT_DELIVERED',
        'hint'  => 'Configure SMTP or check the hosting mail() is enabled.'
    ], 500);
}

json_response(['ok' => true]);
