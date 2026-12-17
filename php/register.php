<?php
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

// Form se aane wala data receive karein
$data = json_decode(file_get_contents("php://input"), true);

$full_name = trim($data["full_name"] ?? $_POST["full_name"] ?? "");
$email     = trim($data["email"] ?? $_POST["email"] ?? "");
$password  = $data["password"] ?? $_POST["password"] ?? "";

// 1. Basic empty check
if (empty($full_name) || empty($email) || empty($password)) {
    echo json_encode([
        "status" => "error",
        "message" => "All fields are required."
    ]);
    exit;
}

// 2. Email format validation
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        "status" => "error",
        "message" => "Please enter a valid email address."
    ]);
    exit;
}

// 3. Password length & strength check
if (strlen($password) < 6) {
    echo json_encode([
        "status" => "error",
        "message" => "Password must be at least 6 characters long."
    ]);
    exit;
}

// 4. XSS sanitization for full name
$full_name = htmlspecialchars($full_name, ENT_QUOTES, 'UTF-8');

// 5. Secure password hashing (Day 2 addition)
$hashed_password = password_hash($password, PASSWORD_DEFAULT);

?>