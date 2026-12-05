
// Demo login: these sample credentials are for classroom practice only.
document.addEventListener("DOMContentLoaded", function () {
    const students = [
        { roll: "CS101", password: "12345", name: "Aarav Sharma", branch: "CSE", semester: "3rd" },
        { roll: "CS102", password: "23456", name: "Riya Gupta", branch: "CSE", semester: "3rd" },
        { roll: "IT103", password: "34567", name: "Kabir Singh", branch: "IT", semester: "3rd" }
    ];
    const loginButton = document.getElementById("loginBtn");
    loginButton.addEventListener("click", function () {
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;
        const message = document.getElementById("loginMessage");
        if (username === "" || password === "") {
            message.textContent = "Please enter both roll number and password.";
            message.className = "message error";
            return;
        }
        const student = students.find(function (item) {
            return item.roll === username && item.password === password;
        });
        if (student) {
            sessionStorage.setItem("loggedInStudent", JSON.stringify({
                roll: student.roll, name: student.name, branch: student.branch, semester: student.semester
            }));
            window.location.href = "student-portal.html";
        } else {
            message.textContent = "Invalid roll number or password. Please try again.";
            message.className = "message error";
        }
    });
});
