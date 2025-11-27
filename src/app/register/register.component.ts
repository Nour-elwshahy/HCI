import { Component } from '@angular/core';
import { UserService } from '../user.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private userService: UserService) {}

  signUp() {
    const added = this.userService.addUser(this.username, this.password);

    if (!added) {
      this.errorMessage = 'Username already exists!';
    } else {
      this.errorMessage = '';
      this.username = '';
      this.password = '';
    }
  }
}
