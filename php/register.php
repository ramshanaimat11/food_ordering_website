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

// Basic empty check
if (empty($full_name) || empty($email) || empty($password)) {
    echo json_encode([
        "status" => "error",
        "message" => "All fields are required."
    ]);
    exit;
}
?>