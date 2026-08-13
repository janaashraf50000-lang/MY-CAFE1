// ==========================================
// PAYMENT JS
// ==========================================


// عناصر الصفحة
const paymentOptions = document.querySelectorAll(
    'input[name="payment"]'
);

const confirmOrderBtn =
    document.getElementById("confirm-order");

const paymentMessage =
    document.getElementById("payment-message");

const selectedPayment =
    document.getElementById("selected-payment");

const orderSuccess =
    document.getElementById("order-success");

const paymentContainer =
    document.querySelector(".payment-container");

const paymentTotal =
    document.getElementById("payment-total");


// ==========================================
// GET ORDER TOTAL
// ==========================================

// بنحاول نجيب الإجمالي من localStorage
let total = localStorage.getItem("cartTotal");

// لو مفيش قيمة محفوظة
if (!total) {

    total = localStorage.getItem("total");

}


// لو لقينا الإجمالي
if (total) {

    paymentTotal.textContent =
        parseFloat(total).toFixed(2);

}


// ==========================================
// CHOOSE PAYMENT METHOD
// ==========================================

paymentOptions.forEach(function (option) {

    option.addEventListener("change", function () {

        if (this.value === "cash") {

            selectedPayment.textContent =
                "Cash";

        }

        else if (this.value === "visa") {

            selectedPayment.textContent =
                "Visa / Mastercard";

        }

        else if (this.value === "applepay") {

            selectedPayment.textContent =
                "Apple Pay";

        }


        // نمسح رسالة الخطأ
        paymentMessage.textContent = "";

    });

});


// ==========================================
// CONFIRM ORDER
// ==========================================

confirmOrderBtn.addEventListener("click", function () {


    // نعرف طريقة الدفع المختارة
    const selectedOption =
        document.querySelector(
            'input[name="payment"]:checked'
        );


    // لو مفيش طريقة دفع
    if (!selectedOption) {

        paymentMessage.textContent =
            "Please choose a payment method.";

        paymentMessage.style.color =
            "#b85c5c";

        return;

    }


    // ======================================
    // PAYMENT SELECTED
    // ======================================

    let paymentMethod = "";


    if (selectedOption.value === "cash") {

        paymentMethod = "Cash";

    }

    else if (selectedOption.value === "visa") {

        paymentMethod = "Visa / Mastercard";

    }

    else if (selectedOption.value === "applepay") {

        paymentMethod = "Apple Pay";

    }


    // ======================================
    // SAVE PAYMENT INFORMATION
    // ======================================

    localStorage.setItem(
        "paymentMethod",
        paymentMethod
    );


    localStorage.setItem(
        "orderConfirmed",
        "true"
    );


    // ======================================
    // SHOW SUCCESS MESSAGE
    // ======================================

    paymentContainer.style.display =
        "none";


    orderSuccess.style.display =
        "block";


    // نرجع الصفحة لأعلى
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});