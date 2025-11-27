
import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [IonicModule, FormsModule],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss']
})
export class LoginPage {
  email = '';
  password = '';

  constructor(private router: Router) {}

  login() {
    if (!this.email || !this.password) {
      return void alert('Please enter email and password');
    }

    // Demo login — replace with API
    if (this.email === 'admin@gmail.com' && this.password === '123456') {
      this.router.navigate(['/tabs/home']);
    } else {
      alert('Invalid credentials (demo). Use admin@gmail.com / 123456');
    }
  }
}
