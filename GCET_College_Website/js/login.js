document.addEventListener("DOMContentLoaded", function () {
    const samples = [
        { roll: "CS101", password: "12345", name: "Aarav Sharma", branch: "CSE", semester: "3rd", email: "aarav@example.com", mobile: "9876543210", gender: "Male" },
        { roll: "CS102", password: "23456", name: "Riya Gupta", branch: "CSE", semester: "3rd", email: "riya@example.com", mobile: "9876543211", gender: "Female" },
        { roll: "IT103", password: "34567", name: "Kabir Singh", branch: "IT", semester: "3rd", email: "kabir@example.com", mobile: "9876543212", gender: "Male" }
    ];
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const message = document.getElementById("loginMessage");
    const remember = document.getElementById("rememberMe");
    const savedName = localStorage.getItem("rememberedLogin") || "";
    username.value = savedName;
    remember.checked = !!savedName;

    document.getElementById("showPassword").addEventListener("change", function () {
        password.type = this.checked ? "text" : "password";
    });
    document.getElementById("loginBtn").addEventListener("click", function () {
        const key = username.value.trim().toLowerCase();
        const pass = password.value;
        if (!key || !pass) {
            showMessage(message, "Please enter your email/roll number and password.", false);
            return;
        }
        const registered = getStudents();
        const student = registered.find(s =>
            (s.roll.toLowerCase() === key || s.email.toLowerCase() === key) && s.password === pass
        ) || samples.find(s =>
            (s.roll.toLowerCase() === key || s.email.toLowerCase() === key) && s.password === pass
        );
        if (!student) {
            showMessage(message, "Invalid login details. Please register first or check your password.", false);
            return;
        }
        if (remember.checked) localStorage.setItem("rememberedLogin", username.value.trim());
        else localStorage.removeItem("rememberedLogin");
        const { password, ...safeStudent } = student;
        saveLoggedInStudent(safeStudent);
        window.location.href = "student-portal.html";
    });
});
