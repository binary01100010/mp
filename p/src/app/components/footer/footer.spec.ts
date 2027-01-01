import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';

import { Footer } from './footer';

describe('Footer', () => {
  let component: Footer;
  let fixture: ComponentFixture<Footer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [provideRouter([]), provideTranslateService()],
    }).compileComponents();

    fixture = TestBed.createComponent(Footer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should link to the two legal routes and expose the footer anchor', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('#footer')).toBeTruthy();
    expect(element.querySelector('.footerLogo[href="/"]')).toBeTruthy();
    expect(element.querySelector('a[href="/impressum"]')).toBeTruthy();
    expect(element.querySelector('a[href="/datenschutz"]')).toBeTruthy();
  });
});
