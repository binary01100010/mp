import { Component, ElementRef, HostListener, inject } from '@angular/core';
import { Languages } from '../../services/languages/languages';
import { TranslatePipe } from '@ngx-translate/core';
import { Router, RouterLink } from '@angular/router';
import { ThemeToggle } from '../theme-toggle/theme-toggle';
import { Hm } from '../../services/hm/hm';

@Component({
  selector: 'app-header',
  imports: [TranslatePipe, ThemeToggle, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  language = inject(Languages);
  hm = inject(Hm);
  private readonly router = inject(Router);
  private readonly header = inject<ElementRef<HTMLElement>>(ElementRef);

  closeMenu(): void {
    if (this.hm.hamburgerMenu()) {
      this.hm.hamburgerMenuActive(true);
    }
  }

  @HostListener('window:scrollend')
  clearFragmentInHeader(): void {
    // Nur auf der Startseite und nur, wenn der Header sichtbar ist.
    if (
      this.header.nativeElement.getBoundingClientRect().bottom <= 0 ||
      this.router.currentNavigation() ||
      !this.router.isActive('/', {
        paths: 'exact',
        queryParams: 'ignored',
        fragment: 'ignored',
        matrixParams: 'ignored',
      }) ||
      !this.router.parseUrl(this.router.url).fragment
    ) {
      return;
    }

    // Alten Anker entfernen, ohne erneut zu scrollen oder einen Verlaufseintrag anzulegen.
    void this.router.navigate(['/'], {
      queryParamsHandling: 'preserve',
      replaceUrl: true,
      scroll: 'manual',
    });
  }
}
