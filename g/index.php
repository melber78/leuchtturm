<?php
/* Kurzlink zur Klassen-Galerie: …/g?ABC123 */
$q = preg_replace('/[^A-Za-z0-9]/', '', (string)($_SERVER["QUERY_STRING"] ?? ""));
header("Location: ../informatik/galerie.php" . ($q !== "" ? "?c=" . $q : ""), true, 302);
exit;
