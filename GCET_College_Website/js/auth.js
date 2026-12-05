// Shared helpers for the classroom student account system.
function getStudents() {
    return JSON.parse(localStorage.getItem("registeredStudents") || "[]");
}
function saveStudents(students) {
    localStorage.setItem("registeredStudents", JSON.stringify(students));
}
function getLoggedInStudent() {
    return JSON.parse(sessionStorage.getItem("loggedInStudent") || "null");
}
function saveLoggedInStudent(student) {
    sessionStorage.setItem("loggedInStudent", JSON.stringify(student));
}
function showMessage(element, message, success) {
    element.textContent = message;
    element.className = success ? "message success" : "message error";
}
function validEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function validMobile(mobile) {
    return /^\d{10}$/.test(mobile);
}
function passwordStrength(password) {
    if (password.length < 6) return "Weak";
    let score = 0;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score >= 3 ? "Strong" : "Medium";
}
function requireLogin() {
    const student = getLoggedInStudent();
    if (!student) {
        window.location.href = "students.html";
        return null;
    }
    return student;
}
