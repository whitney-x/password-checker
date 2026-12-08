const commonPasswords = ["password", "password123", "password1", "12345678", "123456789", "qwerty", "qwerty123", "iloveyou", "admin", "welcome", "letmein", "abc123", "football", "monkey", "dragon"];
const passwordInput = document.getElementById("passwordInput");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

passwordInput.addEventListener("input", function () {
    const password = passwordInput.value;
    const isCommon = commonPasswords.includes(password.toLowerCase());
    let score = 0;
    const tipsList = document.getElementById("tipsList");
    tipsList.innerHTML = "";
    const tips = [];

if (password.length < 8) tips.push("Make it at least 8 characters long");
if (!/[A-Z]/.test(password)) tips.push("Add a capital letter");
if (!/[a-z]/.test(password)) tips.push("Add a lowercase letter");
if (!/[0-9]/.test(password)) tips.push("Add a number");
if (!/[^A-Za-z0-9]/.test(password)) tips.push("Add a symbol like ! or @");
if (isCommon) tips.push("Avoid very common passwords");

if (password !== "") {
    tips.forEach(function (tip) {
        const li = document.createElement("li");
        li.textContent = tip;
        tipsList.appendChild(li);
    });
}

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (password === "") {
        strengthBar.style.width = "0%";
        strengthText.textContent ="";
    } else if (isCommon) {
        strengthBar.style.width = "20%";
        strengthBar.style.background = "#c0504d";
        strengthText.textContent = "Too common, attackers try this first";
    } else if (score <= 2) { 
        strengthBar.style.width = "20%";
        strengthBar.style.background = "#c0504d";
        strengthText.textContent = "Weak";        
    } else if (score <= 4) {
        strengthBar.style.width = "66%";
        strengthBar.style.background = "#e0a458";
        strengthText.textContent = "Okay";
    } else {
        strengthBar.style.width = "100%";
        strengthBar.style.background = "#6aa84f";
        strengthText.textContent = "Strong";
    }
    
});

const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleBtn.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        toggleBtn.textContent = "Show";
    }
});

const generateBtn = document.getElementById("generateBtn");

generateBtn.addEventListener("click", function () {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%&*?";
    let newPassword = "";

    do {
        newPassword = "";
        const randomValues = new Uint32Array(16);
        crypto.getRandomValues(randomValues);
        for (let i = 0; i < 16; i++) {
            newPassword += chars[randomValues[i] % chars.length];
        }
    } while (
        !/[a-z]/.test(newPassword) ||
        !/[A-Z]/.test(newPassword) ||
        !/[0-9]/.test(newPassword) ||
        !/[^A-Za-z0-9]/.test(newPassword)
    );

    passwordInput.value = newPassword;
    passwordInput.type = "text";
    toggleBtn.textContent = "Hide";
    passwordInput.dispatchEvent(new Event("input"));
});