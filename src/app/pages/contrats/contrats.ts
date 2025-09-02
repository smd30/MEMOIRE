import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../components/header/header.component';
import { ContratService, Contrat } from '../../services/contrat.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-contrats',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent],
  templateUrl: './contrats.html'
})
export class ContratsComponent implements OnInit {
  contrats: Contrat[] = [];
  loading = false;
  error = '';
  selectedContrat: Contrat | null = null;
  showRenewModal = false;
  showDetailsModal = false;
  
  // Filtres
  statusFilter = '';
  searchTerm = '';

  navigateToDevis(): void {
    this.router.navigate(['/devis']);
  }

  constructor(
    private router: Router,
    private contratService: ContratService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // Vérifier si l'utilisateur est connecté
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }
    
    this.loadContrats();
  }

  loadContrats(): void {
    this.loading = true;
    this.error = '';

    this.contratService.getContrats().subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success && response.data) {
          this.contrats = response.data;
        } else {
          this.error = response.message || 'Erreur lors du chargement des contrats';
        }
      },
      error: (error) => {
        this.loading = false;
        console.error('Erreur API:', error);
        this.error = 'Erreur de connexion au serveur';
        
        // Données de test si l'API échoue
        this.loadMockData();
      }
    });
  }

  loadMockData(): void {
    this.contrats = [
      {
        id: 1,
        contract_number: 'CTR-2024-001',
        user_id: 1,
        vehicle_id: 1,
        start_date: '2024-01-01',
        end_date: '2024-12-31',
        duration_months: 12,
        base_premium: 1000.00,
        total_premium: 1200.00,
        taxes: 200.00,
        status: 'active',
        garanties: [
          { id: 1, name: 'Responsabilité Civile', coefficient: 1.0 },
          { id: 2, name: 'Vol et Incendie', coefficient: 0.8 }
        ],
        vehicle: {
          brand: 'Renault',
          model: 'Clio',
          plate_number: 'DK 1234 AA'
        },
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z'
      },
      {
        id: 2,
        contract_number: 'CTR-2024-002',
        user_id: 1,
        vehicle_id: 2,
        start_date: '2024-02-01',
        end_date: '2025-01-31',
        duration_months: 12,
        base_premium: 1500.00,
        total_premium: 1800.00,
        taxes: 300.00,
        status: 'active',
        garanties: [
          { id: 1, name: 'Responsabilité Civile', coefficient: 1.0 },
          { id: 3, name: 'Bris de Glace', coefficient: 0.3 },
          { id: 4, name: 'Défense et Recours', coefficient: 0.5 }
        ],
        vehicle: {
          brand: 'Peugeot',
          model: '308',
          plate_number: 'DK 5678 BB'
        },
        created_at: '2024-02-01T00:00:00Z',
        updated_at: '2024-02-01T00:00:00Z'
      }
    ];
  }

  getContratsFiltres(): Contrat[] {
    let contratsFiltres = this.contrats;

    // Filtre par statut
    if (this.statusFilter) {
      contratsFiltres = contratsFiltres.filter(contrat => contrat.status === this.statusFilter);
    }

    // Filtre par recherche
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      contratsFiltres = contratsFiltres.filter(contrat => 
        contrat.contract_number.toLowerCase().includes(term) ||
        contrat.vehicle?.brand?.toLowerCase().includes(term) ||
        contrat.vehicle?.model?.toLowerCase().includes(term)
      );
    }

    return contratsFiltres;
  }

  getStatusClass(statut: string): string {
    switch (statut) {
      case 'active': return 'status-active';
      case 'expired': return 'status-expired';
      case 'cancelled': return 'status-cancelled';
      case 'draft': return 'status-pending';
      default: return 'status-default';
    }
  }

  getStatusText(statut: string): string {
    switch (statut) {
      case 'active': return 'Actif';
      case 'expired': return 'Expiré';
      case 'cancelled': return 'Résilié';
      case 'draft': return 'En attente';
      default: return 'Inconnu';
    }
  }

  showContratDetails(contrat: Contrat): void {
    this.selectedContrat = contrat;
    this.showDetailsModal = true;
  }

  renewContrat(contrat: Contrat): void {
    this.selectedContrat = contrat;
    this.showRenewModal = true;
  }

  confirmRenew(): void {
    if (!this.selectedContrat) return;

    this.loading = true;
    this.contratService.renewContrat(this.selectedContrat.id).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success) {
          this.showRenewModal = false;
          this.selectedContrat = null;
          this.loadContrats(); // Recharger les contrats
          alert('Contrat renouvelé avec succès !');
        } else {
          this.error = response.message || 'Erreur lors du renouvellement';
        }
      },
      error: (error) => {
        this.loading = false;
        console.error('Erreur API:', error);
        this.error = 'Erreur de connexion au serveur';
      }
    });
  }

  downloadAttestation(contrat: Contrat): void {
    this.loading = true;
    this.contratService.downloadAttestation(contrat.id).subscribe({
      next: (blob) => {
        this.loading = false;
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `attestation_${contrat.contract_number}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error) => {
        this.loading = false;
        console.error('Erreur téléchargement:', error);
        this.error = 'Erreur lors du téléchargement de l\'attestation';
      }
    });
  }

  cancelContrat(contrat: Contrat): void {
    if (confirm(`Êtes-vous sûr de vouloir résilier le contrat ${contrat.contract_number} ?`)) {
      this.loading = true;
      this.contratService.cancelContrat(contrat.id).subscribe({
        next: (response) => {
          this.loading = false;
          if (response.success) {
            this.loadContrats(); // Recharger les contrats
            alert('Contrat résilié avec succès !');
          } else {
            this.error = response.message || 'Erreur lors de la résiliation';
          }
        },
        error: (error) => {
          this.loading = false;
          console.error('Erreur API:', error);
          this.error = 'Erreur de connexion au serveur';
        }
      });
    }
  }

  closeModal(): void {
    this.showDetailsModal = false;
    this.showRenewModal = false;
    this.selectedContrat = null;
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('fr-FR');
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  }
}
