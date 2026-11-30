import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortfolioC } from './portfolio-c';

describe('PortfolioC', () => {
  let component: PortfolioC;
  let fixture: ComponentFixture<PortfolioC>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioC],
    }).compileComponents();

    fixture = TestBed.createComponent(PortfolioC);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
