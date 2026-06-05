import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { CardComponent } from './shared/components/card.component';
import { ReservationService } from './services/data.services';

@Component({
  selector: 'app-reservations',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule, CardComponent],
  template: `
    <div class="page-container">
      <header class="page-header">
        <div>
          <h1 class="page-title">Réservations</h1>
          <p class="page-subtitle">Suivi et gestion des réservations spectateurs.</p>
        </div>
      </header>

      <div class="reservations-list">
        <app-card>
          <table class="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Spectateur</th>
                <th>Séance</th>
                <th>Places</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let res of reservations">
                <td>#{{ res.id }}</td>
                <td>
                  <div class="user-cell">
                    <div class="avatar-mini">{{ res.spectateurId }}</div>
                    <span>Spectateur #{{ res.spectateurId }}</span>
                  </div>
                </td>
                <td>Séance #{{ res.seanceId }}</td>
                <td><span class="seats-count">{{ res.nombrePlaces }}</span></td>
                <td>
                  <span class="status-badge" [ngClass]="res.statut?.toLowerCase() || 'pending'">
                    {{ res.statut || 'EN ATTENTE' }}
                  </span>
                </td>
                <td>
                  <div class="actions-cell">
                    <button class="btn btn-icon-only" (click)="confirmReservation(res.id)" *ngIf="res.statut !== 'CONFIRME'">
                      <i-lucide name="check-circle" [size]="18"></i-lucide>
                    </button>
                    <button class="btn btn-icon-only danger" (click)="deleteReservation(res.id)">
                      <i-lucide name="trash-2" [size]="18"></i-lucide>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </app-card>
      </div>
    </div>
  `,
  styles: [`
    .page-container { display: flex; flex-direction: column; gap: 32px; }
    .page-header { display: flex; justify-content: space-between; align-items: center; }
    .page-title { font-size: 1.875rem; font-weight: 700; color: var(--text); }
    .page-subtitle { color: var(--text-muted); }

    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th { text-align: left; padding: 16px; font-size: 0.75rem; text-transform: uppercase; color: var(--text-muted); border-bottom: 1px solid var(--border); }
    .data-table td { padding: 16px; border-bottom: 1px solid var(--border); color: var(--text); }

    .user-cell { display: flex; align-items: center; gap: 10px; }
    .avatar-mini { width: 28px; height: 28px; background: var(--primary); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700; }

    .seats-count { font-weight: 700; background: var(--bg); padding: 4px 8px; border-radius: 4px; }

    .status-badge { padding: 4px 10px; border-radius: 6px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; }
    .status-badge.confirme { background: rgba(34, 197, 94, 0.1); color: var(--success); }
    .status-badge.pending { background: rgba(245, 158, 11, 0.1); color: var(--warning); }
    .status-badge.annule { background: rgba(239, 68, 68, 0.1); color: var(--danger); }

    .actions-cell { display: flex; gap: 8px; }
    .btn-icon-only { width: 36px; height: 36px; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: var(--text-muted); transition: all 0.2s; }
    .btn-icon-only:hover { background: rgba(34, 197, 94, 0.1); color: var(--success); }
    .btn-icon-only.danger:hover { background: rgba(239, 68, 68, 0.1); color: var(--danger); }
  `]
})
export class ReservationsComponent implements OnInit {
  reservations: any[] = [];

  constructor(private resService: ReservationService) {}

  ngOnInit() { this.load(); }

  load() {
    this.resService.getAll().subscribe((data: any[]) => this.reservations = data);
  }

  confirmReservation(id: number) {
    this.resService.confirm(id).subscribe(() => this.load());
  }

  deleteReservation(id: number) {
    if (confirm('Supprimer cette réservation ?')) {
      this.resService.delete(id).subscribe(() => this.load());
    }
  }
}
