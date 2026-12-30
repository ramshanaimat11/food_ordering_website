<?php
session_start();
header("Content-Type: application/json");
require_once "db_connect.php";

// Sirf POST request allow karein
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode([
        "status" => "error",
        "message" => "Invalid request method."
    ]);
    exit;
}

// Check karein ke user logged in hai ya nahi
if (!isset($_SESSION["user_id"])) {
    echo json_encode([
        "status" => "error",
        "message" => "Please log in to update your profile."
    ]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);
$full_name = trim($data["full_name"] ?? $_POST["full_name"] ?? "");
$user_id   = $_SESSION["user_id"];

// Empty check
if (empty($full_name)) {
    echo json_encode([
        "status" => "error",
        "message" => "Full name cannot be empty."
    ]);
    exit;
}

// XSS sanitization
$full_name = htmlspecialchars($full_name, ENT_QUOTES, 'UTF-8');

// Database mein naam update karein
$stmt = $conn->prepare("UPDATE users SET full_name = ? WHERE id = ?");
if (!$stmt) {
    echo json_encode([
        "status" => "error",
        "message" => "Database error: " . $conn->error
    ]);
    exit;
}

$stmt->bind_param("si", $full_name, $user_id);

if ($stmt->execute()) {
    $_SESSION["full_name"] = $full_name;
    echo json_encode([
        "status" => "success",
        "message" => "Profile updated successfully!",
        "user" => [
            "id" => $user_id,
            "full_name" => $full_name,
            "email" => $_SESSION["email"] ?? ""
        ]
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Failed to update profile."
    ]);
}

$stmt->close();
$conn->close();
?>