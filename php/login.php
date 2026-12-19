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

// Form se aane wala data receive karein
$data = json_decode(file_get_contents("php://input"), true);

$email    = trim($data["email"] ?? $_POST["email"] ?? "");
$password = $data["password"] ?? $_POST["password"] ?? "";

// 1. Empty check
if (empty($email) || empty($password)) {
    echo json_encode([
        "status" => "error",
        "message" => "Email and password are required."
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

// 3. Database se user find karein
$stmt = $conn->prepare("SELECT id, full_name, email, password FROM users WHERE email = ?");
if (!$stmt) {
    echo json_encode([
        "status" => "error",
        "message" => "Database error: " . $conn->error
    ]);
    exit;
}

$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    echo json_encode([
        "status" => "error",
        "message" => "Invalid email or password."
    ]);
    $stmt->close();
    $conn->close();
    exit;
}

$user = $result->fetch_assoc();

// 4. Password verify karein
if (!password_verify($password, $user["password"])) {
    echo json_encode([
        "status" => "error",
        "message" => "Invalid email or password."
    ]);
    $stmt->close();
    $conn->close();
    exit;
}

// 5. Session set karein
$_SESSION["user_id"] = $user["id"];
$_SESSION["full_name"] = $user["full_name"];
$_SESSION["email"] = $user["email"];

echo json_encode([
    "status" => "success",
    "message" => "Login successful!",
    "user" => [
        "id" => $user["id"],
        "full_name" => $user["full_name"],
        "email" => $user["email"]
    ]
]);

$stmt->close();
$conn->close();
?>