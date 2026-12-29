import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { provideHttpClient } from '@angular/common/http';

import { FormMail } from './form-mail';

describe('FormMail', () => {
  let component: FormMail;
  let fixture: ComponentFixture<FormMail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormMail],
      providers: [provideRouter([]), provideTranslateService(), provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(FormMail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
