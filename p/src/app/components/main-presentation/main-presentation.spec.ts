import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router, RouterLink } from '@angular/router';
import { By } from '@angular/platform-browser';
import { vi } from 'vitest';
import { provideTranslateService } from '@ngx-translate/core';

import { MainPresentation } from './main-presentation';

describe('MainPresentation', () => {
  let component: MainPresentation;
  let fixture: ComponentFixture<MainPresentation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainPresentation],
      providers: [provideRouter([]), provideTranslateService()],
    }).compileComponents();

    fixture = TestBed.createComponent(MainPresentation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should link the call-to-action to the contact form', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(button.getAttribute('type')).toBe('button');
    const link = fixture.debugElement.query(By.directive(RouterLink)).injector.get(RouterLink);
    expect(link.urlTree?.toString()).toBe('/#mailRequest');

    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    button.click();
    expect(navigate).toHaveBeenCalledWith(
      expect.objectContaining({ fragment: 'mailRequest' }),
      expect.any(Object),
    );
    navigate.mockRestore();
  });
});
