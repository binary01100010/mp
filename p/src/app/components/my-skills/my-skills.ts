import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Hm } from '../../services/hm/hm';

@Component({
  selector: 'app-my-skills',
  imports: [TranslatePipe],
  templateUrl: './my-skills.html',
  styleUrl: './my-skills.scss',
})
export class MySkills {
  hm = inject(Hm);
}
