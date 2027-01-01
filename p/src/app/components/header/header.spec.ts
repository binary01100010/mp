import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { provideTranslateService } from '@ngx-translate/core';

import { Header } from './header';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [
        provideRouter([
          { path: '', component: Header },
          { path: 'impressum', component: Header },
          { path: 'datenschutz', component: Header },
        ]),
        provideTranslateService(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('links Playground to its own route', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('a[href="/playground"]')).toBeTruthy();
  });

  it('links the logo to the root without an old fragment', async () => {
    const router = TestBed.inject(Router);
    const logo = fixture.nativeElement.querySelector('.headerLeft') as HTMLAnchorElement;
    expect(logo.getAttribute('href')).toBe('/');

    for (const url of ['/impressum', '/datenschutz', '/#portfolio']) {
      await router.navigateByUrl(url);
      logo.click();
      await fixture.whenStable();
      expect(router.url).toBe('/');
    }
  });

  it('closes the mobile menu when the logo is clicked', () => {
    component.hm.hamburgerMenu.set(true);
    component.hm.crossIcon.set(true);
    component.closeMenu();
    expect(component.hm.hamburgerMenu()).toBe(false);
    expect(component.hm.crossIcon()).toBe(false);
  });

  it('replaces the old fragment when scrolling back to the visible header', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/?test=1#mailRequest');
    vi.spyOn(fixture.nativeElement, 'getBoundingClientRect').mockReturnValue({
      bottom: 60,
    } as DOMRect);
    const navigate = vi.spyOn(router, 'navigate');

    window.dispatchEvent(new Event('scrollend'));
    await fixture.whenStable();

    expect(navigate).toHaveBeenCalledWith(['/'], {
      queryParamsHandling: 'preserve',
      replaceUrl: true,
      scroll: 'manual',
    });
    expect(router.url).toBe('/?test=1');
  });

  it('preserves the fragment when the header is above the viewport', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/#mailRequest');
    vi.spyOn(fixture.nativeElement, 'getBoundingClientRect').mockReturnValue({
      bottom: -100,
    } as DOMRect);

    window.dispatchEvent(new Event('scrollend'));
    await fixture.whenStable();

    expect(router.url).toBe('/#mailRequest');
  });

  it('does not alter the route on a legal page', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/impressum#legal');
    vi.spyOn(fixture.nativeElement, 'getBoundingClientRect').mockReturnValue({
      bottom: 60,
    } as DOMRect);

    window.dispatchEvent(new Event('scrollend'));
    await fixture.whenStable();

    expect(router.url).toBe('/impressum#legal');
  });
});
