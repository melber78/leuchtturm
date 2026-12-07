<?php
/* Kurzlink zu einer veröffentlichten Schülerseite: …/s?galerie-seite */
$q = preg_replace('/[^a-f0-9\-]/', '', (string)($_SERVER["QUERY_STRING"] ?? ""));
header("Location: ../informatik/seite.php" . ($q !== "" ? "?s=" . $q : ""), true, 302);
exit;
