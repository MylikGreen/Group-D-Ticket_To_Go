/* global studyToGoSupabase */

document.addEventListener("DOMContentLoaded", async () => {
    const loginLink = document.getElementById("login-link");
    const logoutButton = document.getElementById("logout-button");

    if (!loginLink || !logoutButton) return;

    const { data, error } = await studyToGoSupabase.auth.getUser();

    if (error) {
        console.error("Could not check login status:", error.message);
        return;
    }

    if (data.user) {
        loginLink.style.display = "none";
        logoutButton.style.display = "inline-block";
    } else {
        loginLink.style.display = "inline-block";
        logoutButton.style.display = "none";
    }

    logoutButton.addEventListener("click", async () => {
        logoutButton.disabled = true;

        const { error } = await studyToGoSupabase.auth.signOut();

        if (error) {
            console.error("Logout failed:", error.message);
            logoutButton.disabled = false;
            return;
        }

        window.location.href = "index.html";
    });
});
