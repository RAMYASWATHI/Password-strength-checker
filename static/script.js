const passwordInput = document.getElementById("password");
const strengthBar = document.getElementById("strength");
const result = document.getElementById("result");
const toggleButton = document.getElementById("togglePassword");

passwordInput.addEventListener("input", function () {
    const password = passwordInput.value;

    let score = 0;

    const hasLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    updateRequirement("length", hasLength);
    updateRequirement("uppercase", hasUppercase);
    updateRequirement("lowercase", hasLowercase);
    updateRequirement("number", hasNumber);
    updateRequirement("special", hasSpecial);

    if (hasLength) score++;
    if (hasUppercase) score++;
    if (hasLowercase) score++;
    if (hasNumber) score++;
    if (hasSpecial) score++;

    if (password.length === 0) {
        strengthBar.style.width = "0%";
        result.innerText = "Password strength will appear here";
    }
    else if (score <= 2) {
        strengthBar.style.width = "33%";
        strengthBar.style.background = "red";
        result.innerText = "Weak Password ❌";
    }
    else if (score <= 4) {
        strengthBar.style.width = "66%";
        strengthBar.style.background = "orange";
        result.innerText = "Medium Password ⚠️";
    }
    else {
        strengthBar.style.width = "100%";
        strengthBar.style.background = "green";
        result.innerText = "Strong Password ✅";
    }
});

function updateRequirement(id, isValid) {
    const element = document.getElementById(id);

    if (isValid) {
        element.classList.add("valid");
        element.classList.remove("invalid");
        element.innerHTML = "✅ " + element.innerText.substring(2);
    } else {
        element.classList.add("invalid");
        element.classList.remove("valid");
        element.innerHTML = "❌ " + element.innerText.substring(2);
    }
}

toggleButton.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleButton.innerText = "Hide";
    } else {
        passwordInput.type = "password";
        toggleButton.innerText = "Show";
    }
});