document.addEventListener("DOMContentLoaded", function () {
    const orders = JSON.parse(localStorage.getItem("foodOrders")) || [];
    const selectedOrderId = localStorage.getItem("selectedOrderId");

    const orderNotFound = document.getElementById("orderNotFound");
    const trackingDetails = document.getElementById("trackingDetails");

    const order = orders.find(function (item) {
        return String(item.orderId) === String(selectedOrderId);
    });

    if (!order) {
        orderNotFound.hidden = false;
        trackingDetails.hidden = true;
        return;
    }

    orderNotFound.hidden = true;
    trackingDetails.hidden = false;

    document.getElementById("trackingOrderId").textContent = order.orderId || "N/A";
    document.getElementById("trackingOrderDate").textContent = order.orderDate || "N/A";

    const status = order.status || "Pending";
    document.getElementById("currentStatus").textContent = status;

    const statusMessages = {
        "Pending": "Your order has been placed and is waiting for confirmation.",
        "Preparing": "Your food is being prepared.",
        "On the Way": "Your order is on the way.",
        "Delivered": "Your order has been delivered. Enjoy your meal!",
        "Cancelled": "This order has been cancelled."
    };

    document.getElementById("statusMessage").textContent =
        statusMessages[status] || "Your order status is being updated.";

    const steps = ["Pending", "Preparing", "On the Way", "Delivered"];
    const currentStep = steps.indexOf(status);
    const progressSteps = document.querySelectorAll(".progress-step");
    const progressLines = document.querySelectorAll(".progress-line");

    progressSteps.forEach(function (step, index) {
        step.classList.toggle(
            "completed",
            currentStep !== -1 && index <= currentStep
        );
    });

    progressLines.forEach(function (line, index) {
        line.classList.toggle(
            "completed",
            currentStep !== -1 && index < currentStep
        );
    });

    if (status === "Cancelled") {
        document.querySelector(".tracking-progress").hidden = true;
    }

    const itemsContainer = document.getElementById("trackingItems");
    itemsContainer.innerHTML = "";

    const items = order.items || [];

    if (items.length === 0) {
        itemsContainer.textContent = "No item details available.";
    } else {
        items.forEach(function (item) {
            const row = document.createElement("div");
            row.className = "tracking-item";

            const name = document.createElement("span");
            name.textContent = item.name || item.title || "Food item";

            const quantity = document.createElement("span");
            quantity.textContent = "Qty: " + (item.quantity || item.qty || 1);

            row.appendChild(name);
            row.appendChild(quantity);
            itemsContainer.appendChild(row);
        });
    }

    const summary = order.summary || {};
    const total = summary.total ?? order.total ?? 0;

    document.getElementById("trackingTotal").textContent =
        "Rs. " + Number(total).toLocaleString("en-PK");
});