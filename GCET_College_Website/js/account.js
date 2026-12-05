document.addEventListener("DOMContentLoaded", function () {
    const pageMessage = document.getElementById("accountMessage");
    const resetButton = document.getElementById("resetPasswordBtn");
    const changeButton = document.getElementById("changePasswordBtn");
    const saveProfileButton = document.getElementById("saveProfileBtn");
    const newPassword = document.getElementById("newPassword");
    if (newPassword) newPassword.addEventListener("input", function () {
        document.getElementById("strengthText").textContent = "Password strength: " + passwordStrength(this.value);
    });

    if (resetButton) resetButton.addEventListener("click", function () {
        const email = document.getElementById("email").value.trim().toLowerCase();
        const pass = newPassword.value;
        const confirm = document.getElementById("confirmPassword").value;
        const students = getStudents();
        const student = students.find(s => s.email === email);
        if (!email || !pass || !confirm) return showMessage(pageMessage, "Please complete all fields.", false);
        if (!student) return showMessage(pageMessage, "No registered account found with this email.", false);
        if (pass.length < 6) return showMessage(pageMessage, "New password must contain at least 6 characters.", false);
        if (pass !== confirm) return showMessage(pageMessage, "Passwords do not match.", false);
        student.password = pass; saveStudents(students);
        showMessage(pageMessage, "Password updated successfully. You can now login.", true);
    });

    if (changeButton) {
        const loggedIn = requireLogin();
        if (!loggedIn) return;
        changeButton.addEventListener("click", function () {
            const current = document.getElementById("currentPassword").value;
            const pass = newPassword.value;
            const confirm = document.getElementById("confirmPassword").value;
            const students = getStudents();
            const student = students.find(s => s.roll === loggedIn.roll);
            if (!student) return showMessage(pageMessage, "Password changes are available for registered accounts. Sample demo accounts cannot be changed.", false);
            if (student.password !== current) return showMessage(pageMessage, "Current password is incorrect.", false);
            if (pass.length < 6) return showMessage(pageMessage, "New password must contain at least 6 characters.", false);
            if (pass !== confirm) return showMessage(pageMessage, "New password and confirmation do not match.", false);
            student.password = pass; saveStudents(students);
            showMessage(pageMessage, "Password changed successfully.", true);
            document.getElementById("currentPassword").value = ""; newPassword.value = ""; document.getElementById("confirmPassword").value = "";
        });
    }

    if (saveProfileButton) {
        const loggedIn = requireLogin();
        if (!loggedIn) return;
        const students = getStudents();
        const student = students.find(s => s.roll === loggedIn.roll);
        if (!student) return showMessage(pageMessage, "Profile editing is available for registered accounts. Sample demo accounts are read-only.", false);
        document.getElementById("profileName").value = student.name;
        document.getElementById("profileEmail").value = student.email;
        document.getElementById("profileMobile").value = student.mobile;
        document.getElementById("profileRoll").textContent = student.roll;
        document.getElementById("profileBranch").textContent = student.branch;
        document.getElementById("profileSemester").textContent = student.semester;
        saveProfileButton.addEventListener("click", function () {
            const name = document.getElementById("profileName").value.trim();
            const email = document.getElementById("profileEmail").value.trim().toLowerCase();
            const mobile = document.getElementById("profileMobile").value.trim();
            if (!name || !email || !mobile) return showMessage(pageMessage, "Please complete all fields.", false);
            if (!validEmail(email)) return showMessage(pageMessage, "Enter a valid email address.", false);
            if (!validMobile(mobile)) return showMessage(pageMessage, "Mobile number must contain 10 digits.", false);
            if (students.some(s => s.roll !== student.roll && s.email === email)) return showMessage(pageMessage, "This email is already used by another student.", false);
            student.name = name; student.email = email; student.mobile = mobile;
            saveStudents(students);
            const updatedSession = Object.assign({}, loggedIn, { name, email, mobile });
            saveLoggedInStudent(updatedSession);
            showMessage(pageMessage, "Profile updated successfully.", true);
        });
    }
});
