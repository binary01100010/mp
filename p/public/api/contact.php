<!-- Angular sendet die Formulardaten an die PHP-Datei, die auf dem Server ausgeführt wird. PHP verarbeitet diese Daten und übergibt die E-Mail an das Mailsystem zum Versand. -->

<!-- < ?php ist das öffnende PHP-Tag, das dem PHP-Interpreter mitteilt, dass ab dieser Stelle PHP-Code beginnt und ausgeführt werden soll. -->
<?php


// Vordefinierte PHP-Funktion zum Setzen eines HTTP-Headers.
// In diesem PHP-Code bezieht sich Content-Type auf die Antwort vom Server an den Client (Angular).
// - Content-Type – gibt an, welches Datenformat verwendet wird.
// - application/json – ist das konkret angegebene Datenformat (JSON).

// Die Position im Quellcode bestimmt also nicht allein die Ausführungsreihenfolge, da Bedingungen einzelne Codebereiche überspringen können

// Du musst zwischen dem Key 'success' und der Variable $success unterscheiden.

// in welchem Format der Empfänger die Daten erwarten und interpretieren soll,
header('Content-Type: application/json');

// Dieser PHP-Code überprüft, ob die HTTP-Anfrage vom Client mit der Methode POST gesendet wurde. Falls 
// nicht, wird die weitere Ausführung des PHP-Codes abgebrochen.

// $_SERVER ist eine vordefinierte, superglobale PHP-Variable, die Informationen über den Server, die HTTP-Anfrage und die Ausführungsumgebung enthält.
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    // http_response_code(405); ist eine vordefinierte PHP-Funktion, die den HTTP-Statuscode der Serverantwort auf 405 setzt.
    // Durch http_response_code(405); wird der HTTP-Statuscode 405 automatisch als Teil der Serverantwort an Angular zurückgesendet.

    // http_response_code(405) setzt den HTTP-Statuscode der Antwort, der automatisch an Angular übertragen wird, ohne dass dafür echo benötigt wird.
    // Sobald Angular den HTTP-Fehlercode 405 empfängt, wird automatisch der error-Callback innerhalb von .subscribe() ausgeführt.
    http_response_code(405);
    // Diese Zeile wandelt ein PHP-Array in JSON um und sendet es als Antwort an den Client (Angular).
    // echo	Gibt die umgewandelten Daten aus.
    // json_encode()	Wandelt PHP-Daten in das JSON-Format um.

    // []	Erstellt ein Array
    // 'success'	Schlüssel (Key)
    // =>	Ordnet dem Schlüssel einen Wert zu
    // false	Wert (Value) vom Datentyp Boolean
    // json_encode() wandelt die PHP-Daten in das JSON-Format um und echo gibt diese JSON-Daten als Antwort an Angular zurück.

    // echo gibt diesen als HTTP-Response an Angular zurück.
    echo json_encode(['success' => false]);

    // exit ist eine vordefinierte PHP-Anweisung, die die weitere Ausführung des gesamten PHP-Skripts sofort beendet.
    exit;

    // Dieser Code überprüft, ob die HTTP-Anfrage vom Client mit der Methode `POST` gesendet wurde, und falls nicht, sendet er eine Fehlerantwort an den Client zurück und beendet die Ausführung des PHP-Skripts.
}

// file_get_contents() ist eine vordefinierte PHP-Funktion, die den Inhalt einer Datei oder 
// eines Datenstroms (Stream) liest und als String zurückgibt.
// Die empfangenen JSON-Daten werden durch json_decode() in PHP-Daten umgewandelt.
$data = json_decode(
    // Ein Datenstrom (Stream) ist eine Folge von Daten, die von einer Quelle zu einem Empfänger übertragen und ausgelesen werden kann.

    // php://input ist ein vordefinierter Datenstrom von PHP, der automatisch von PHP zur Verfügung gestellt wird.
    file_get_contents('php://input'),

    // Der zweite Parameter von `json_decode()` bestimmt, ob JSON-Objekte in assoziative PHP-Arrays (`true`) oder in PHP-Objekte (`false` oder nicht angegeben) umgewandelt werden.
    // **Hinweis:** `undefined` gibt es in PHP nicht; der Parameter kann einfach weggelassen werden.

    // Mit dem zweiten Parameter von `json_decode()` entscheiden wir, ob JSON-Objekte in assoziative PHP-Arrays (`true`) oder in PHP-Objekte (`false` oder nicht angegeben) umgewandelt und anschließend in der Variable `$data` gespeichert werden.
    true
);


