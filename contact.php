<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'ok' => false,
        'message' => 'Method not allowed.',
    ]);
    exit;
}

/**
 * Strip CR/LF characters from header-bound inputs to prevent email header injection.
 */
function sanitize_header_value(string $value): string
{
    return trim(str_replace(["\r", "\n", "%0a", "%0d"], ' ', $value));
}

$name = sanitize_header_value((string) ($_POST['name'] ?? ''));
$email = sanitize_header_value((string) ($_POST['email'] ?? ''));
$service = sanitize_header_value((string) ($_POST['service'] ?? ''));
$message = trim((string) ($_POST['message'] ?? ''));

if ($name === '' || $email === '' || $service === '' || $message === '') {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'message' => 'Please fill in all required fields.',
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        'ok' => false,
        'message' => 'Please enter a valid email address.',
    ]);
    exit;
}

$to = 'info@varag.in';
$subject = "New Contact Inquiry: {$service} - {$name}";

$body = implode("\n", [
    'You have received a new contact form submission:',
    '',
    "Name: {$name}",
    "Email: {$email}",
    "Service: {$service}",
    '',
    'Message:',
    $message,
]);

$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Varag IT Solutions <noreply@varag.in>',
    "Reply-To: {$email}",
    'X-Mailer: PHP/' . phpversion(),
]);

$sent = @mail($to, $subject, $body, $headers);

if (!$sent) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'message' => 'Could not send your message right now. Please email us at info@varag.in.',
    ]);
    exit;
}

echo json_encode([
    'ok' => true,
    'message' => 'Thanks for contacting us, we will reach you soon.',
]);
