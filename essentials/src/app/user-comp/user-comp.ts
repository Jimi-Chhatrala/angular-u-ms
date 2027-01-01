import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-user-comp',
  styleUrl: './user-comp.css',
  templateUrl: './user-comp.html',
})
export class UserComp {
  @Input({ required: true }) avatar!: string;
  @Input({ required: true }) name!: string;

  get imagePath() {
    return 'assets/users/' + this.avatar;
  }

  onSelectUser() {}
}
