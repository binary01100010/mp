import { afterNextRender, inject, Injectable, Injector, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PrivacyDialogService {
  privacyDialog = signal(false);

  private injector = inject(Injector);

  openPrivacy(): void {
    this.privacyDialog.set(true);

    afterNextRender(
      () => {
        window.scrollTo({
          top: 0,
          behavior: 'instant',
        });
      },
      { injector: this.injector },
    );
  }

  closePrivacy(): void {
    this.privacyDialog.set(false);

    afterNextRender(
      () => {
        document.getElementById('mailRequest')?.scrollIntoView({
          behavior: 'instant',
        });
      },
      { injector: this.injector },
    );
  }
}
