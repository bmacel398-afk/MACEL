// scripts/login.js

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    const messageBox = document.getElementById("loginMessage");
    const forgotBtn = document.getElementById("forgotPassword");

    // DEMO credentials — change these to whatever you want
    const DEMO_EMAIL = "macelcute@gmail.com";
    const DEMO_PASSWORD = "cuteko123";

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const email = form.username.value.trim();
            const pw = form.password.value.trim();

            if (!email || !pw) {
                messageBox.textContent = "Please fill in all fields.";
                messageBox.style.color = "#ff7979";
                return;
            }

            // Check login credentials
            if (email === DEMO_EMAIL && pw === DEMO_PASSWORD) {
                messageBox.textContent = "Login successful. Redirecting…";
                messageBox.style.color = "#7bed9f";

                setTimeout(() => {
                    window.location.href = "index.html";
                }, 1500);
            } else {
                messageBox.textContent = "Incorrect email or password.";
                messageBox.style.color = "#ff6b6b";
            }
        });
    }

    if (forgotBtn) {
        forgotBtn.addEventListener("click", () => {
            messageBox.textContent =
                "A password reset link has been sent to your email (demo).";
            messageBox.style.color = "#f5d76e";
        });
    }
});
