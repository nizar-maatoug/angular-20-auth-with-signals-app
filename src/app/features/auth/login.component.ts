import { Component } from '@angular/core';
import { AuthService } from '../../core/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],

  template: `
    <form (submit)="onLogin($event)">
      <input [(ngModel)]="username" placeholder="Username" name="username" />
      <input [(ngModel)]="password" type="password" placeholder="Password" name="password" />
      <select [(ngModel)]="role" name="role">
        <option value="User">User</option>
        <option value="Admin">Admin</option>
      </select>
      <button type="submit">Login</button>
    </form>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  role: 'Admin' | 'User' = 'User';

  constructor(private auth: AuthService) {}

  onLogin(event: Event) {
    event.preventDefault();
    this.auth.login(this.username, this.password, this.role);
  }
}
