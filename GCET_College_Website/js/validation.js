
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("admissionForm");
    const message = document.getElementById("admissionMessage");
    if (!form) return;

    form.addEventListener("submit", function (event) {
        const ids = ["name", "roll_number", "email", "dob", "mobile", "course", "address"];
        const empty = ids.some(id => !document.getElementById(id).value.trim());
        const gender = document.querySelector('input[name="gender"]:checked');
        const mobile = document.getElementById("mobile").value.trim();

        let error = "";
        if (empty || !gender) error = "Please complete all fields.";
        else if (!/^\d{10}$/.test(mobile)) error = "Mobile number must contain exactly 10 digits.";

        if (error) {
            event.preventDefault();
            message.textContent = error;
            message.className = "message error";
        }
    });
});