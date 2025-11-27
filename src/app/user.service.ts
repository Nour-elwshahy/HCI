import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  users: { username: string; password: string }[] = [];

  addUser(username: string, password: string): boolean {
    const exists = this.users.some((u) => u.username === username);
    if (exists) return false;

    this.users.push({ username, password });
    return true;
  }

  getUsers() {
    return this.users;
  }

  deleteUser(username: string) {
    this.users = this.users.filter((u) => u.username !== username);
  }
}
