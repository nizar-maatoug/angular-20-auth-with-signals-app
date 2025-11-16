import { Component } from '@angular/core';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    @if (auth.isAuthenticated()) {
      <h1>Bienvenue {{ auth.user()?.username }} (Role: {{ auth.role() }})</h1>
      <button (click)="auth.logout()">Logout</button>
    } @else {
      <p>Veuillez vous connecter.</p>
    }
  `
})
export class AdminPanelComponent {
  constructor(public auth: AuthService) {}
}
