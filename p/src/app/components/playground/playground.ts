import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-playground',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './playground.html',
  styleUrl: './playground.scss',
})
export class Playground {}
