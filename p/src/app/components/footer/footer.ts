import { Component, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Hm } from '../../services/hm/hm';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, TranslatePipe, NgTemplateOutlet],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  hm = inject(Hm);
}
