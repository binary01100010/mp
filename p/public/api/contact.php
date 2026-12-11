<!-- Angular sendet die Formulardaten an die PHP-Datei, die auf dem Server ausgeführt wird. PHP verarbeitet diese Daten und übergibt die E-Mail an das Mailsystem zum Versand. -->

<!-- < ?php ist das öffnende PHP-Tag, das dem PHP-Interpreter mitteilt, dass ab dieser Stelle PHP-Code beginnt und ausgeführt werden soll. -->
<?php


// Vordefinierte PHP-Funktion zum Setzen eines HTTP-Headers.
// In diesem PHP-Code bezieht sich Content-Type auf die Antwort vom Server an den Client (Angular).
// - Content-Type – gibt an, welches Datenformat verwendet wird.
// - application/json – ist das konkret angegebene Datenformat (JSON).

// in welchem Format der Empfänger die Daten erwarten und interpretieren soll,
header('Content-Type: application/json');

// Dieser PHP-Code überprüft, ob die HTTP-Anfrage vom Client mit der Methode POST gesendet wurde. Falls 
// nicht, wird die weitere Ausführung des PHP-Codes abgebrochen.

// $_SERVER ist eine vordefinierte, superglobale PHP-Variable, die Informationen über den Server, die HTTP-Anfrage und die Ausführungsumgebung enthält.
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    // http_response_code(405); ist eine vordefinierte PHP-Funktion, die den HTTP-Statuscode der Serverantwort auf 405 setzt.
    // Durch http_response_code(405); wird der HTTP-Statuscode 405 automatisch als Teil der Serverantwort an Angular zurückgesendet.
    http_response_code(405);
    // Diese Zeile wandelt ein PHP-Array in JSON um und sendet es als Antwort an den Client (Angular).
    // echo	Gibt die umgewandelten Daten aus.
    // json_encode()	Wandelt PHP-Daten in das JSON-Format um.

    // []	Erstellt ein Array
    // 'success'	Schlüssel (Key)
    // =>	Ordnet dem Schlüssel einen Wert zu
    // false	Wert (Value) vom Datentyp Boolean
    // json_encode() wandelt die PHP-Daten in das JSON-Format um und echo gibt diese JSON-Daten als Antwort an Angular zurück.
    echo json_encode(['success' => false]);

    // exit ist eine vordefinierte PHP-Anweisung, die die weitere Ausführung des gesamten PHP-Skripts sofort beendet.
    exit;

    // Dieser Code überprüft, ob die HTTP-Anfrage vom Client mit der Methode `POST` gesendet wurde, und falls nicht, sendet er eine Fehlerantwort an den Client zurück und beendet die Ausführung des PHP-Skripts.
}

$data = json_decode(
    file_get_contents('php://input'),
    true
);

$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$message = trim($data['message'] ?? '');

if (
    empty($name) ||
    empty($message) ||
    !filter_var($email, FILTER_VALIDATE_EMAIL)
) {
    http_response_code(400);
    echo json_encode(['success' => false]);
    exit;
}

$recipient = 'za.gr@web.de';

$subject = 'Neue Portfolio-Nachricht';

$body =
    "Name: $name\n" .
    "E-Mail: $email\n\n" .
    "Nachricht:\n$message";

$headers = [
    'From' => 'portfolio@deine-domain.de',
    'Reply-To' => $email,
    'Content-Type' => 'text/plain; charset=UTF-8'
];

$success = mail(
    $recipient,
    $subject,
    $body,
    $headers
);

if (!$success) {
    http_response_code(500);
}

echo json_encode([
    'success' => $success
]);