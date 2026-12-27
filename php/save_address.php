<?php
session_start();
header("Content-Type: application/json");
require_once "db_connect.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode(["status" => "error", "message" => "Invalid request method."]);
    exit;
}

if (!isset($_SESSION["user_id"])) {
    echo json_encode(["status" => "error", "message" => "Please log in first."]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);
$user_id = $_SESSION["user_id"];
$label   = htmlspecialchars(trim($data["label"] ?? "Home"), ENT_QUOTES, 'UTF-8');
$street  = htmlspecialchars(trim($data["street"] ?? ""), ENT_QUOTES, 'UTF-8');
$city    = htmlspecialchars(trim($data["city"] ?? ""), ENT_QUOTES, 'UTF-8');

if (empty($street) || empty($city)) {
    echo json_encode(["status" => "error", "message" => "Street and city are required."]);
    exit;
}

$stmt = $conn->prepare("INSERT INTO addresses (user_id, label, street, city) VALUES (?, ?, ?, ?)");
if (!$stmt) {
    echo json_encode(["status" => "error", "message" => "Database error: " . $conn->error]);
    exit;
}

$stmt->bind_param("isss", $user_id, $label, $street, $city);

if ($stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "Address saved successfully!"]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to save address."]);
}

$stmt->close();
$conn->close();
?>