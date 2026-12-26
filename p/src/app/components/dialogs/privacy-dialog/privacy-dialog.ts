import { Component, inject, signal } from '@angular/core';
import { PrivacyDialogService } from '../../../services/dialogs/privacy-dialog';

@Component({
  selector: 'app-privacy-dialog',
  imports: [],
  templateUrl: './privacy-dialog.html',
  styleUrl: './privacy-dialog.scss',
})
export class PrivacyDialog {
  privacyDialogService = inject(PrivacyDialogService);

  backToHome() {
    this.privacyDialogService.privacyDialog.set(false);
  }
}
