import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpinionsSlider } from './opinions-slider';

describe('OpinionsSlider', () => {
  let component: OpinionsSlider;
  let fixture: ComponentFixture<OpinionsSlider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpinionsSlider],
    }).compileComponents();

    fixture = TestBed.createComponent(OpinionsSlider);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
