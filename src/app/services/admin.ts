import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AdminDashboardStats {
  total_users: number;
  total_contracts: number;
  total_sinistres: number;
  total_revenue: number;
  monthly_revenue: number;
  active_users: number;
  new_users_this_month: number;
  system_health: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postal_code: string;
  date_of_birth: string;
  gender: string;
  nationality: string;
  id_number: string;
  id_type: string;
  profession: string;
  annual_income: number;
  email_verified_at?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SystemLog {
  id: number;
  level: string;
  message: string;
  context: any;
  created_at: string;
}

export interface SystemStats {
  cpu_usage: number;
  memory_usage: number;
  disk_usage: number;
  active_connections: number;
  uptime: string;
  last_backup: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  error?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://localhost:8000/api';
  private headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  });

  constructor(private http: HttpClient) {}

  // Dashboard
  getDashboardStats(): Observable<ApiResponse<AdminDashboardStats>> {
    return this.http.get<ApiResponse<AdminDashboardStats>>(`${this.apiUrl}/admin/dashboard`, { headers: this.headers });
  }

  // Utilisateurs
  getAllUsers(filters?: any): Observable<ApiResponse<User[]>> {
    let url = `${this.apiUrl}/admin/users`;
    if (filters) {
      const params = new URLSearchParams();
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          params.append(key, filters[key]);
        }
      });
      url += `?${params.toString()}`;
    }
    return this.http.get<ApiResponse<User[]>>(url, { headers: this.headers });
  }

  getUserById(id: number): Observable<ApiResponse<User>> {
    return this.http.get<ApiResponse<User>>(`${this.apiUrl}/admin/users/${id}`, { headers: this.headers });
  }

  createUser(userData: any): Observable<ApiResponse<User>> {
    return this.http.post<ApiResponse<User>>(`${this.apiUrl}/admin/users`, userData, { headers: this.headers });
  }

  updateUser(id: number, userData: any): Observable<ApiResponse<User>> {
    return this.http.put<ApiResponse<User>>(`${this.apiUrl}/admin/users/${id}`, userData, { headers: this.headers });
  }

  deleteUser(id: number): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/admin/users/${id}`, { headers: this.headers });
  }

  toggleUserStatus(id: number): Observable<ApiResponse<any>> {
    return this.http.put<ApiResponse<any>>(`${this.apiUrl}/admin/users/${id}/toggle-status`, {}, { headers: this.headers });
  }

  // Rôles et permissions
  getRoles(): Observable<ApiResponse<any[]>> {
    return this.http.get<ApiResponse<any[]>>(`${this.apiUrl}/admin/roles`, { headers: this.headers });
  }

  getPermissions(): Observable<ApiResponse<any[]>> {
    return this.http.get<ApiResponse<any[]>>(`${this.apiUrl}/admin/permissions`, { headers: this.headers });
  }

  assignRole(userId: number, roleId: number): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/admin/users/${userId}/assign-role`, { role_id: roleId }, { headers: this.headers });
  }

  // Logs système
  getSystemLogs(filters?: any): Observable<ApiResponse<SystemLog[]>> {
    let url = `${this.apiUrl}/admin/logs`;
    if (filters) {
      const params = new URLSearchParams();
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          params.append(key, filters[key]);
        }
      });
      url += `?${params.toString()}`;
    }
    return this.http.get<ApiResponse<SystemLog[]>>(url, { headers: this.headers });
  }

  clearLogs(): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/admin/logs`, { headers: this.headers });
  }

  // Statistiques système
  getSystemStats(): Observable<ApiResponse<SystemStats>> {
    return this.http.get<ApiResponse<SystemStats>>(`${this.apiUrl}/admin/system-stats`, { headers: this.headers });
  }

  // Sauvegarde
  createBackup(): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/admin/backup`, {}, { headers: this.headers });
  }

  getBackups(): Observable<ApiResponse<any[]>> {
    return this.http.get<ApiResponse<any[]>>(`${this.apiUrl}/admin/backups`, { headers: this.headers });
  }

  restoreBackup(backupId: string): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/admin/backups/${backupId}/restore`, {}, { headers: this.headers });
  }

  // Configuration
  getSystemConfig(): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/admin/config`, { headers: this.headers });
  }

  updateSystemConfig(config: any): Observable<ApiResponse<any>> {
    return this.http.put<ApiResponse<any>>(`${this.apiUrl}/admin/config`, config, { headers: this.headers });
  }

  // Rapports
  generateReport(type: string, filters?: any): Observable<ApiResponse<any>> {
    let url = `${this.apiUrl}/admin/reports/${type}`;
    if (filters) {
      const params = new URLSearchParams();
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          params.append(key, filters[key]);
        }
      });
      url += `?${params.toString()}`;
    }
    return this.http.get<ApiResponse<any>>(url, { headers: this.headers });
  }

  // Maintenance
  putSystemInMaintenance(mode: boolean, message?: string): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/admin/maintenance`, { mode, message }, { headers: this.headers });
  }

  clearCache(): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/admin/cache/clear`, {}, { headers: this.headers });
  }

  // Méthodes utilitaires
  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('fr-FR');
  }

  formatDateTime(date: string): string {
    return new Date(date).toLocaleString('fr-FR');
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
  }

  getLogLevelClass(level: string): string {
    const classes = {
      'emergency': 'log-emergency',
      'alert': 'log-alert',
      'critical': 'log-critical',
      'error': 'log-error',
      'warning': 'log-warning',
      'notice': 'log-notice',
      'info': 'log-info',
      'debug': 'log-debug'
    };
    return classes[level as keyof typeof classes] || 'log-info';
  }

  getLogLevelText(level: string): string {
    const levels = {
      'emergency': 'Urgence',
      'alert': 'Alerte',
      'critical': 'Critique',
      'error': 'Erreur',
      'warning': 'Avertissement',
      'notice': 'Notice',
      'info': 'Information',
      'debug': 'Debug'
    };
    return levels[level as keyof typeof levels] || level;
  }
}
