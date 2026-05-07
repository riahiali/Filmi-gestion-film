import { Component } from '@angular/core';
import { ReservationComponent } from './reservation/reservation.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReservationComponent],
  template: `
    <div style="padding: 30px; font-family: Arial, sans-serif;">
      <h1 style="color: #2c3e50;">Ciné Filmi - Gestion des Réservations</h1>
      <app-reservation></app-reservation>
    </div>
  `
})
export class AppComponent { title = 'frontend-angular'; }