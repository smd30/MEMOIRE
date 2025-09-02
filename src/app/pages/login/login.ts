import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService, LoginRequest } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html'
})
export class LoginComponent {
  loginData: LoginRequest = {
    email: '',
    password: ''
  };
  
  loading = false;
  error = '';
  
  constructor(
    private router: Router,
    private authService: AuthService
  ) {}
  
  login(): void {
    if (!this.loginData.email || !this.loginData.password) {
      this.error = 'Veuillez remplir tous les champs';
      return;
    }
    
    this.loading = true;
    this.error = '';
    
    this.authService.login(this.loginData).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success) {
          this.router.navigate(['/vehicles']);
        } else {
          this.error = response.message || 'Erreur de connexion';
        }
      },
      error: (error) => {
        this.loading = false;
        console.error('Erreur API:', error);
        this.error = 'Erreur de connexion au serveur';
      }
    });
  }
  
  goToRegister(): void {
    this.router.navigate(['/register']);
  }
}