// Die Werte werden aus dem PHP-Array `$data` ausgelesen, mit `trim()` bereinigt und in den jeweiligen Variablen gespeichert, wobei `?? ''` einen leeren String zurückgibt, wenn 
// der jeweilige Key nicht vorhanden ist oder den Wert `null` enthält.

// trim() entfernt nur Leerzeichen am Anfang und Ende eines Strings, nicht zwischen den Wörtern.
$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$message = trim($data['message'] ?? '');

// Wenn ein true stattfindet, dann wird ein Fehlercode ausgeführt.
if (
    empty($name) ||
    empty($message) ||
    // die Validierung wird durch die PHP-Funktion filter_var() durchgeführt.
    !filter_var($email, FILTER_VALIDATE_EMAIL)
) {
    http_response_code(400);
    // json_encode() wandelt PHP-Daten in einen JSON-String um.

    // echo gibt diesen als HTTP-Response an Angular zurück.
    echo json_encode(['success' => false]);
    exit;
}

// Variable
$recipient = 'za.gr@web.de';

// Variable für Betreff Email-Nachricht
$subject = 'Neue Portfolio-Nachricht';

// Variable
// \n danach ist Zeilenumbruch

// Die Zeilenumbrüche \n und \n\n dienen 
// der übersichtlichen Formatierung der E-Mail-Nachricht, die 
// an den Betreiber des Portfolios gesendet wird.

// In Variable können mehrere Strings hinzugefügt werden, auch in JS, ..
$body =
    "Name: $name\n" .
    "E-Mail: $email\n\n" .
    "Nachricht:\n$message";


    // Reply-To legt fest, an welche E-Mail-Adresse die Antwort gesendet wird, wenn 
    // der Portfolio-Betreiber im E-Mail-Programm auf „Antworten“ klickt.

    // Die Variable `$headers` liefert dem E-Mail-Anbieter (z. B. web.de) zusätzliche 
    // Informationen zur E-Mail, wobei `From` die Absenderadresse und `Reply-To` die E-Mail-Adresse des Besuchers festlegt, damit der Portfolio-Betreiber beim Klick auf „Antworten“ direkt dem Besucher antworten kann.

    // $headers ist ein assoziatives PHP-Array, das Zusatzinformationen zur E-Mail enthält, die web.de zur Darstellung der Nachricht und zur Bestimmung der Antwortadresse verwendet.er
$headers = [
    // From ist key
    // => Ordnet dem Schlüssel einen Wert zu
    // portfolio@deine-domain.de ist ein 
    // Platzhalter, den du durch deine tatsächliche 
    // Absender-E-Mail-Adresse ersetzen musst.
    // From meine email-adresse
    'From' => $recipient,
    // Reply-To	E-Mail-Adresse des Besuchers
    'Reply-To' => $email,
    // Den Value 'text/plain; charset=UTF-8' benötigt 
    // man, damit das E-Mail-Programm weiß, wie es die 
    // empfangene Nachricht interpretieren und darstellen soll.
    'Content-Type' => 'text/plain; charset=UTF-8'
];

// mail() ist eine vordefinierte PHP-Funktion zum Versenden von E-Mails.
$success = mail(
    $recipient,
    $subject,
    $body,
    $headers
);

// Wenn die E-Mail nicht zum Versand angenommen wurde, wird der HTTP-Fehlercode 
// 500 (Internal Server Error) gesetzt.
// Die PHP-Funktion mail() gibt einen booleschen Rückgabewert (true oder false) zurück, 
// wobei bei false der HTTP-Fehlercode 500 gesetzt wird.
if (!$success) {
    http_response_code(500);
}

// json_encode() wandelt das assoziative PHP-Array in einen JSON-String um, und echo gibt ihn 
// als HTTP-Antwort an Angular zurück.
echo json_encode([
    'success' => $success
]);

// Die von Angular über eine HTTP-POST-Anfrage gesendeten Daten werden von PHP automatisch über 
// den Datenstrom `php://input` bereitgestellt, mit `file_get_contents()` ausgelesen und anschließend 
// mit `json_decode()` zur weiteren Verarbeitung in ein PHP-Array umgewandelt.

// 1. der HTTP-Header Content-Type gibt an, in welchem Format die übertragenen Daten vorliegen.
// 2. Es wird überprüft, ob die empfangene HTTP-Anfrage die Methode POST verwendet; falls nicht, wird 
// der HTTP-Fehlercode 405 zusammen mit response.success: false an Angular zurückgesendet und die weitere PHP-Ausführung mit exit beendet.
// 3.