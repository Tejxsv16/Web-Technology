<?php
require_once "db_connect.php";

function clean_input($data) {
    return htmlspecialchars(trim((string)$data), ENT_QUOTES, "UTF-8");
}

$status_msg = "";
if (isset($_GET["updated"]) && $_GET["updated"] === "1") {
    $status_msg = "Admission record updated successfully.";
} elseif (isset($_GET["deleted"]) && $_GET["deleted"] === "1") {
    $status_msg = "Admission record deleted successfully.";
}

$sql = "SELECT id, student_name, roll_number, email, mobile, course, gender, created_at FROM admissions ORDER BY id DESC";
$result = $conn->query($sql);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin - Admission Management</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <h1>Admin Admission Management</h1>
        <nav>
            <a href="index.html">Home</a> |
            <a href="admission.php">New Admission Form</a> |
            <a href="admin_admissions.php">Refresh List</a>
        </nav>
    </header>
    <main>
        <?php if ($status_msg !== ""): ?>
            <p class="message success"><strong><?php echo clean_input($status_msg); ?></strong></p>
        <?php endif; ?>

        <h2>Submitted Admission Records</h2>

        <?php if ($result && $result->num_rows > 0): ?>
            <table border="1" cellpadding="8" cellspacing="0" width="100%">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Student Name</th>
                        <th>Roll Number</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Course</th>
                        <th>Gender</th>
                        <th>Submitted</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <?php while ($row = $result->fetch_assoc()): ?>
                        <tr>
                            <td><?php echo (int)$row["id"]; ?></td>
                            <td><?php echo clean_input($row["student_name"]); ?></td>
                            <td><?php echo clean_input($row["roll_number"]); ?></td>
                            <td><?php echo clean_input($row["email"]); ?></td>
                            <td><?php echo clean_input($row["mobile"]); ?></td>
                            <td><?php echo clean_input($row["course"]); ?></td>
                            <td><?php echo clean_input($row["gender"]); ?></td>
                            <td><?php echo clean_input($row["created_at"]); ?></td>
                            <td>
                                <a href="edit_admission.php?id=<?php echo (int)$row["id"]; ?>">Edit</a>
                                |
                                <form method="POST" action="delete_admission.php" style="display:inline;" onsubmit="return confirm('Are you sure you want to delete this admission record?');">
                                    <input type="hidden" name="id" value="<?php echo (int)$row["id"]; ?>">
                                    <button type="submit">Delete</button>
                                </form>
                            </td>
                        </tr>
                    <?php endwhile; ?>
                </tbody>
            </table>
        <?php else: ?>
            <p>No admission records found. <a href="admission.php">Submit the first admission</a>.</p>
        <?php endif; ?>
    </main>
</body>
</html>
<?php
if ($result) {
    $result->free();
}
$conn->close();
?>
