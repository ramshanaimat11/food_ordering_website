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
$user_id          = $_SESSION["user_id"];
$current_password = $data["current_password"] ?? "";
$new_password     = $data["new_password"] ?? "";

if (empty($current_password) || empty($new_password)) {
    echo json_encode(["status" => "error", "message" => "All password fields are required."]);
    exit;
}

if (strlen($new_password) < 6) {
    echo json_encode(["status" => "error", "message" => "New password must be at least 6 characters."]);
    exit;
}

// Current password database se check karein
$stmt = $conn->prepare("SELECT password FROM users WHERE id = ?");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    echo json_encode(["status" => "error", "message" => "User not found."]);
    exit;
}

$user = $result->fetch_assoc();
$stmt->close();

if (!password_verify($current_password, $user["password"])) {
    echo json_encode(["status" => "error", "message" => "Current password is incorrect."]);
    exit;
}

// Naya password hash kar ke save karein
$hashed_password = password_hash($new_password, PASSWORD_DEFAULT);
$update_stmt = $conn->prepare("UPDATE users SET password = ? WHERE id = ?");
$update_stmt->bind_param("si", $hashed_password, $user_id);

if ($update_stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "Password updated successfully!"]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to update password."]);
}

$update_stmt->close();
$conn->close();
?>