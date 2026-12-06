import { Component } from '@angular/core';
import { opinionsSliderInfo } from '../../helper/before/homepage/opinionsSliderInfo';

@Component({
  selector: 'app-opinions-slider',
  imports: [],
  templateUrl: './opinions-slider.html',
  styleUrl: './opinions-slider.scss',
})
export class OpinionsSlider {
  elements = opinionsSliderInfo;
}
