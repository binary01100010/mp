import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { PrivacyDialogService } from '../../services/dialogs/privacy-dialog';

@Component({
  selector: 'app-form-mail',
  imports: [ReactiveFormsModule, TranslatePipe],
  templateUrl: './form-mail.html',
  styleUrl: './form-mail.scss',
})
export class FormMail {
  // HttpClient ist ein Angular-Service, der es ermöglicht, HTTP-Anfragen an einen Server oder eine API zu senden und Antworten zu empfangen.
  // HttpClient kann auch Dateien innerhalb deines Angular-Projekts abrufen, sofern diese über den Webserver erreichbar sind.
  private http = inject(HttpClient);

  privacyDialogService = inject(PrivacyDialogService);

  savedForm: {} = {};

  btnAgreement = signal(true);

  form = new FormGroup({
    name: new FormControl<string>('', [Validators.required, Validators.minLength(2)]),

    email: new FormControl<string>('', [Validators.required, Validators.email]),

    message: new FormControl<string>('', [Validators.required, Validators.minLength(2)]),

    agreement: new FormControl<boolean>(false, [Validators.requiredTrue]),
  });

  // Innerhalb der Funktion updateForm() werden die Formulardaten an die PHP-Datei auf dem
  // Server gesendet und anschließend wird die Antwort des Servers verarbeitet.
  updateForm() {
    // Wenn alle FormControl im FormGroup true sind, dann valid.
    if (this.form.valid) {
      this.savedForm = this.form.getRawValue();
      console.log(this.savedForm);

      // post() ist dafür gedacht, eine HTTP-Anfrage an einen Server zu senden, um ihm Daten zur Verarbeitung oder Speicherung zu übermitteln.
      // Es wird ein Objekt vom Server erwartet, das eine Eigenschaft namens success mit dem Datentyp boolean enthält.
      // success ist ein key
      // success ist also keine Fehlermeldung, sondern ein Key, dessen boolescher Wert angibt, ob der Vorgang erfolgreich war.
      // success wird in php definiert und in ts typisiert
      // Der Key muss in PHP und TypeScript denselben Namen haben (inklusive Groß- und Kleinschreibung), damit Angular auf den erwarteten Wert zugreifen kann.
      this.http.post<{ success: boolean }>('/api/contact.php', this.savedForm).subscribe({
        // '/api/contact.php' – die Zieladresse, an die die HTTP-Anfrage gesendet wird.
        // this.savedForm – die Daten, die im Anfragekörper (Request Body) an den Server übermittelt werden.
        // this.savedForm enthält die Daten, die im Request Body (Anfragekörper) der HTTP-POST-Anfrage an den Server gesendet werden.

        // du kannst bei einer HTTP-Anfrage subscribe() durch async/await ersetzen, allerdings musst du dafür das Observable mit
        // firstValueFrom() in ein Promise umwandeln.

        // subscribe() ist ähnlich wie async/await, da beide zur asynchronen Verarbeitung von Daten verwendet werden.

        // subscribe() wartet auf die Antwort des Servers und führt die entsprechende Callback-Funktion aus, sobald die Antwort empfangen wird.
        // 1. Damit die HTTP-POST-Anfrage tatsächlich an den PHP-Server gesendet wird.
        // Damit wir die Antwort des Servers empfangen und entsprechend darauf reagieren können.

        // next kannst du nicht umbenennen, da es eine von RxJS vordefinierte Eigenschaft ist.
        // RxJS ruft die Funktion next auf und übergibt ihr die empfangenen Daten als Argument.

        // response kommt vom Server
        // response wird nicht an PHP gesendet, sondern enthält die von PHP zurückgesendete Antwort.
        next: (response) => {
          // Durch post<{ success: boolean }>() erwartet TypeScript vom Server ein Objekt mit einer Eigenschaft namens success vom Datentyp boolean.
          if (response.success) {
            console.log('E-Mail gesendet');
            this.form.reset();
          }
        },

        error: (error) => {
          console.error('Fehler beim Senden', error);
        },
      });
    }
  }
  openPrivacy(event: MouseEvent): void {
    // as HTMLElement ist eine Typzusicherung (Type Assertion) in TypeScript.
    // Damit sagst du TypeScript, dass es event.target als HTML-Element behandeln soll.
    const target = event.target as HTMLElement;

    // closest('.privacy-link')	Klasse
    // closest('#privacy')	ID
    // closest('span')	HTML-Tag
    // closest('span.privacy-link')	HTML-Tag mit bestimmter Klasse
    // closest('[required]')	Attribut
    if (target.closest('.privacy-link')) {
      console.log('Datenschutzerklärung angeklickt');
      this.privacyDialogService.privacyDialog.set(true);
      console.log(this.privacyDialogService.privacyDialog());
    }
  }

  btnFunction() {
    if (!this.form.valid) {
      this.btnAgreement.set(false);
    } else {
      this.btnAgreement.update((a) => !a);
    }
  }
}

// bei deiner HTTP-Anfrage erfüllen next und error eine ähnliche Aufgabe wie try und catch bei async/await.
