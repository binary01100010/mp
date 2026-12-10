<?php

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false]);
    exit;
}

$data = json_decode(
    file_get_contents('php://input'),
    true
);

$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$message = trim($data['message'] ?? '');

if (
    empty($name) ||
    empty($message) ||
    !filter_var($email, FILTER_VALIDATE_EMAIL)
) {
    http_response_code(400);
    echo json_encode(['success' => false]);
    exit;
}

$recipient = 'za.gr@web.de';

$subject = 'Neue Portfolio-Nachricht';

$body =
    "Name: $name\n" .
    "E-Mail: $email\n\n" .
    "Nachricht:\n$message";

$headers = [
    'From' => 'portfolio@deine-domain.de',
    'Reply-To' => $email,
    'Content-Type' => 'text/plain; charset=UTF-8'
];

$success = mail(
    $recipient,
    $subject,
    $body,
    $headers
);

if (!$success) {
    http_response_code(500);
}

echo json_encode([
    'success' => $success
]);