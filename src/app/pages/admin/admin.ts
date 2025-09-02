import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../components/header/header.component';
import { AdminService, AdminDashboardStats, User, SystemLog, SystemStats } from '../../services/admin';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class AdminComponent implements OnInit {
  // État général
  loading = false;
  error = '';
  activeTab = 'dashboard';

  // Dashboard
  dashboardStats: AdminDashboardStats | null = null;
  systemStats: SystemStats | null = null;

  // Utilisateurs
  users: User[] = [];
  selectedUser: User | null = null;
  showUserDetails = false;
  showCreateUserModal = false;
  showEditUserModal = false;
  showDeleteUserModal = false;
  createUserForm: any = {};
  editUserForm: any = {};

  // Logs système
  systemLogs: SystemLog[] = [];
  logFilters = {
    level: '',
    search: ''
  };

  // Sauvegardes
  backups: any[] = [];
  showBackupModal = false;
  backupForm: any = {};

  // Configuration
  systemConfig: any = null;
  showConfigModal = false;
  configForm: any = {};

  // Filtres
  userFilters = {
    search: '',
    is_active: ''
  };

  constructor(
    private router: Router,
    private adminService: AdminService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadDashboardStats();
    this.loadSystemStats();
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
        this.loadSystemStats();
        break;
      case 'users':
        this.loadUsers();
        break;
      case 'logs':
        this.loadSystemLogs();
        break;
      case 'backups':
        this.loadBackups();
        break;
      case 'config':
        this.loadSystemConfig();
        break;
    }
  }

  // Dashboard
  loadDashboardStats(): void {
    this.loading = true;
    this.adminService.getDashboardStats().subscribe({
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
      total_users: 250,
      total_contracts: 180,
      total_sinistres: 35,
      total_revenue: 650000,
      monthly_revenue: 52000,
      active_users: 220,
      new_users_this_month: 25,
      system_health: 'excellent'
    };
  }

  loadSystemStats(): void {
    this.adminService.getSystemStats().subscribe({
      next: (response) => {
        if (response.success) {
          this.systemStats = response.data;
        }
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.loadMockSystemStats();
      }
    });
  }

  loadMockSystemStats(): void {
    this.systemStats = {
      cpu_usage: 45,
      memory_usage: 62,
      disk_usage: 78,
      active_connections: 125,
      uptime: '15 jours, 8 heures',
      last_backup: '2024-01-14 02:00:00'
    };
  }

  // Utilisateurs
  loadUsers(): void {
    this.loading = true;
    this.adminService.getAllUsers(this.userFilters).subscribe({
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
        is_active: true,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z'
      }
    ];
  }

  showUserDetailsModal(user: User): void {
    this.selectedUser = user;
    this.showUserDetails = true;
  }

  openCreateUserModal(): void {
    this.createUserForm = {
      name: '',
      email: '',
      password: '',
      password_confirmation: '',
      phone: '',
      address: '',
      city: '',
      postal_code: '',
      date_of_birth: '',
      gender: '',
      nationality: '',
      id_number: '',
      id_type: '',
      profession: '',
      annual_income: null
    };
    this.showCreateUserModal = true;
  }

  createUser(): void {
    if (!this.createUserForm.name || !this.createUserForm.email || !this.createUserForm.password) {
      this.error = 'Veuillez remplir tous les champs obligatoires';
      return;
    }

    this.loading = true;
    this.adminService.createUser(this.createUserForm).subscribe({
      next: (response) => {
        if (response.success) {
          this.showCreateUserModal = false;
          this.loadUsers();
          this.error = '';
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors de la création de l\'utilisateur';
        console.error('Erreur:', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  openEditUserModal(user: User): void {
    this.selectedUser = user;
    this.editUserForm = {
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      city: user.city,
      postal_code: user.postal_code,
      date_of_birth: user.date_of_birth,
      gender: user.gender,
      nationality: user.nationality,
      id_number: user.id_number,
      id_type: user.id_type,
      profession: user.profession,
      annual_income: user.annual_income
    };
    this.showEditUserModal = true;
  }

  updateUser(): void {
    if (!this.selectedUser) return;

    this.loading = true;
    this.adminService.updateUser(this.selectedUser.id, this.editUserForm).subscribe({
      next: (response) => {
        if (response.success) {
          this.showEditUserModal = false;
          this.loadUsers();
          this.error = '';
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors de la mise à jour de l\'utilisateur';
        console.error('Erreur:', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  openDeleteUserModal(user: User): void {
    this.selectedUser = user;
    this.showDeleteUserModal = true;
  }

  deleteUser(): void {
    if (!this.selectedUser) return;

    this.loading = true;
    this.adminService.deleteUser(this.selectedUser.id).subscribe({
      next: (response) => {
        if (response.success) {
          this.showDeleteUserModal = false;
          this.loadUsers();
          this.error = '';
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors de la suppression de l\'utilisateur';
        console.error('Erreur:', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  toggleUserStatus(user: User): void {
    this.loading = true;
    this.adminService.toggleUserStatus(user.id).subscribe({
      next: (response) => {
        if (response.success) {
          this.loadUsers();
          this.error = '';
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors de la modification du statut';
        console.error('Erreur:', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  // Logs système
  loadSystemLogs(): void {
    this.loading = true;
    this.adminService.getSystemLogs(this.logFilters).subscribe({
      next: (response) => {
        if (response.success) {
          this.systemLogs = response.data;
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des logs';
        console.error('Erreur:', err);
        this.loadMockSystemLogs();
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  loadMockSystemLogs(): void {
    this.systemLogs = [
      {
        id: 1,
        level: 'info',
        message: 'Application démarrée avec succès',
        context: { user_id: 1, ip: '192.168.1.1' },
        created_at: new Date().toISOString()
      },
      {
        id: 2,
        level: 'warning',
        message: 'Tentative de connexion échouée',
        context: { email: 'test@example.com', ip: '192.168.1.2' },
        created_at: new Date().toISOString()
      }
    ];
  }

  clearLogs(): void {
    if (confirm('Êtes-vous sûr de vouloir effacer tous les logs ?')) {
      this.loading = true;
      this.adminService.clearLogs().subscribe({
        next: (response) => {
          if (response.success) {
            this.loadSystemLogs();
            this.error = '';
          } else {
            this.error = response.message;
          }
        },
        error: (err) => {
          this.error = 'Erreur lors de l\'effacement des logs';
          console.error('Erreur:', err);
        },
        complete: () => {
          this.loading = false;
        }
      });
    }
  }

  // Sauvegardes
  loadBackups(): void {
    this.loading = true;
    this.adminService.getBackups().subscribe({
      next: (response) => {
        if (response.success) {
          this.backups = response.data;
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des sauvegardes';
        console.error('Erreur:', err);
        this.loadMockBackups();
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  loadMockBackups(): void {
    this.backups = [
      {
        id: 'backup_20240115_020000',
        filename: 'backup_20240115_020000.sql',
        size: '45.2 MB',
        created_at: '2024-01-15 02:00:00',
        status: 'completed'
      }
    ];
  }

  createBackup(): void {
    this.loading = true;
    this.adminService.createBackup().subscribe({
      next: (response) => {
        if (response.success) {
          this.loadBackups();
          this.error = '';
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors de la création de la sauvegarde';
        console.error('Erreur:', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  restoreBackup(backupId: string): void {
    if (confirm('Êtes-vous sûr de vouloir restaurer cette sauvegarde ?')) {
      this.loading = true;
      this.adminService.restoreBackup(backupId).subscribe({
        next: (response) => {
          if (response.success) {
            this.loadBackups();
            this.error = '';
          } else {
            this.error = response.message;
          }
        },
        error: (err) => {
          this.error = 'Erreur lors de la restauration de la sauvegarde';
          console.error('Erreur:', err);
        },
        complete: () => {
          this.loading = false;
        }
      });
    }
  }

  // Configuration
  loadSystemConfig(): void {
    this.loading = true;
    this.adminService.getSystemConfig().subscribe({
      next: (response) => {
        if (response.success) {
          this.systemConfig = response.data;
          this.configForm = { ...response.data };
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement de la configuration';
        console.error('Erreur:', err);
        this.loadMockSystemConfig();
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  loadMockSystemConfig(): void {
    this.systemConfig = {
      app_name: 'Assurance Auto',
      app_version: '1.0.0',
      maintenance_mode: false,
      max_file_size: '10M',
      session_timeout: 120,
      email_notifications: true
    };
    this.configForm = { ...this.systemConfig };
  }

  openConfigModal(): void {
    this.showConfigModal = true;
  }

  updateSystemConfig(): void {
    this.loading = true;
    this.adminService.updateSystemConfig(this.configForm).subscribe({
      next: (response) => {
        if (response.success) {
          this.showConfigModal = false;
          this.loadSystemConfig();
          this.error = '';
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors de la mise à jour de la configuration';
        console.error('Erreur:', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  // Maintenance
  putSystemInMaintenance(mode: boolean): void {
    const message = mode ? 'Maintenance en cours' : '';
    this.loading = true;
    this.adminService.putSystemInMaintenance(mode, message).subscribe({
      next: (response) => {
        if (response.success) {
          this.loadSystemConfig();
          this.error = '';
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors du changement de mode maintenance';
        console.error('Erreur:', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  clearCache(): void {
    this.loading = true;
    this.adminService.clearCache().subscribe({
      next: (response) => {
        if (response.success) {
          this.error = '';
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors de l\'effacement du cache';
        console.error('Erreur:', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  // Méthodes utilitaires
  getSystemHealthClass(health: string): string {
    const classes = {
      'excellent': 'health-excellent',
      'good': 'health-good',
      'warning': 'health-warning',
      'critical': 'health-critical'
    };
    return classes[health as keyof typeof classes] || 'health-good';
  }

  getSystemHealthText(health: string): string {
    const texts = {
      'excellent': 'Excellent',
      'good': 'Bon',
      'warning': 'Attention',
      'critical': 'Critique'
    };
    return texts[health as keyof typeof texts] || health;
  }

  getLogLevelClass(level: string): string {
    return this.adminService.getLogLevelClass(level);
  }

  getLogLevelText(level: string): string {
    return this.adminService.getLogLevelText(level);
  }

  formatDate(date: string): string {
    return this.adminService.formatDate(date);
  }

  formatDateTime(date: string): string {
    return this.adminService.formatDateTime(date);
  }

  formatCurrency(amount: number): string {
    return this.adminService.formatCurrency(amount);
  }

  // Fermeture des modals
  closeModals(): void {
    this.showUserDetails = false;
    this.showCreateUserModal = false;
    this.showEditUserModal = false;
    this.showDeleteUserModal = false;
    this.showConfigModal = false;
    this.selectedUser = null;
    this.createUserForm = {};
    this.editUserForm = {};
    this.error = '';
  }
}
