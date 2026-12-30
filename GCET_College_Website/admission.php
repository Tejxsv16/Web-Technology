
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Student Admission Form</title>

    <link rel="stylesheet" href="style.css">
</head>

<body>

    <header>
        <h1><center>Student Admission Form</center></h1>
        <nav><center><a href="index.html">Home</a> | <a href="admin_admissions.php">Admin Admissions</a></center></nav>
    </header>

    <main>

        <h2>Admission Registration</h2>

        <form id="admissionForm"
              action="process_admission.php"
              method="POST">

            <label for="name">Full Name:</label>
            <input type="text" id="name" name="name">

            <label for="roll_number">Roll Number:</label>
            <input type="text" id="roll_number" name="roll_number" placeholder="e.g. CS202601" required>

            <label for="email">Email Address:</label>
            <input type="email" id="email" name="email">

            <label for="dob">Date of Birth:</label>
            <input type="date" id="dob" name="dob">

            <label for="mobile">Mobile Number:</label>
            <input type="text" id="mobile" name="mobile"
                   maxlength="10">

            <label>Gender:</label>

            <input type="radio" id="male"
                   name="gender" value="Male">
            <label for="male">Male</label>

            <input type="radio" id="female"
                   name="gender" value="Female">
            <label for="female">Female</label>

            <input type="radio" id="other"
                   name="gender" value="Other">
            <label for="other">Other</label>

            <br><br>

            <label for="course">Select Course:</label>

            <select id="course" name="course">
                <option value="">-- Select Course --</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Electronics">Electronics</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
                <option value="Civil Engineering">Civil Engineering</option>
            </select>

            <label for="address">Address:</label>
            <textarea id="address"
                      name="address"
                      rows="4"></textarea>

            <div id="admissionMessage" class="message"></div>

            <button type="submit">Submit Admission Form</button>

            <button type="reset">Reset</button>

        </form>

    </main>

    <script src="js/validation.js?v=2"></script>
dation.js
</body>
</html>
