<?php
/* Kurzlink zum Hoffest-Planer: …/h  oder mit Code: …/h?ABC123 */
$q = preg_replace('/[^A-Za-z0-9]/', '', (string)($_SERVER["QUERY_STRING"] ?? ""));
header("Location: ../hoffest/" . ($q !== "" ? "?c=" . $q : ""), true, 302);
exit;
