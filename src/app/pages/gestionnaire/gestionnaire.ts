import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../components/header/header.component';
import { GestionnaireService, DashboardStats, Contract, Sinistre, User } from '../../services/gestionnaire';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-gestionnaire',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent],
  templateUrl: './gestionnaire.html',
  styleUrl: './gestionnaire.css'
})
export class GestionnaireComponent implements OnInit {
  // État général
  loading = false;
  error = '';
  activeTab = 'dashboard';

  // Dashboard
  dashboardStats: DashboardStats | null = null;

  // Contrats
  contracts: Contract[] = [];
  selectedContract: Contract | null = null;
  showContractDetails = false;
  showCancelModal = false;
  cancelReason = '';

  // Sinistres
  sinistres: Sinistre[] = [];
  selectedSinistre: Sinistre | null = null;
  showSinistreDetails = false;
  showUpdateSinistreModal = false;
  updateSinistreForm: any = {};

  // Utilisateurs
  users: User[] = [];
  selectedUser: User | null = null;
  showUserDetails = false;

  // Filtres
  contractFilters = {
    status: '',
    search: ''
  };

  sinistreFilters = {
    status: '',
    type: '',
    search: ''
  };

  userFilters = {
    search: '',
    is_active: ''
  };

  constructor(
    private router: Router,
    private gestionnaireService: GestionnaireService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadDashboardStats();
  }

  // Navigation des onglets
  setActiveTab(tab: string): void {
    this.activeTab = tab;
    this.loadTabData(tab);
  }

  loadTabData(tab: string): void {
    switch (tab) {
      case 'dashboard':
        this.loadDashboardStats();
        break;
      case 'contracts':
        this.loadContracts();
        break;
      case 'sinistres':
        this.loadSinistres();
        break;
      case 'users':
        this.loadUsers();
        break;
    }
  }

  // Dashboard
  loadDashboardStats(): void {
    this.loading = true;
    this.gestionnaireService.getDashboardStats().subscribe({
      next: (response) => {
        if (response.success) {
          this.dashboardStats = response.data;
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des statistiques';
        console.error('Erreur:', err);
        this.loadMockDashboardStats();
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  loadMockDashboardStats(): void {
    this.dashboardStats = {
      total_contracts: 150,
      active_contracts: 120,
      expired_contracts: 30,
      total_sinistres: 25,
      pending_sinistres: 8,
      total_users: 200,
      new_users_this_month: 15,
      total_revenue: 450000,
      monthly_revenue: 37500
    };
  }

  // Contrats
  loadContracts(): void {
    this.loading = true;
    this.gestionnaireService.getAllContracts(this.contractFilters).subscribe({
      next: (response) => {
        if (response.success) {
          this.contracts = response.data;
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des contrats';
        console.error('Erreur:', err);
        this.loadMockContracts();
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  loadMockContracts(): void {
    this.contracts = [
      {
        id: 1,
        contract_number: 'CTR-2024-001',
        user_id: 1,
        vehicle_id: 1,
        start_date: '2024-01-01',
        end_date: '2024-12-31',
        duration_months: 12,
        base_premium: 1000,
        total_premium: 1200,
        taxes: 200,
        status: 'active',
        user: { name: 'Jean Dupont', email: 'jean@example.com' },
        vehicle: { brand: 'Renault', model: 'Clio', plate_number: 'AB-123-CD' },
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z'
      }
    ];
  }

  showContractDetailsModal(contract: Contract): void {
    this.selectedContract = contract;
    this.showContractDetails = true;
  }

  showCancelContractModal(contract: Contract): void {
    this.selectedContract = contract;
    this.showCancelModal = true;
  }

  cancelContract(): void {
    if (!this.selectedContract || !this.cancelReason) return;

    this.loading = true;
    this.gestionnaireService.cancelContract(this.selectedContract.id, this.cancelReason).subscribe({
      next: (response) => {
        if (response.success) {
          this.showCancelModal = false;
          this.cancelReason = '';
          this.loadContracts();
          this.error = '';
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors de l\'annulation du contrat';
        console.error('Erreur:', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  // Sinistres
  loadSinistres(): void {
    this.loading = true;
    this.gestionnaireService.getAllSinistres(this.sinistreFilters).subscribe({
      next: (response) => {
        if (response.success) {
          this.sinistres = response.data;
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des sinistres';
        console.error('Erreur:', err);
        this.loadMockSinistres();
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  loadMockSinistres(): void {
    this.sinistres = [
      {
        id: 1,
        sinistre_number: 'SIN-2024-0001',
        user_id: 1,
        contract_id: 1,
        type: 'collision',
        incident_date: '2024-01-15',
        location: 'Rue de la Paix, Paris',
        description: 'Collision avec un autre véhicule',
        estimated_damage: 2500,
        status: 'nouveau',
        user: { name: 'Jean Dupont', email: 'jean@example.com' },
        contract: { contract_number: 'CTR-2024-001' },
        created_at: '2024-01-15T00:00:00Z',
        updated_at: '2024-01-15T00:00:00Z'
      }
    ];
  }

  showSinistreDetailsModal(sinistre: Sinistre): void {
    this.selectedSinistre = sinistre;
    this.showSinistreDetails = true;
  }

  openUpdateSinistreModal(sinistre: Sinistre): void {
    this.selectedSinistre = sinistre;
    this.updateSinistreForm = {
      status: sinistre.status,
      manager_notes: sinistre.manager_notes || ''
    };
    this.showUpdateSinistreModal = true;
  }

  updateSinistre(): void {
    if (!this.selectedSinistre) return;

    this.loading = true;
    this.gestionnaireService.updateSinistre(this.selectedSinistre.id, this.updateSinistreForm).subscribe({
      next: (response) => {
        if (response.success) {
          this.showUpdateSinistreModal = false;
          this.loadSinistres();
          this.error = '';
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors de la mise à jour du sinistre';
        console.error('Erreur:', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  // Utilisateurs
  loadUsers(): void {
    this.loading = true;
    this.gestionnaireService.getAllUsers(this.userFilters).subscribe({
      next: (response) => {
        if (response.success) {
          this.users = response.data;
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des utilisateurs';
        console.error('Erreur:', err);
        this.loadMockUsers();
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  loadMockUsers(): void {
    this.users = [
      {
        id: 1,
        name: 'Jean Dupont',
        email: 'jean@example.com',
        phone: '0123456789',
        address: '123 Rue de la Paix',
        city: 'Paris',
        postal_code: '75001',
        date_of_birth: '1990-01-01',
        gender: 'M',
        nationality: 'Française',
        id_number: '123456789',
        id_type: 'cni',
        profession: 'Employé',
        annual_income: 50000,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z'
      }
    ];
  }

  showUserDetailsModal(user: User): void {
    this.selectedUser = user;
    this.showUserDetails = true;
  }

  // Méthodes utilitaires
  getStatusText(status: string): string {
    return this.gestionnaireService.getStatusText(status);
  }

  getStatusClass(status: string): string {
    return this.gestionnaireService.getStatusClass(status);
  }

  formatDate(date: string): string {
    return this.gestionnaireService.formatDate(date);
  }

  formatCurrency(amount: number): string {
    return this.gestionnaireService.formatCurrency(amount);
  }

  // Fermeture des modals
  closeModals(): void {
    this.showContractDetails = false;
    this.showCancelModal = false;
    this.showSinistreDetails = false;
    this.showUpdateSinistreModal = false;
    this.showUserDetails = false;
    this.selectedContract = null;
    this.selectedSinistre = null;
    this.selectedUser = null;
    this.cancelReason = '';
    this.error = '';
  }
}
