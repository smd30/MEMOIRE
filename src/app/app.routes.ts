import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { VehiclesComponent } from './pages/vehicles/vehicles';
import { DevisComponent } from './pages/devis/devis';
import { ContratsComponent } from './pages/contrats/contrats';
import { SinistresComponent } from './pages/sinistres/sinistres';
import { GestionnaireComponent } from './pages/gestionnaire/gestionnaire';
import { AdminComponent } from './pages/admin/admin';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'vehicles', component: VehiclesComponent },
  { path: 'devis', component: DevisComponent },
  { path: 'contrats', component: ContratsComponent },
  { path: 'sinistres', component: SinistresComponent },
  { path: 'gestionnaire', component: GestionnaireComponent },
  { path: 'admin', component: AdminComponent },
  { path: '**', redirectTo: '' }
];
