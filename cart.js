// ==========================================
// Get Cart From LocalStorage
// ==========================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];


// ==========================================
// Get Elements
// ==========================================

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

const discountInput = document.getElementById("discount-code");
const applyDiscountBtn = document.getElementById("apply-discount");
const discountMessage = document.getElementById("discount-message");

const discountAmountElement =
    document.getElementById("discount-amount");

const paymentBtn =
    document.getElementById("payment-btn");


// ==========================================
// Discount
// ==========================================

const discountCode = "MATCHA100";
const discountValue = 100;


// ==========================================
// Variables
// ==========================================

let currentSubtotal = 0;
let currentDiscount = 0;
let currentTotal = 0;


// ==========================================
// Display Cart
// ==========================================

function displayCart() {

    cartItems.innerHTML = "";

    let subtotal = 0;


    // ======================================
    // Empty Cart
    // ======================================

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <h2>Your Cart Is Empty 🛒</h2>
        `;

        cartTotal.textContent = "0";

        if (discountAmountElement) {
            discountAmountElement.textContent = "0";
        }

        const subtotalElement =
            document.getElementById("cart-subtotal");

        if (subtotalElement) {
            subtotalElement.textContent = "0";
        }

        currentSubtotal = 0;
        currentDiscount = 0;
        currentTotal = 0;

        localStorage.setItem("cartTotal", "0");

        return;
    }


    // ======================================
    // Display Products
    // ======================================

    cart.forEach(function(product, index) {

        const item = document.createElement("div");

        item.classList.add("cart-item");


        item.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
                class="cart-product-image"
            >

            <div class="cart-product-info">

                <h3>
                    ${product.name}
                </h3>

                <p>
                    EGP ${product.price}
                </p>

                <div class="quantity">

                    <button
                        onclick="decreaseQuantity(${index})">

                        -

                    </button>

                    <span>
                        ${product.quantity}
                    </span>

                    <button
                        onclick="increaseQuantity(${index})">

                        +

                    </button>

                </div>

                <button
                    class="remove-btn"
                    onclick="removeProduct(${index})">

                    Remove

                </button>

            </div>

        `;


        cartItems.appendChild(item);


        // Calculate subtotal

        subtotal +=
            Number(product.price) *
            Number(product.quantity);

    });


    // ======================================
    // Save Subtotal
    // ======================================

    currentSubtotal = subtotal;


    // ======================================
    // Show Subtotal
    // ======================================

    const subtotalElement =
        document.getElementById("cart-subtotal");

    if (subtotalElement) {

        subtotalElement.textContent =
            subtotal.toFixed(2);

    }


    // ======================================
    // Calculate Total
    // ======================================

    currentTotal =
        currentSubtotal - currentDiscount;


    // Prevent negative total

    if (currentTotal < 0) {

        currentTotal = 0;

    }


    // ======================================
    // Show Total
    // ======================================

    cartTotal.textContent =
        currentTotal.toFixed(2);


    // ======================================
    // Show Discount
    // ======================================

    if (discountAmountElement) {

        discountAmountElement.textContent =
            currentDiscount.toFixed(2);

    }


    // ======================================
    // Save Total For Payment Page
    // ======================================

    localStorage.setItem(
        "cartTotal",
        currentTotal
    );

}


// ==========================================
// Increase Quantity
// ==========================================

function increaseQuantity(index) {

    cart[index].quantity++;

    saveCart();

}


// ==========================================
// Decrease Quantity
// ==========================================

function decreaseQuantity(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);

    }

    saveCart();

}


// ==========================================
// Remove Product
// ==========================================

function removeProduct(index) {

    cart.splice(index, 1);

    saveCart();

}


// ==========================================
// Save Cart
// ==========================================

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    // Reset discount after changing products

    currentDiscount = 0;


    if (discountAmountElement) {

        discountAmountElement.textContent = "0";

    }


    if (discountMessage) {

        discountMessage.textContent = "";

    }


    displayCart();

}


// ==========================================
// APPLY DISCOUNT
// ==========================================

if (applyDiscountBtn) {

    applyDiscountBtn.addEventListener(
        "click",
        function() {

            const code =
                discountInput.value
                .trim()
                .toUpperCase();


            // ==============================
            // Calculate Subtotal
            // ==============================

            let subtotal = 0;

            cart.forEach(function(item) {

                subtotal +=
                    Number(item.price) *
                    Number(item.quantity);

            });


            currentSubtotal = subtotal;


            // ==============================
            // Show Subtotal
            // ==============================

            const subtotalElement =
                document.getElementById("cart-subtotal");

            if (subtotalElement) {

                subtotalElement.textContent =
                    subtotal.toFixed(2);

            }


            // ==============================
            // Correct Discount Code
            // ==============================

            if (code === discountCode) {

                // خصم 100 جنيه

                currentDiscount =
                    Math.min(
                        discountValue,
                        currentSubtotal
                    );


                // Calculate final total

                currentTotal =
                    currentSubtotal -
                    currentDiscount;


                // ==========================
                // Show Discount
                // ==========================

                if (discountAmountElement) {

                    discountAmountElement.textContent =
                        currentDiscount.toFixed(2);

                }


                // ==========================
                // Show Total
                // ==========================

                cartTotal.textContent =
                    currentTotal.toFixed(2);


                // ==========================
                // Save Final Total
                // ==========================

                localStorage.setItem(
                    "cartTotal",
                    currentTotal
                );


                // ==========================
                // Success Message
                // ==========================

                if (discountMessage) {

                    discountMessage.textContent =
                        "100 EGP discount applied successfully!";

                    discountMessage.style.color =
                        "#8a9a5b";

                }

            } else {

                // ==============================
                // Wrong Code
                // ==============================

                currentDiscount = 0;

                currentTotal =
                    currentSubtotal;


                // ==========================
                // Show Discount
                // ==========================

                if (discountAmountElement) {

                    discountAmountElement.textContent =
                        "0";

                }


                // ==========================
                // Show Total
                // ==========================

                cartTotal.textContent =
                    currentTotal.toFixed(2);


                // ==========================
                // Save Total
                // ==========================

                localStorage.setItem(
                    "cartTotal",
                    currentTotal
                );


                // ==========================
                // Error Message
                // ==========================

                if (discountMessage) {

                    discountMessage.textContent =
                        "Invalid discount code.";

                    discountMessage.style.color =
                        "#b85c5c";

                }

            }

        }
    );

}


// ==========================================
// GO TO PAYMENT PAGE
// ==========================================

if (paymentBtn) {

    paymentBtn.addEventListener(
        "click",
        function() {

            // قبل الانتقال نحفظ آخر Total

            localStorage.setItem(
                "cartTotal",
                currentTotal
            );


            window.location.href =
                "payment.html";

        }
    );

}


// ==========================================
// Display Cart When Page Opens
// ==========================================

displayCart();