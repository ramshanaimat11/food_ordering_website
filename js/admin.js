document.addEventListener("DOMContentLoaded", function () {
    const ordersContainer = document.getElementById("adminOrders");
    const noOrdersMessage = document.getElementById("noOrdersMessage");
    const statusFilter = document.getElementById("statusFilter");
    const refreshButton = document.getElementById("refreshOrders");

    const allowedStatuses = [
        "Pending",
        "Preparing",
        "On the Way",
        "Delivered",
        "Cancelled"
    ];

    function getOrders() {
        try {
            return JSON.parse(localStorage.getItem("foodOrders")) || [];
        } catch (error) {
            return [];
        }
    }

    function saveOrders(orders) {
        localStorage.setItem("foodOrders", JSON.stringify(orders));
    }

    function getCustomerName(customer) {
        if (typeof customer === "string") {
            return customer;
        }

        if (customer && typeof customer === "object") {
            return customer.name || customer.fullName || "Customer";
        }

        return "Customer";
    }

    function getOrderTotal(order) {
        const summary = order.summary || {};
        return Number(summary.total ?? order.total ?? 0);
    }

    function getItemName(item) {
        return item.name || item.title || "Food item";
    }

    function getItemQuantity(item) {
        return Number(item.quantity || item.qty || 1);
    }

    function updateStatistics(orders) {
        document.getElementById("totalOrders").textContent = orders.length;

        document.getElementById("pendingOrders").textContent =
            orders.filter(function (order) {
                return (order.status || "Pending") === "Pending";
            }).length;

        document.getElementById("deliveredOrders").textContent =
            orders.filter(function (order) {
                return order.status === "Delivered";
            }).length;
    }

    function createTextElement(tagName, className, text) {
        const element = document.createElement(tagName);
        element.className = className;
        element.textContent = text;
        return element;
    }

    function renderOrders() {
        const orders = getOrders();
        const selectedStatus = statusFilter.value;

        updateStatistics(orders);
        ordersContainer.innerHTML = "";

        const filteredOrders = orders.filter(function (order) {
            const status = order.status || "Pending";
            return selectedStatus === "All" || status === selectedStatus;
        });

        noOrdersMessage.hidden = filteredOrders.length > 0;

        filteredOrders.forEach(function (order) {
            const card = document.createElement("article");
            card.className = "admin-order-card";

            const header = document.createElement("div");
            header.className = "admin-order-header";

            const orderHeading = document.createElement("div");
            orderHeading.appendChild(
                createTextElement(
                    "div",
                    "admin-order-id",
                    "Order ID: " + (order.orderId || "N/A")
                )
            );
            orderHeading.appendChild(
                createTextElement(
                    "div",
                    "admin-order-date",
                    "Order Date: " + (order.orderDate || "N/A")
                )
            );

            const currentStatus = order.status || "Pending";
            const statusBadge = createTextElement(
                "span",
                "admin-order-status",
                currentStatus
            );

            header.appendChild(orderHeading);
            header.appendChild(statusBadge);
            card.appendChild(header);

            const customerInfo = document.createElement("div");
            customerInfo.className = "admin-customer-info";

            customerInfo.appendChild(
                createTextElement(
                    "div",
                    "",
                    "Customer: " + getCustomerName(order.customer)
                )
            );

            customerInfo.appendChild(
                createTextElement(
                    "div",
                    "",
                    "Delivery Address: " + (order.address || "Not provided")
                )
            );

            customerInfo.appendChild(
                createTextElement(
                    "div",
                    "",
                    "Payment: " + (order.paymentMethod || "Not specified")
                )
            );

            card.appendChild(customerInfo);

            const itemsSection = document.createElement("div");
            itemsSection.className = "admin-order-items";

            const items = Array.isArray(order.items) ? order.items : [];

            if (items.length === 0) {
                itemsSection.textContent = "No item details available.";
            } else {
                items.forEach(function (item) {
                    const itemLine = document.createElement("div");
                    itemLine.textContent =
                        getItemName(item) + " × " + getItemQuantity(item);
                    itemsSection.appendChild(itemLine);
                });
            }

            card.appendChild(itemsSection);

            const totalRow = document.createElement("div");
            totalRow.className = "admin-order-total";
            totalRow.appendChild(createTextElement("span", "", "Order Total"));

            const totalValue = createTextElement(
                "strong",
                "",
                "Rs. " + getOrderTotal(order).toLocaleString("en-PK")
            );
            totalRow.appendChild(totalValue);
            card.appendChild(totalRow);

            const actions = document.createElement("div");
            actions.className = "admin-order-actions";

            const statusSelect = document.createElement("select");
            statusSelect.setAttribute("aria-label", "Update order status");

            allowedStatuses.forEach(function (status) {
                const option = document.createElement("option");
                option.value = status;
                option.textContent = status;
                option.selected = status === currentStatus;
                statusSelect.appendChild(option);
            });

            const saveButton = document.createElement("button");
            saveButton.type = "button";
            saveButton.className = "save-status-button";
            saveButton.textContent = "Save Status";

            saveButton.addEventListener("click", function () {
                const updatedOrders = getOrders();
                const matchingOrder = updatedOrders.find(function (savedOrder) {
                    return String(savedOrder.orderId) === String(order.orderId);
                });

                if (!matchingOrder) {
                    alert("Order not found. Please refresh the dashboard.");
                    renderOrders();
                    return;
                }

                matchingOrder.status = statusSelect.value;
                saveOrders(updatedOrders);
                renderOrders();

                alert("Order status updated successfully.");
            });

            actions.appendChild(statusSelect);
            actions.appendChild(saveButton);
            card.appendChild(actions);

            ordersContainer.appendChild(card);
        });
    }

    statusFilter.addEventListener("change", renderOrders);
    refreshButton.addEventListener("click", renderOrders);

    renderOrders();
});