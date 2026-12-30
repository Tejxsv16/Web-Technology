<?php
require_once "db_connect.php";

$errors = [];
$success = false;
$record = [];

function clean_input($data) {
    return htmlspecialchars(trim($data), ENT_QUOTES, "UTF-8");
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name        = trim($_POST["name"] ?? "");
    $roll_number = trim($_POST["roll_number"] ?? "");
    $email       = trim($_POST["email"] ?? "");
    $mobile      = trim($_POST["mobile"] ?? "");
    $course      = trim($_POST["course"] ?? "");
    $gender      = trim($_POST["gender"] ?? "");
    $dob         = trim($_POST["dob"] ?? "");
    $address     = trim($_POST["address"] ?? "");

    if ($name === "" || $roll_number === "" || $email === "" || $mobile === "" || $course === "" || $gender === "") {
        $errors[] = "Please fill all required fields (Name, Roll Number, Email, Mobile, Course, Gender).";
    }

    if ($email !== "" && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Please enter a valid email address.";
    }

    if ($mobile !== "" && !preg_match("/^[0-9]{10}$/", $mobile)) {
        $errors[] = "Mobile number must contain exactly 10 digits.";
    }

    $dob_val = ($dob !== "" && preg_match("/^\d{4}-\d{2}-\d{2}$/", $dob)) ? $dob : null;
    $addr_val = ($address !== "") ? $address : null;

    if (empty($errors)) {
        $sql = "INSERT INTO admissions (student_name, roll_number, email, mobile, course, gender, dob, address)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
        $stmt = $conn->prepare($sql);

        if (!$stmt) {
            $errors[] = "Database query could not be prepared: " . $conn->error;
        } else {
            $stmt->bind_param(
                "ssssssss",
                $name,
                $roll_number,
                $email,
                $mobile,
                $course,
                $gender,
                $dob_val,
                $addr_val
            );

            if ($stmt->execute()) {
                $success = true;
                $record = [
                    "id" => $stmt->insert_id,
                    "student_name" => $name,
                    "roll_number" => $roll_number,
                    "email" => $email,
                    "mobile" => $mobile,
                    "course" => $course,
                    "gender" => $gender,
                    "dob" => $dob_val ?? "-",
                    "address" => $addr_val ?? "-"
                ];
            } else {
                if ($conn->errno === 1062) {
                    $errors[] = "A student with roll number '" . clean_input($roll_number) . "' already exists.";
                } else {
                    $errors[] = "Unable to save admission details: " . clean_input($stmt->error);
                }
            }
            $stmt->close();
        }
    }
} else {
    $errors[] = "Invalid request method. Please submit the admission form.";
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admission Submission Status</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <h1>Admission Submission Status</h1>
        <nav>
            <a href="index.html">Home</a> |
            <a href="admission.php">Admission Form</a> |
            <a href="admin_admissions.php">Admin Admissions</a>
        </nav>
    </header>
    <main>
        <?php if ($success): ?>
            <h2>Admission Successful!</h2>
            <p>Your admission record has been saved to the database.</p>
            <table border="1" cellpadding="8" cellspacing="0">
                <tr><th>ID</th><td><?php echo (int)$record["id"]; ?></td></tr>
                <tr><th>Name</th><td><?php echo clean_input($record["student_name"]); ?></td></tr>
                <tr><th>Roll Number</th><td><?php echo clean_input($record["roll_number"]); ?></td></tr>
                <tr><th>Email</th><td><?php echo clean_input($record["email"]); ?></td></tr>
                <tr><th>Mobile</th><td><?php echo clean_input($record["mobile"]); ?></td></tr>
                <tr><th>Course</th><td><?php echo clean_input($record["course"]); ?></td></tr>
                <tr><th>Gender</th><td><?php echo clean_input($record["gender"]); ?></td></tr>
                <tr><th>Date of Birth</th><td><?php echo clean_input($record["dob"]); ?></td></tr>
                <tr><th>Address</th><td><?php echo clean_input($record["address"]); ?></td></tr>
            </table>
        <?php else: ?>
            <h2>Submission Failed</h2>
            <ul>
                <?php foreach ($errors as $err): ?>
                    <li><?php echo clean_input($err); ?></li>
                <?php endforeach; ?>
            </ul>
            <p><a href="admission.php">Go back to Admission Form</a></p>
        <?php endif; ?>
    </main>
</body>
</html>
<?php
$conn->close();
?>
