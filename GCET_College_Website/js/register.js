document.addEventListener("DOMContentLoaded", function () {
    const password = document.getElementById("newPassword");
    password.addEventListener("input", function () {
        document.getElementById("strengthText").textContent = "Password strength: " + passwordStrength(password.value);
    });
    document.getElementById("mobile").addEventListener("input", function () {
        document.getElementById("mobileCount").textContent = this.value.length + " / 10 digits";
    });
    document.getElementById("registerBtn").addEventListener("click", function () {
        const name = document.getElementById("fullName").value.trim();
        const roll = document.getElementById("roll").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const mobile = document.getElementById("mobile").value.trim();
        const branch = document.getElementById("branch").value;
        const semester = document.getElementById("semester").value;
        const gender = document.querySelector('input[name="gender"]:checked');
        const pass = password.value;
        const confirm = document.getElementById("confirmPassword").value;
        const message = document.getElementById("registerMessage");
        if (!name || !roll || !email || !mobile || !branch || !semester || !gender || !pass || !confirm) {
            showMessage(message, "Please complete all required fields.", false); return;
        }
        if (!validEmail(email)) { showMessage(message, "Please enter a valid email address.", false); return; }
        if (!validMobile(mobile)) { showMessage(message, "Mobile number must contain exactly 10 digits.", false); return; }
        if (pass.length < 6) { showMessage(message, "Password must contain at least 6 characters.", false); return; }
        if (pass !== confirm) { showMessage(message, "Password and confirm password do not match.", false); return; }
        const students = getStudents();
        if (students.some(s => s.roll.toLowerCase() === roll.toLowerCase() || s.email === email)) {
            showMessage(message, "This roll number or email is already registered.", false); return;
        }
        students.push({ name, roll, email, mobile, branch, semester, gender: gender.value, password: pass });
        saveStudents(students);
        showMessage(message, "Registration successful! You can now login.", true);
        document.getElementById("registerBtn").disabled = true;
        setTimeout(() => window.location.href = "students.html", 1200);
    });
});
