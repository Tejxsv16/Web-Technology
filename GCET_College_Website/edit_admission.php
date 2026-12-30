<?php
require_once "db_connect.php";

function clean_input($data) {
    return htmlspecialchars(trim($data), ENT_QUOTES, "UTF-8");
}

$errors = [];
$updated = false;
$id = isset($_REQUEST["id"]) ? (int)$_REQUEST["id"] : 0;

if ($id <= 0) {
    die("Invalid admission record ID.");
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name        = trim($_POST["student_name"] ?? "");
    $roll_number = trim($_POST["roll_number"] ?? "");
    $email       = trim($_POST["email"] ?? "");
    $mobile      = trim($_POST["mobile"] ?? "");
    $course      = trim($_POST["course"] ?? "");
    $gender      = trim($_POST["gender"] ?? "");

    if ($name === "" || $roll_number === "" || $email === "" || $mobile === "" || $course === "" || $gender === "") {
        $errors[] = "All fields are required.";
    }
    if ($email !== "" && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Invalid email address.";
    }
    if ($mobile !== "" && !preg_match("/^[0-9]{10}$/", $mobile)) {
        $errors[] = "Mobile number must contain 10 digits.";
    }

    if (empty($errors)) {
        $stmt = $conn->prepare(
            "UPDATE admissions SET student_name = ?, roll_number = ?, email = ?, mobile = ?, course = ?, gender = ? WHERE id = ?"
        );
        if (!$stmt) {
            $errors[] = "Failed to prepare update statement.";
        } else {
            $stmt->bind_param("ssssssi", $name, $roll_number, $email, $mobile, $course, $gender, $id);
            if ($stmt->execute()) {
                header("Location: admin_admissions.php?updated=1");
                exit;
            } else {
                if ($conn->errno === 1062) {
                    $errors[] = "Roll number already exists for another record.";
                } else {
                    $errors[] = "Update failed: " . clean_input($stmt->error);
                }
            }
            $stmt->close();
        }
    }
}

$stmt = $conn->prepare("SELECT id, student_name, roll_number, email, mobile, course, gender FROM admissions WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();
$row = $result->fetch_assoc();
$stmt->close();

if (!$row) {
    die("Record not found.");
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Admission Record</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <h1>Edit Admission Record #<?php echo (int)$row["id"]; ?></h1>
        <nav>
            <a href="admin_admissions.php">Back to Admin Admissions</a> |
            <a href="index.html">Home</a>
        </nav>
    </header>
    <main>
        <?php if (!empty($errors)): ?>
            <div class="message error">
                <ul>
                    <?php foreach ($errors as $err): ?>
                        <li><?php echo clean_input($err); ?></li>
                    <?php endforeach; ?>
                </ul>
            </div>
        <?php endif; ?>

        <form method="POST" action="edit_admission.php?id=<?php echo (int)$row["id"]; ?>">
            <input type="hidden" name="id" value="<?php echo (int)$row["id"]; ?>">

            <label for="student_name">Student Name:</label>
            <input type="text" id="student_name" name="student_name" value="<?php echo clean_input($row["student_name"]); ?>" required>

            <label for="roll_number">Roll Number:</label>
            <input type="text" id="roll_number" name="roll_number" value="<?php echo clean_input($row["roll_number"]); ?>" required>

            <label for="email">Email:</label>
            <input type="email" id="email" name="email" value="<?php echo clean_input($row["email"]); ?>" required>

            <label for="mobile">Mobile (10 digits):</label>
            <input type="text" id="mobile" name="mobile" maxlength="10" value="<?php echo clean_input($row["mobile"]); ?>" required>

            <label for="course">Course:</label>
            <select id="course" name="course" required>
                <?php
                $courses = ["Computer Science", "Information Technology", "Electronics", "Mechanical Engineering", "Civil Engineering"];
                foreach ($courses as $c) {
                    $sel = ($row["course"] === $c) ? "selected" : "";
                    echo "<option value=\"" . clean_input($c) . "\" $sel>" . clean_input($c) . "</option>";
                }
                ?>
            </select>

            <label for="gender">Gender:</label>
            <select id="gender" name="gender" required>
                <?php
                foreach (["Male", "Female", "Other"] as $g) {
                    $sel = ($row["gender"] === $g) ? "selected" : "";
                    echo "<option value=\"" . clean_input($g) . "\" $sel>" . clean_input($g) . "</option>";
                }
                ?>
            </select>

            <br><br>
            <button type="submit">Update Record</button>
            <a href="admin_admissions.php">Cancel</a>
        </form>
    </main>
</body>
</html>
<?php
$conn->close();
?>
