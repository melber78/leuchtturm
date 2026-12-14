<?php
/* Hoffest-Planer: Schüler-Code auf diesem Gerät vergessen (Abmelden) */
require __DIR__ . "/lib.php";
unset($_SESSION["hf_code"], $_SESSION["hf_lehrer"]);
$pfad = rtrim(str_replace("\\", "/", dirname($_SERVER["SCRIPT_NAME"] ?? "/hoffest/abmelden.php")), "/") . "/";
setcookie("hf_code", "", ["expires" => time() - 3600, "path" => $pfad]);
setcookie("hf_lk", "", ["expires" => time() - 3600, "path" => $pfad]);
header("Location: ./");
exit;
