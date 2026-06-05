import { Routes } from '@angular/router';
import { LoginComponent } from './login.component';
import { RegisterComponent } from './register.component';
import { DashboardComponent } from './dashboard.component';
import { FilmsComponent } from './films.component';
import { CategoriesComponent } from './categories.component';
import { SallesComponent } from './salles.component';
import { SeancesComponent } from './seances.component';
import { ReservationsComponent } from './reservations.component';
import { PaiementsComponent } from './paiements.component';
import { AuthGuard } from './auth.guard';
import { MainLayoutComponent } from './layout/main-layout.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'films', component: FilmsComponent },
      { path: 'categories', component: CategoriesComponent },
      { path: 'salles', component: SallesComponent },
      { path: 'seances', component: SeancesComponent },
      { path: 'reservations', component: ReservationsComponent },
      { path: 'paiements', component: PaiementsComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
