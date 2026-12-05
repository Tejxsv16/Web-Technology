
// Display the current logged-in student and provide logout + marks calculator.
document.addEventListener("DOMContentLoaded", function () {
    const savedStudent = sessionStorage.getItem("loggedInStudent");
    if (!savedStudent) {
        window.location.href = "students.html";
        return;
    }
    const student = JSON.parse(savedStudent);
    setText("studentName", student.name);
    setText("studentRoll", student.roll);
    setText("studentBranch", student.branch);
    setText("studentSemester", student.semester);
    if (student.email) setText("studentEmail", student.email);
    if (student.mobile) setText("studentMobile", student.mobile);
    const welcome = document.getElementById("welcomeMessage");
    if (welcome) welcome.textContent = "Welcome, " + student.name + "!";

    const logoutButton = document.getElementById("logoutBtn");
    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            const confirmLogout = window.confirm("Are you sure you want to logout?");
            if (confirmLogout) {
                sessionStorage.removeItem("loggedInStudent");
                window.location.href = "students.html";
            }
        });
    }

    const calculateButton = document.getElementById("calculateBtn");
    if (calculateButton) {
        calculateButton.addEventListener("click", function () {
            const marks = [1, 2, 3, 4, 5].map(function (number) {
                return document.getElementById("mark" + number).value;
            });
            const result = document.getElementById("resultMessage");
            if (marks.some(function (mark) { return mark === ""; })) {
                showResult(result, "Please enter marks for all five subjects.", false); return;
            }
            const values = marks.map(Number);
            if (values.some(function (mark) { return !Number.isFinite(mark) || mark < 0 || mark > 100; })) {
                showResult(result, "Each mark must be between 0 and 100.", false); return;
            }
            const total = values.reduce(function (sum, mark) { return sum + mark; }, 0);
            const percentage = total / 5;
            let grade;
            if (percentage >= 90) grade = "A";
            else if (percentage >= 80) grade = "B";
            else if (percentage >= 70) grade = "C";
            else if (percentage >= 60) grade = "D";
            else if (percentage >= 40) grade = "E";
            else grade = "F";
            showResult(result, "Total: " + total + " / 500 | Percentage: " + percentage.toFixed(2) + "% | Grade: " + grade, true);
        });
    }
    function setText(id, value) {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    }
    function showResult(element, text, success) {
        element.textContent = text;
        element.className = success ? "message success" : "message error";
    }
});
