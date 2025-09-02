import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../components/header/header.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { FeaturesComponent } from '../../components/features/features.component';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HeaderComponent, HeroComponent, FeaturesComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  constructor(private apiService: ApiService) {}

  testBackendConnection(): void {
    console.log('Test de connexion au backend...');
    this.apiService.testConnection().subscribe({
      next: (response) => {
        console.log('Connexion réussie:', response);
        alert(`Connexion au backend réussie!\nStatus: ${response.status}\nMessage: ${response.message}`);
      },
      error: (error) => {
        console.error('Erreur de connexion:', error);
        alert('Erreur de connexion au backend. Vérifiez que le serveur Laravel est démarré.');
      }
    });
  }
}
