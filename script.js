
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");
const progressFill = document.querySelector(".progress-fill");

// Show and hide password

togglePassword.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        password.type = "password";
        togglePassword.textContent = "Show";
    }
});

// Password strength

password.addEventListener("input", function () {
    const value = password.value;
    let score = 0;

    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    const widths = ["0%", "25%", "50%", "75%", "100%"];
    const labels = [
        "Use at least 8 characters.",
        "Weak password",
        "Fair password",
        "Good password",
        "Strong password"
    ];

    const colors = [
        "#35d9bd",
        "#ef6b6b",
        "#e9b44c",
        "#58b8df",
        "#35d9bd"
    ];

    strengthBar.style.width = widths[score];
    strengthBar.style.background = colors[score];
    strengthText.textContent = labels[score];
});

// Progress indicator

form.addEventListener("input", function () {
    const fields = form.querySelectorAll(
        "input:not([type='radio']):not([type='checkbox']), select"
    );

    let completed = 0;

    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            completed++;
        }
    });

    const genderSelected = form.querySelector(
        "input[name='gender']:checked"
    );

    if (genderSelected) completed++;

    const termsAccepted = document.getElementById("terms").checked;

    if (termsAccepted) completed++;

    const total = fields.length + 2;
    const percentage = (completed / total) * 100;

    progressFill.style.width = percentage + "%";
});

// Form submission

form.addEventListener("submit", function (event) {
    event.preventDefault();

    successMessage.classList.add("show");

    successMessage.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
});
