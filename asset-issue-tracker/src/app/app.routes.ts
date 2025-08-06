import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { EmployeeDashboardComponent } from './components/employee-dashboard/employee-dashboard';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard';
import { StoreManagerDashboardComponent } from './components/store-manager-dashboard/store-manager-dashboard';
import { NotFoundComponent } from './components/not-found/not-found';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'employee',
    component: EmployeeDashboardComponent,
    canActivate: [authGuard],
    data: { role: 'employee' }
  },
  {
    path: 'admin',
    component: AdminDashboardComponent,
    canActivate: [authGuard],
    data: { role: 'admin' }
  },
  {
    path: 'store-manager',
    component: StoreManagerDashboardComponent,
    canActivate: [authGuard],
    data: { role: 'store-manager' }
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', component: NotFoundComponent }
];
