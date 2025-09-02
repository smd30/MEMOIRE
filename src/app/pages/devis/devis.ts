import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../components/header/header.component';
import { DevisService, DevisRequest, Garantie, Compagnie } from '../../services/devis.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-devis',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent],
  templateUrl: './devis.html'
})
export class DevisComponent implements OnInit {
  devisData: DevisRequest = {
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    plate_number: '',
    power_fiscal: 0,
    category: 'Voiture particulière',
    fuel_type: 'Essence',
    mileage: 0,
    garanties: []
  };

  garanties: Garantie[] = [];
  compagnies: Compagnie[] = [];
  selectedGaranties: number[] = [];
  selectedCompagnie: number | null = null;
  
  loading = false;
  error = '';
  devisResult: any = null;
  
  carburantOptions = ['Essence', 'Diesel', 'Électrique', 'Hybride', 'GPL'];
  categoryOptions = ['Voiture particulière', 'Moto', 'Camion', 'Bus', 'Autre'];
  
  constructor(
    private router: Router,
    private devisService: DevisService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // Vérifier si l'utilisateur est connecté
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }
    
    this.loadGaranties();
    this.loadCompagnies();
  }

  loadGaranties(): void {
    this.devisService.getGaranties().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.garanties = response.data;
        }
      },
      error: (error) => {
        console.error('Erreur lors du chargement des garanties:', error);
      }
    });
  }

  loadCompagnies(): void {
    this.devisService.getCompagnies().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.compagnies = response.data;
        }
      },
      error: (error) => {
        console.error('Erreur lors du chargement des compagnies:', error);
      }
    });
  }

  toggleGarantie(garantieId: number): void {
    const index = this.selectedGaranties.indexOf(garantieId);
    if (index > -1) {
      this.selectedGaranties.splice(index, 1);
    } else {
      this.selectedGaranties.push(garantieId);
    }
    this.devisData.garanties = this.selectedGaranties;
  }

  selectCompagnie(compagnieId: number): void {
    this.selectedCompagnie = compagnieId;
    this.devisData.compagnie_id = compagnieId;
  }

  calculateDevis(): void {
    if (!this.validateForm()) {
      return;
    }

    this.loading = true;
    this.error = '';
    this.devisResult = null;

    this.devisService.calculateDevis(this.devisData).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success && response.data) {
          this.devisResult = response.data;
        } else {
          this.error = response.message || 'Erreur lors du calcul du devis';
        }
      },
      error: (error) => {
        this.loading = false;
        console.error('Erreur API:', error);
        this.error = 'Erreur de connexion au serveur';
      }
    });
  }

  validateForm(): boolean {
    if (!this.devisData.brand || !this.devisData.model || !this.devisData.plate_number) {
      this.error = 'Veuillez remplir tous les champs obligatoires';
      return false;
    }

    if (this.selectedGaranties.length === 0) {
      this.error = 'Veuillez sélectionner au moins une garantie';
      return false;
    }

    if (!this.selectedCompagnie) {
      this.error = 'Veuillez sélectionner une compagnie d\'assurance';
      return false;
    }

    this.error = '';
    return true;
  }

  souscrire(): void {
    if (!this.devisResult) {
      this.error = 'Veuillez d\'abord calculer un devis';
      return;
    }

    // Rediriger vers la page de souscription
    this.router.navigate(['/souscription'], { 
      state: { devis: this.devisResult, devisData: this.devisData } 
    });
  }

  getCompagnieName(compagnieId: number | null): string {
    if (!compagnieId) return 'N/A';
    const compagnie = this.compagnies.find(c => c.id === compagnieId);
    return compagnie ? compagnie.name : 'N/A';
  }

  resetForm(): void {
    this.devisData = {
      brand: '',
      model: '',
      year: new Date().getFullYear(),
      plate_number: '',
      power_fiscal: 0,
      category: 'Voiture particulière',
      fuel_type: 'Essence',
      mileage: 0,
      garanties: []
    };
    this.selectedGaranties = [];
    this.selectedCompagnie = null;
    this.devisResult = null;
    this.error = '';
  }
}
