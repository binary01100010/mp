import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-main-presentation',
  imports: [TranslatePipe, RouterLink],
  templateUrl: './main-presentation.html',
  styleUrl: './main-presentation.scss',
})
export class MainPresentation {}
