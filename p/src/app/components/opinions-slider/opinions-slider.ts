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

  currentIndex = signal(0);

  // Array indices start at 0.
  // Array length counts the number of elements, starting at 0 for an empty array.
  sliderIndexLeft(): void {
    if (this.currentIndex() === 0) {
      this.currentIndex.set(this.elements.length - 1);
    } else {
      this.currentIndex.update((a) => a - 1);
    }
  }

  sliderIndexRight(): void {
    if (this.currentIndex() === this.elements.length - 1) {
      this.currentIndex.set(0);
    } else {
      this.currentIndex.update((a) => a + 1);
    }
  }
}
