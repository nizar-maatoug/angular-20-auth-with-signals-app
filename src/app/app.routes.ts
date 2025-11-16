import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login.component';

import { authGuard } from './core/auth.guard';
import { adminGuard } from './core/admin.guard';
import { HomeComponent } from './features/dashboard/home.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: HomeComponent, canActivate: [authGuard] },
  { path: 'admin-panel', loadComponent: () => import('./features/dashboard/admin-panel.component').then(m => m.AdminPanelComponent), canActivate: [adminGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
