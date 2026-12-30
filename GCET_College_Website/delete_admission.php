<?php
require_once "db_connect.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $id = isset($_POST["id"]) ? (int)$_POST["id"] : 0;
    if ($id <= 0) {
        die("Invalid admission record ID.");
    }

    $stmt = $conn->prepare("DELETE FROM admissions WHERE id = ?");
    if (!$stmt) {
        die("Failed to prepare delete statement.");
    }
    $stmt->bind_param("i", $id);
    if ($stmt->execute()) {
        $stmt->close();
        $conn->close();
        header("Location: admin_admissions.php?deleted=1");
        exit;
    } else {
        $err = $stmt->error;
        $stmt->close();
        $conn->close();
        die("Delete failed: " . htmlspecialchars($err, ENT_QUOTES, "UTF-8"));
    }
} else {
    header("Location: admin_admissions.php");
    exit;
}
?>
