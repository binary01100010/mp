import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-element-one',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './element-one.html',
  styleUrl: './element-one.scss',
})
export class ElementOne {}
