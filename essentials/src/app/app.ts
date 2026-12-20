import { Component, signal } from '@angular/core';
import { HeaderComp } from './header-comp/header-comp';
import { UserComp } from "./user-comp/user-comp";

@Component({
  imports: [HeaderComp, UserComp],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('essentials');
}
