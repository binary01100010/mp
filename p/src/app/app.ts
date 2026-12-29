import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { HmActive } from './components/hm-active/hm-active';
import { Hm } from './services/hm/hm';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, HmActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  hm = inject(Hm);
}
