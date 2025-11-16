import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface User { username: string; role: 'Admin' | 'User'; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  _token = signal<string | null>(null);
  private _user = signal<User | null>(null);

  isAuthenticated = computed(() => this._token() !== null);
  user = computed(() => this._user());
  role = computed(() => this._user()?.role ?? null);

  constructor(private http: HttpClient) {}

  login(username: string, password: string, role: 'Admin' | 'User') {
    this.http.post<{ token: string }>('/api/auth/login', { username, password, role })
      .subscribe(response => {
        const token = response.token;
        this._token.set(token);
        const payloadBase64 = token.split('.')[1];
        const decoded = JSON.parse(atob(payloadBase64));
        this._user.set({ username: decoded.username, role: decoded.role });
      });
  }

  logout() { this._token.set(null); this._user.set(null); }
  hasRole(role: 'Admin' | 'User') { return this.role() === role; }
}
