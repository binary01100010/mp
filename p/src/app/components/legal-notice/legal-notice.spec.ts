import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { LegalNotice } from './legal-notice';
import { PrivacyDialog } from '../dialogs/privacy-dialog/privacy-dialog';

describe('Legal navigation', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'impressum', component: LegalNotice },
          { path: 'datenschutz', component: PrivacyDialog },
        ]),
        provideTranslateService(),
      ],
    });
  });

  it('returns from the legal notice to the footer', async () => {
    const harness = await RouterTestingHarness.create('/impressum');
    expect(harness.routeNativeElement?.querySelector('.backLink')?.getAttribute('href')).toBe(
      '/#footer',
    );
  });

  it('returns from the privacy policy to the footer by default', async () => {
    const harness = await RouterTestingHarness.create('/datenschutz');
    expect(harness.routeNativeElement?.querySelector('.backLink')?.getAttribute('href')).toBe(
      '/#footer',
    );
  });

  it('returns to the contact form when opened from it', async () => {
    const harness = await RouterTestingHarness.create('/datenschutz?from=contact');
    expect(harness.routeNativeElement?.querySelector('.backLink')?.getAttribute('href')).toBe(
      '/#mailRequest',
    );
  });
});
