<<<<<<< HEAD
<?php
header("Content-Type: application/json");

include "db_connect.php";

$conn->set_charset("utf8mb4");

// Get search details
$order_code = trim($_GET["order_code"] ?? "");
$customer_id = (int)($_GET["customer_id"] ?? 0);

// Track a single order
if ($order_code !== "") {

    $stmt = $conn->prepare(
        "SELECT * FROM orders WHERE order_code = ?"
    );

    $stmt->bind_param("s", $order_code);

}
// Get customer's order history
elseif ($customer_id > 0) {

    $stmt = $conn->prepare(
        "SELECT * FROM orders
        WHERE customer_id = ?
        ORDER BY created_at DESC"
    );

    $stmt->bind_param("i", $customer_id);

}
else {
    echo json_encode([
        "status" => "error",
        "message" => "Order ID or customer ID is required"
    ]);
    exit;
}

$stmt->execute();

$result = $stmt->get_result();

$orders = [];

while ($row = $result->fetch_assoc()) {

    $row["items"] = json_decode(
        $row["items_json"], true
    );

    unset($row["items_json"]);

    $orders[] = $row;
}

echo json_encode([
    "status" => "success",
    "orders" => $orders
]);

$stmt->close();
$conn->close();
?>
=======
<?php
header("Content-Type: application/json");

include "db_connect.php";

$conn->set_charset("utf8mb4");

// Get search details
$order_code = trim($_GET["order_code"] ?? "");
$customer_id = (int)($_GET["customer_id"] ?? 0);

// Track a single order
if ($order_code !== "") {

    $stmt = $conn->prepare(
        "SELECT * FROM orders WHERE order_code = ?"
    );

    $stmt->bind_param("s", $order_code);

}
// Get customer's order history
elseif ($customer_id > 0) {

    $stmt = $conn->prepare(
        "SELECT * FROM orders
        WHERE customer_id = ?
        ORDER BY created_at DESC"
    );

    $stmt->bind_param("i", $customer_id);

}
else {
    echo json_encode([
        "status" => "error",
        "message" => "Order ID or customer ID is required"
    ]);
    exit;
}

$stmt->execute();

$result = $stmt->get_result();

$orders = [];

while ($row = $result->fetch_assoc()) {

    $row["items"] = json_decode(
        $row["items_json"], true
    );

    unset($row["items_json"]);

    $orders[] = $row;
}

echo json_encode([
    "status" => "success",
    "orders" => $orders
]);

$stmt->close();
$conn->close();
?>
>>>>>>> 3dc5d62360f34c2301796c5b0bda62ab2567812b
