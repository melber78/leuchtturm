<?php
/* Kurzlink zur Code-Werkstatt: …/w  oder mit Code: …/w?ABC123 */
$q = preg_replace('/[^A-Za-z0-9]/', '', (string)($_SERVER["QUERY_STRING"] ?? ""));
header("Location: ../informatik/werkstatt.php" . ($q !== "" ? "?c=" . $q : ""), true, 302);
exit;
