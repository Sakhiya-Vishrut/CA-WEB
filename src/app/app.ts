import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponents } from "./header-components/header-components";
import { FooterComponents } from './footer-components/footer-components';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponents, FooterComponents],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('CA-WEB');
}
