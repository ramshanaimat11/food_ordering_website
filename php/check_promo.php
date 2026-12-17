<?php
header('Content-Type: application/json');
require_once 'db_connect.php';

$code = isset($_GET['code']) ? strtoupper(trim($_GET['code'])) : '';

if ($code === '') {
    echo json_encode([
        'status' => 'error',
        'valid' => false,
        'message' => 'Promo code is required.'
    ]);
    exit;
}

$stmt = $conn->prepare("SELECT code, discount_percent FROM promo_codes WHERE UPPER(code) = ? LIMIT 1");
if (!$stmt) {
    echo json_encode([
        'status' => 'error',
        'valid' => false,
        'message' => 'Database query preparation failed.'
    ]);
    exit;
}

$stmt->bind_param("s", $code);
$stmt->execute();
$result = $stmt->get_result();

if ($row = $result->fetch_assoc()) {
    echo json_encode([
        'status' => 'success',
        'valid' => true,
        'code' => $row['code'],
        'discount_percent' => (int)$row['discount_percent'],
        'message' => "Promo code {$row['code']} applied!"
    ]);
} else {
    echo json_encode([
        'status' => 'error',
        'valid' => false,
        'message' => 'Invalid or expired promo code.'
    ]);
}

$stmt->close();
$conn->close();
?>