import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface Vehicle {
  id?: number;
  user_id?: number;
  plate_number: string;
  brand: string;
  model: string;
  year: number;
  power_fiscal: number;
  category: string;
  sub_category?: string;
  fuel_type: string;
  color: string;
  mileage: number;
  additional_features?: any;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

@Injectable({
  providedIn: 'root'
})
export class VehicleService {
  private apiUrl = 'http://localhost:8000/api';
  private headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  });

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return token ? this.headers.set('Authorization', `Bearer ${token}`) : this.headers;
  }

  // Récupérer tous les véhicules de l'utilisateur
  getVehicles(): Observable<ApiResponse<Vehicle[]>> {
    return this.http.get<ApiResponse<Vehicle[]>>(`${this.apiUrl}/vehicles`, { headers: this.getAuthHeaders() });
  }

  // Récupérer un véhicule par ID
  getVehicle(id: number): Observable<ApiResponse<Vehicle>> {
    return this.http.get<ApiResponse<Vehicle>>(`${this.apiUrl}/vehicles/${id}`, { headers: this.getAuthHeaders() });
  }

  // Créer un nouveau véhicule
  createVehicle(vehicle: Vehicle): Observable<ApiResponse<Vehicle>> {
    return this.http.post<ApiResponse<Vehicle>>(`${this.apiUrl}/vehicles`, vehicle, { headers: this.getAuthHeaders() });
  }

  // Mettre à jour un véhicule
  updateVehicle(id: number, vehicle: Vehicle): Observable<ApiResponse<Vehicle>> {
    return this.http.put<ApiResponse<Vehicle>>(`${this.apiUrl}/vehicles/${id}`, vehicle, { headers: this.getAuthHeaders() });
  }

  // Supprimer un véhicule
  deleteVehicle(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/vehicles/${id}`, { headers: this.getAuthHeaders() });
  }
}
