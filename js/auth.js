/* global studyToGoSupabase */

const authForm = document.getElementById("auth-form");
const authMessage = document.getElementById("auth-message");
const authSubmit = document.getElementById("auth-submit");
const toggleAuth = document.getElementById("toggle-auth");

const passwordInput = document.getElementById("password");
const showPassword = document.getElementById("show-password");

let isSignUp = false;

// Show or hide password
showPassword.addEventListener("change", () => {
    passwordInput.type = showPassword.checked ? "text" : "password";
});

// Toggle between login and signup
toggleAuth.addEventListener("click", () => {
    isSignUp = !isSignUp;

    authSubmit.textContent = isSignUp ? "Create Account" : "Log In";

    toggleAuth.textContent = isSignUp
        ? "Already have an account? Log in"
        : "Need an account? Sign up";

    authMessage.textContent = "";
});

// Handle login and signup
authForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;

    authSubmit.disabled = true;
    authMessage.textContent = "Please wait...";

    try {
        let result;

        if (isSignUp) {
            result = await studyToGoSupabase.auth.signUp({
                email,
                password
            });
        } else {
            result = await studyToGoSupabase.auth.signInWithPassword({
                email,
                password
            });
        }

        if (result.error) {
            throw result.error;
        }

        if (isSignUp && !result.data.session) {
            authMessage.textContent =
                "Account created! Check your email to confirm your account.";
            return;
        }

        authMessage.textContent = "Success! Redirecting...";
        window.location.href = "../index.html";

    } catch (error) {
        authMessage.textContent = error.message;

    } finally {
        authSubmit.disabled = false;
    }
});
