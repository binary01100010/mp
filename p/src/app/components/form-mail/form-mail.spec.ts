import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormMail } from './form-mail';

describe('FormMail', () => {
  let component: FormMail;
  let fixture: ComponentFixture<FormMail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormMail],
    }).compileComponents();

    fixture = TestBed.createComponent(FormMail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
