import { Component, signal } from '@angular/core';
import { opinionsSliderInfo } from '../../helper/before/homepage/opinionsSliderInfo';
import { translate, TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-opinions-slider',
  imports: [TranslatePipe],
  templateUrl: './opinions-slider.html',
  styleUrl: './opinions-slider.scss',
})
export class OpinionsSlider {
  elements = opinionsSliderInfo;

  currentIndex = signal(2);
}
