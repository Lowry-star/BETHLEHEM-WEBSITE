<?php
/**
 * Optional cPanel PHP Mailer Endpoint for The Church of Pentecost — Bethlehem District
 * Deploy alongside the static build inside public_html/
 */
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON payload']);
    exit;
}

$name = trim(strip_tags($data['name'] ?? 'District Guest'));
$email = filter_var(trim($data['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$type = trim(strip_tags($data['type'] ?? 'visit'));
$message = trim(strip_tags($data['message'] ?? ''));

// Prevent email header injection
$safeName = str_replace(["\r", "\n"], '', $name);

if ($type !== 'prayer' && !$email) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Valid email address is required']);
    exit;
}

$to = 'info@copbethlehemdistrict.org'; // Update with your cPanel district email address
$subject = '[COP Bethlehem District] New ' . ucfirst($type) . ' Submission';
$body = "Name: {$safeName}\nEmail: " . ($email ?: 'Anonymous') . "\nType: {$type}\n\nDetails:\n{$message}\n";
$headers = [
    'From: noreply@' . ($_SERVER['HTTP_HOST'] ?? 'copbethlehemdistrict.org'),
    'Content-Type: text/plain; charset=UTF-8',
];

if ($email) {
    $headers[] = 'Reply-To: ' . $email;
}

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));

echo json_encode(['ok' => (bool)$sent]);
