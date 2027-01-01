import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-element-two',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './element-two.html',
  styleUrl: './element-two.scss',
})
export class ElementTwo {}
