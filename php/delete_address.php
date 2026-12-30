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
$address_id = intval($data["id"] ?? 0);
$user_id    = $_SESSION["user_id"];

if ($address_id <= 0) {
    echo json_encode(["status" => "error", "message" => "Invalid address ID."]);
    exit;
}

$stmt = $conn->prepare("DELETE FROM addresses WHERE id = ? AND user_id = ?");
if (!$stmt) {
    echo json_encode(["status" => "error", "message" => "Database error: " . $conn->error]);
    exit;
}

$stmt->bind_param("ii", $address_id, $user_id);

if ($stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "Address deleted successfully!"]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to delete address."]);
}

$stmt->close();
$conn->close();
?>