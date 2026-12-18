import { Component, signal } from '@angular/core';
import { HeaderComp } from './header-comp/header-comp';

@Component({
  imports: [HeaderComp],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('essentials');
}
