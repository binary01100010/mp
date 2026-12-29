import { Component, inject } from '@angular/core';
import { Languages } from '../../services/languages/languages';
import { ThemeService } from '../../services/theme/theme';

@Component({
  selector: 'app-theme-toggle',
  imports: [],
  templateUrl: './theme-toggle.html',
  styleUrl: './theme-toggle.scss',
})
export class ThemeToggle {
  themeService = inject(ThemeService);
  language = inject(Languages);

  get label(): string {
    return this.language.languageStatus() === 'de' ? 'Hellmodus' : 'Light mode';
  }

  get title(): string {
    if (this.language.languageStatus() === 'de') {
      return this.themeService.theme() === 'dark'
        ? 'Zum Hellmodus wechseln'
        : 'Zum Dunkelmodus wechseln';
    }

    return this.themeService.theme() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  }
}
