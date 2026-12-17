<<<<<<< HEAD
<?php
header("Content-Type: application/json");

include "db_connect.php";

$conn->set_charset("utf8mb4");

// Receive data from JavaScript
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode([
        "status" => "error",
        "message" => "Invalid order data"
    ]);
    exit;
}

// Get customer details
$name = trim($data["customer_name"] ?? "");
$phone = trim($data["phone"] ?? "");
$address = trim($data["address"] ?? "");
$payment = trim($data["payment_method"] ?? "");
$items = $data["items"] ?? [];
$customer_id = (int)($data["customer_id"] ?? 0);

// Validate data
if ($name === "" || $phone === "" ||
    $address === "" || $payment === "" ||
    !is_array($items) || count($items) === 0) {

    echo json_encode([
        "status" => "error",
        "message" => "Please provide all order details"
    ]);
    exit;
}

// Calculate total
$total = 0;

foreach ($items as $item) {
    $price = (float)($item["price"] ?? 0);
    $quantity = (int)($item["quantity"] ?? 0);

    if ($price < 0 || $quantity <= 0) {
        echo json_encode([
            "status" => "error",
            "message" => "Invalid food item details"
        ]);
        exit;
    }

    $total += $price * $quantity;
}

// Generate order ID
$order_code = "FH" . random_int(100000, 999999);

// Convert items into JSON
$items_json = json_encode($items);

// Save order
$status = "Pending";

$stmt = $conn->prepare(
    "INSERT INTO orders
    (order_code, customer_id, customer_name, phone,
    address, payment_method, items_json, total_amount, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
);

$stmt->bind_param(
    "sisssssds",
    $order_code,
    $customer_id,
    $name,
    $phone,
    $address,
    $payment,
    $items_json,
    $total,
    $status
);

if ($stmt->execute()) {
    echo json_encode([
        "status" => "success",
        "message" => "Order placed successfully",
        "order_id" => $order_code,
        "total" => $total
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Unable to place order"
    ]);
}

$stmt->close();
$conn->close();
?>
=======
<?php
header("Content-Type: application/json");

include "db_connect.php";

$conn->set_charset("utf8mb4");

// Receive data from JavaScript
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode([
        "status" => "error",
        "message" => "Invalid order data"
    ]);
    exit;
}

// Get customer details
$name = trim($data["customer_name"] ?? "");
$phone = trim($data["phone"] ?? "");
$address = trim($data["address"] ?? "");
$payment = trim($data["payment_method"] ?? "");
$items = $data["items"] ?? [];
$customer_id = (int)($data["customer_id"] ?? 0);

// Validate data
if ($name === "" || $phone === "" ||
    $address === "" || $payment === "" ||
    !is_array($items) || count($items) === 0) {

    echo json_encode([
        "status" => "error",
        "message" => "Please provide all order details"
    ]);
    exit;
}

// Calculate total
$total = 0;

foreach ($items as $item) {
    $price = (float)($item["price"] ?? 0);
    $quantity = (int)($item["quantity"] ?? 0);

    if ($price < 0 || $quantity <= 0) {
        echo json_encode([
            "status" => "error",
            "message" => "Invalid food item details"
        ]);
        exit;
    }

    $total += $price * $quantity;
}

// Generate order ID
$order_code = "FH" . random_int(100000, 999999);

// Convert items into JSON
$items_json = json_encode($items);

// Save order
$status = "Pending";

$stmt = $conn->prepare(
    "INSERT INTO orders
    (order_code, customer_id, customer_name, phone,
    address, payment_method, items_json, total_amount, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
);

$stmt->bind_param(
    "sisssssds",
    $order_code,
    $customer_id,
    $name,
    $phone,
    $address,
    $payment,
    $items_json,
    $total,
    $status
);

if ($stmt->execute()) {
    echo json_encode([
        "status" => "success",
        "message" => "Order placed successfully",
        "order_id" => $order_code,
        "total" => $total
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Unable to place order"
    ]);
}

$stmt->close();
$conn->close();
?>
>>>>>>> 3dc5d62360f34c2301796c5b0bda62ab2567812b
