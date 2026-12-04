import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { projectsInfoArray } from '../../helper/before/homepage/projectsInfo';

type forElements = Record<string, string>;

@Component({
  selector: 'app-portfolio-c',
  imports: [TranslatePipe],
  templateUrl: './portfolio-c.html',
  styleUrl: './portfolio-c.scss',
})
export class PortfolioC {
  elements = projectsInfoArray;
}
