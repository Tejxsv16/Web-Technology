
// Validate admission details before showing a success message.
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("admissionForm");
    const message = document.getElementById("admissionMessage");
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const dob = document.getElementById("dob").value;
        const mobile = document.getElementById("mobile").value.trim();
        const gender = document.querySelector('input[name="gender"]:checked');
        const course = document.getElementById("course").value;
        const address = document.getElementById("address").value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!name || !email || !dob || !mobile || !gender || !course || !address) {
            showMessage("Please complete all required fields.", false); return;
        }
        if (!emailPattern.test(email)) {
            showMessage("Please enter a valid email address.", false); return;
        }
        if (!/^\d{10}$/.test(mobile)) {
            showMessage("Mobile number must contain exactly 10 digits.", false); return;
        }
        showMessage("Your admission form has been checked successfully. (Demo only: no data was sent.)", true);
    });
    function showMessage(text, success) {
        message.textContent = text;
        message.className = success ? "message success" : "message error";
    }
    form.addEventListener("reset", function () {
        message.textContent = "";
        message.className = "message";
    });
});
