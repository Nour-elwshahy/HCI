import { Component } from '@angular/core';
import { UserService } from '../user.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css'],
})
export class UserListComponent {
  constructor(public userService: UserService) {}

  deleteUser(username: string) {
    this.userService.deleteUser(username);
  }
}
