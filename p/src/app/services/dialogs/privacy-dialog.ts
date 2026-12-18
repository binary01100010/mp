import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PrivacyDialogService {
  privacyDialog = signal(false);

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
      this.privacyDialog.set(true);
      console.log(this.privacyDialog());
    }
  }
}
