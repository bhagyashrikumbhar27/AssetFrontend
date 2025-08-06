import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-store-manager-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './store-manager-dashboard.html',
  styleUrl: './store-manager-dashboard.css'
})
export class StoreManagerDashboardComponent {
  constructor(private authService: AuthService, private router: Router) {}

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
