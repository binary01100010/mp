import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { Hm } from '../../services/hm/hm';
import { ThemeToggle } from '../theme-toggle/theme-toggle';
import { Languages } from '../../services/languages/languages';

@Component({
  selector: 'app-hm-active',
  imports: [TranslatePipe, ThemeToggle, RouterLink],
  templateUrl: './hm-active.html',
  styleUrl: './hm-active.scss',
})
export class HmActive {
  language = inject(Languages);
  hm = inject(Hm);

  closeMenu(): void {
    this.hm.hamburgerMenuActive(true);
  }
}
