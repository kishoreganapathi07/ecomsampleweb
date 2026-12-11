
// SHOPORA DEMO AUTHENTICATION
// This is a frontend-only learning prototype.

const USERS_KEY = "shopora_demo_users";
const SESSION_KEY = "shopora_demo_session";

function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

function showMessage(element, message, type) {
    element.textContent = message;
    element.className = "message " + type;
}


// SIGNUP

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("signupName").value.trim();
        const email = document.getElementById("signupEmail").value.trim().toLowerCase();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("signupMessage");

        if (name.length < 2) {
            showMessage(message, "Please enter a valid name.", "error");
            return;
        }

        if (password.length < 8) {
            showMessage(message, "Password must have at least 8 characters.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showMessage(message, "Passwords do not match!", "error");
            return;
        }

        const users = getUsers();

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            showMessage(message, "This email is already registered.", "error");
            return;
        }

        users.push({
            name: name,
            email: email,
            password: password,
            address: ""
        });

        localStorage.setItem(USERS_KEY, JSON.stringify(users));

        showMessage(message, "Account created! Redirecting to login...", "success");

        signupForm.reset();

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1200);

    });
}


// LOGIN

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const message = document.getElementById("loginMessage");

        const users = getUsers();

        const user = users.find(
            user => user.email === email && user.password === password
        );

        if (!user) {
            showMessage(message, "Incorrect email or password.", "error");
            return;
        }

        const session = {
            email: user.email,
            name: user.name
        };

        localStorage.setItem(SESSION_KEY, JSON.stringify(session));

        showMessage(message, "Login successful! Welcome to SHOPORA.", "success");

        setTimeout(() => {
            window.location.href = "../index.html";
        }, 1000);

    });
}
