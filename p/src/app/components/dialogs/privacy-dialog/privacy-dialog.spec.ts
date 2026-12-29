import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';

import { PrivacyDialog } from './privacy-dialog';

describe('PrivacyDialog', () => {
  let component: PrivacyDialog;
  let fixture: ComponentFixture<PrivacyDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrivacyDialog],
      providers: [provideRouter([]), provideTranslateService()],
    }).compileComponents();

    fixture = TestBed.createComponent(PrivacyDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
