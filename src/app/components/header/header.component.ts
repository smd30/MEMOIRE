import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  protected readonly title = 'KDSAssur';
  protected isMobileMenuOpen = false;
  protected currentUser: User | null = null;
  protected isAuthenticated = false;
  
  constructor(
    private router: Router,
    private authService: AuthService
  ) {}
  
  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.isAuthenticated = !!user;
    });
  }
  
                   protected navigateTo(route: string): void {
          console.log(`Navigation vers: ${route}`);
          this.isMobileMenuOpen = false; // Fermer le menu mobile

          if (route === 'login') {
            this.router.navigate(['/login']);
          } else if (route === 'home') {
            this.router.navigate(['/']);
          } else if (route === 'vehicles') {
            this.router.navigate(['/vehicles']);
          } else if (route === 'devis') {
            this.router.navigate(['/devis']);
          } else if (route === 'contrats') {
            this.router.navigate(['/contrats']);
          } else if (route === 'sinistres') {
            this.router.navigate(['/sinistres']);
          } else {
            // Pour les autres routes, on peut ajouter plus tard
            console.log(`Route ${route} à implémenter`);
          }
        }
  
  protected toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
  
  protected logout(): void {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/']);
    });
  }
}