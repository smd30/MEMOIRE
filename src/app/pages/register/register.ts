import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService, RegisterRequest } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html'
})
export class RegisterComponent {
  registerData: RegisterRequest = {
    name: '',
    email: '',
    password: '',
    password_confirmation: ''
  };
  
  loading = false;
  error = '';
  
  constructor(
    private router: Router,
    private authService: AuthService
  ) {}
  
  register(): void {
    if (!this.registerData.name || !this.registerData.email || !this.registerData.password) {
      this.error = 'Veuillez remplir tous les champs obligatoires';
      return;
    }
    
    if (this.registerData.password !== this.registerData.password_confirmation) {
      this.error = 'Les mots de passe ne correspondent pas';
      return;
    }
    
    this.loading = true;
    this.error = '';
    
    this.authService.register(this.registerData).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success) {
          this.router.navigate(['/vehicles']);
        } else {
          this.error = response.message || 'Erreur d\'inscription';
        }
      },
      error: (error) => {
        this.loading = false;
        console.error('Erreur API:', error);
        this.error = 'Erreur de connexion au serveur';
      }
    });
  }
  
  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}