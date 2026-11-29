// Checkout Page JavaScript

document.addEventListener("DOMContentLoaded", function () {

    const checkoutForm = document.getElementById("checkoutForm");
    const checkoutItems = document.getElementById("checkoutItems");
    const checkoutTotal = document.getElementById("checkoutTotal");
    const placeOrderBtn = document.getElementById("placeOrderBtn");

    // Get Cart Data (Using sessionStorage so old cart clears when browser/tab closes)
    let cart = JSON.parse(sessionStorage.getItem("foodCart")) || [];

    // Get Order Summary
    let summary = JSON.parse(sessionStorage.getItem("orderSummary")) || {};

    // Currency Formatter
    function formatPrice(amount) {
        return "Rs. " + Math.round(Number(amount)).toLocaleString();
    }

    // Display Order Summary
    function renderCheckout() {

        checkoutItems.innerHTML = "";

        if (cart.length === 0) {
            checkoutItems.innerHTML =
                "<p>Your cart is empty. Please add food items first.</p>";

            checkoutTotal.textContent = formatPrice(0);
            placeOrderBtn.disabled = true;
            return;
        }

        placeOrderBtn.disabled = false;

        let subtotal = 0;

        cart.forEach(item => {

            const itemTotal = Number(item.price) * Number(item.quantity);
            subtotal += itemTotal;

            const itemDiv = document.createElement("div");
            itemDiv.className = "checkout-item";

            const itemName = document.createElement("span");
            itemName.textContent =
                `${item.name} x ${item.quantity}`;

            const itemPrice = document.createElement("strong");
            itemPrice.textContent = formatPrice(itemTotal);

            itemDiv.appendChild(itemName);
            itemDiv.appendChild(itemPrice);

            checkoutItems.appendChild(itemDiv);
        });

        // Calculate Bill
        const savedSubtotal = Number(summary.subtotal);

        if (!Number.isFinite(savedSubtotal) ||
            savedSubtotal !== subtotal) {
<<<<<<< HEAD
            summary.subtotal = Math.round(subtotal);
            summary.tax = Math.round(subtotal * 0.08);
            summary.deliveryFee = 0;
            summary.discount = 0;
=======

            summary.subtotal = subtotal.toFixed(2);
            summary.tax = (subtotal * 0.08).toFixed(2);
            summary.deliveryFee = "0.00";
            summary.discount = "0.00";
>>>>>>> df3ff85 (Order History)
        }

        const tax = Number(summary.tax) || 0;
        const delivery = Number(summary.deliveryFee) || 0;
        const discount = Number(summary.discount) || 0;

        const total = subtotal + tax + delivery - discount;

        checkoutTotal.textContent = formatPrice(total);

        // Save Updated Summary
<<<<<<< HEAD
        summary.total = Math.round(total);
=======
        summary.subtotal = subtotal.toFixed(2);
        summary.total = total.toFixed(2);
>>>>>>> df3ff85 (Order History)

        sessionStorage.setItem(
            "orderSummary",
            JSON.stringify(summary)
        );

        // Display Bill Details
        const billDetails = document.createElement("div");

        billDetails.innerHTML = `
            <div class="checkout-item">
                <span>Subtotal</span>
                <strong>${formatPrice(subtotal)}</strong>
            </div>

            <div class="checkout-item">
                <span>Tax (8%)</span>
                <strong>${formatPrice(tax)}</strong>
            </div>

            <div class="checkout-item">
                <span>Delivery Charges</span>
                <strong>${formatPrice(delivery)}</strong>
            </div>

            <div class="checkout-item">
                <span>Discount</span>
                <strong>-${formatPrice(discount)}</strong>
            </div>
        `;

        checkoutItems.appendChild(billDetails);
    }

    // Generate Short and Unique Order ID
    function generateOrderId(orders) {

        let counter = Number(
            localStorage.getItem("foodOrderCounter")
        ) || 1000;

        let orderId;

        do {
            counter++;
            orderId = "FH" + counter;
        } while (
            orders.some(order => order.orderId === orderId)
        );

        localStorage.setItem(
            "foodOrderCounter",
            counter.toString()
        );

        return orderId;
    }

    // Place Order
    checkoutForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        // Customer Information
        const customer = {
            name: document.getElementById("customerName").value.trim(),
            email: document.getElementById("customerEmail").value.trim(),
            phone: document.getElementById("customerPhone").value.trim()
        };

        // Delivery Information
        const address = {
            street: document.getElementById("streetAddress").value.trim(),
            city: document.getElementById("city").value.trim(),
            postalCode: document.getElementById("postalCode").value.trim(),
            instructions: document.getElementById("deliveryInstructions").value.trim()
        };

        // Payment Method
        const selectedPayment = document.querySelector(
            'input[name="paymentMethod"]:checked'
        );

        if (!selectedPayment) {
            alert("Please select a payment method.");
            return;
        }

        const paymentMethod = selectedPayment.value;

        // Get Existing Orders
        let orders = JSON.parse(
            localStorage.getItem("foodOrders")
        ) || [];

        // Generate Short Order ID
        const orderId = generateOrderId(orders);

        // Create Order
        const order = {
            orderId: orderId,
            customer: customer,
            address: address,
            paymentMethod: paymentMethod,
            items: cart,
            summary: summary,
            orderDate: new Date().toLocaleString(),
            status: "Pending"
        };

<<<<<<< HEAD
        // Save Order in LocalStorage (so Order History stays saved)
        let orders = JSON.parse(localStorage.getItem("foodOrders")) || [];

=======
        // Save Order in Local Storage
>>>>>>> df3ff85 (Order History)
        orders.push(order);

        localStorage.setItem(
            "foodOrders",
            JSON.stringify(orders)
        );

        // Clear Cart completely from both sessionStorage and localStorage
        sessionStorage.removeItem("foodCart");
        sessionStorage.removeItem("orderSummary");
        localStorage.removeItem("foodCart");
        localStorage.removeItem("orderSummary");

        alert(
            "Congratulations! Your order has been placed successfully.\n" +
            "Your Order ID is: " + orderId
        );

        // Redirect to Order History
        window.location.href = "order-history.html";

    });

    // Initial Render
    renderCheckout();

});