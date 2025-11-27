import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss']
})
export class ProfilePage {
  user = {
    name: 'Jane Doe',
    email: 'jane.doe@company.com',
    role: 'Administrator',   // add a role so template displays properly
    id: 'U-1001',
    phone: '0917 000 0000',
    address: 'Manila, Philippines',
    department: 'Operations',
    joined: 'Jan 15, 2024',
    status: 'Active'
  };

  constructor(private router: Router) {}

  /**
   * Simple logout handler — replace with your real auth logout logic.
   */
  logout() {
    // Example: clear any stored tokens here (localStorage/sessionStorage)
    // localStorage.removeItem('auth_token');

    // Navigate to login page
    this.router.navigate(['/login']);
  }
}
