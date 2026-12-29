import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal } from '@angular/core';

export type ThemeMode = 'dark' | 'light';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private document = inject(DOCUMENT);
  private readonly storageKey = 'memoryTheme';
  private currentTheme = signal<ThemeMode>('dark');

  readonly theme = this.currentTheme.asReadonly();

  constructor() {
    try {
      const savedTheme = this.document.defaultView?.localStorage.getItem(this.storageKey);

      if (savedTheme === 'light' || savedTheme === 'dark') {
        this.currentTheme.set(savedTheme);
      }
    } catch {
      // Der Modus funktioniert auch ohne Zugriff auf den Local Storage.
    }

    this.applyTheme();
  }

  toggleTheme(): void {
    this.currentTheme.update((theme) => (theme === 'dark' ? 'light' : 'dark'));
    this.applyTheme();

    try {
      this.document.defaultView?.localStorage.setItem(this.storageKey, this.theme());
    } catch {
      // Ohne Local Storage bleibt die Einstellung für diese Seite erhalten.
    }
  }

  private applyTheme(): void {
    this.document.documentElement.setAttribute('data-theme', this.theme());
  }
}
