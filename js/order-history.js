// Order History JavaScript

document.addEventListener("DOMContentLoaded", function () {

    const orderHistory = document.getElementById("orderHistory");
    const emptyMessage = document.getElementById("emptyMessage");

    // Get Orders from Local Storage
    let orders = JSON.parse(localStorage.getItem("foodOrders")) || [];

    // Currency Formatter
    function formatPrice(amount) {
        return "Rs. " + Number(amount || 0).toFixed(2);
    }

    // Display Order History
    function displayOrders() {

        orderHistory.innerHTML = "";

        // Check if Orders Exist
        if (orders.length === 0) {

            emptyMessage.style.display = "block";
            return;
        }

        emptyMessage.style.display = "none";

        // Show Latest Order First
        const reversedOrders = [...orders].reverse();

        reversedOrders.forEach(function (order) {

            // Create Order Card
            const orderCard = document.createElement("div");
            orderCard.className = "order-card";

            // Order Header
            const orderHeader = document.createElement("div");
            orderHeader.className = "order-header";

            const orderInfo = document.createElement("div");

            const orderId = document.createElement("p");
            orderId.className = "order-id";
            orderId.textContent = "Order ID: " + order.orderId;

            const orderDate = document.createElement("p");
            orderDate.className = "order-date";
            orderDate.textContent = "Order Date: " + order.orderDate;

            orderInfo.appendChild(orderId);
            orderInfo.appendChild(orderDate);

            const orderStatus = document.createElement("span");
            orderStatus.className = "order-status";
            orderStatus.textContent = order.status || "Pending";

            orderHeader.appendChild(orderInfo);
            orderHeader.appendChild(orderStatus);

            // Ordered Items Section
            const itemsSection = document.createElement("div");
            itemsSection.className = "order-items";

            const heading = document.createElement("h3");
            heading.textContent = "Ordered Items";

            itemsSection.appendChild(heading);

            // Display Food Items
            (order.items || []).forEach(function (item) {

                const itemRow = document.createElement("div");
                itemRow.className = "item-row";

                const itemName = document.createElement("span");
                itemName.className = "item-name";

                itemName.textContent =
                    item.name + " x " + item.quantity;

                const itemPrice = document.createElement("strong");

                const totalPrice =
                    Number(item.price) * Number(item.quantity);

                itemPrice.textContent = formatPrice(totalPrice);

                itemRow.appendChild(itemName);
                itemRow.appendChild(itemPrice);

                itemsSection.appendChild(itemRow);

            });

            // Order Total
            const orderTotal = document.createElement("div");
            orderTotal.className = "order-total";

            const totalLabel = document.createElement("span");
            totalLabel.textContent = "Total Amount";

            const totalPrice = document.createElement("span");
            totalPrice.className = "total-price";

            totalPrice.textContent = formatPrice(order.summary.total);

            orderTotal.appendChild(totalLabel);
            orderTotal.appendChild(totalPrice);

            // Buttons Section
            const buttonSection = document.createElement("div");
            buttonSection.className = "order-buttons";

            // Track Order Button
            const trackButton = document.createElement("button");
            trackButton.className = "track-button";
            trackButton.textContent = "Track Order";

            trackButton.addEventListener("click", function () {

                // Save Selected Order ID
                localStorage.setItem(
                    "selectedOrderId",
                    order.orderId
                );

                // Open Track Order Page
                window.location.href = "track-order.html";

            });

            // View Details Button
            const detailsButton = document.createElement("button");
            detailsButton.className = "details-button";
            detailsButton.textContent = "View Details";

            detailsButton.addEventListener("click", function () {

                const customerName =
                    order.customer?.name || "Customer";

                const address =
                    order.address?.street || "Not provided";

                const city =
                    order.address?.city || "";

                alert(
                    "Order ID: " + order.orderId +
                    "\nCustomer: " + customerName +
                    "\nAddress: " + address + ", " + city +
                    "\nPayment Method: " + order.paymentMethod
                );

            });

            buttonSection.appendChild(trackButton);
            buttonSection.appendChild(detailsButton);

            // Add All Sections to Order Card
            orderCard.appendChild(orderHeader);
            orderCard.appendChild(itemsSection);
            orderCard.appendChild(orderTotal);
            orderCard.appendChild(buttonSection);

            // Add Order Card to Page
            orderHistory.appendChild(orderCard);

        });

    }

    // Initial Display
    displayOrders();

});