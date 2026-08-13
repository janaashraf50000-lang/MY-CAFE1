const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    // Check empty fields
    if (emailValue === "" || passwordValue === "") {
        message.textContent = "Please fill in all fields.";
        message.style.color = "red";
        return;
    }

    // Check email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailValue)) {
        message.textContent = "Please enter a valid email address.";
        message.style.color = "red";
        return;
    }

    // Check password length
    if (passwordValue.length < 6) {
        message.textContent = "Password must be at least 6 characters.";
        message.style.color = "red";
        return;
    }

    // Success
    message.textContent = "Login successful!";
    message.style.color = "green";

    // Example: move to another page
    // window.location.href = "home.html";
});


// Sign Up
document.getElementById("signUp").addEventListener("click", function () {
    window.location.href = "signup.html";
});