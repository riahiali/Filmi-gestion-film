import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { CardComponent } from './shared/components/card.component';
import { SeanceService, SalleService } from './services/data.services';
import { FilmService } from './services/film.service';

@Component({
  selector: 'app-seances',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule, CardComponent],
  template: `
    <div class="page-container">
      <header class="page-header">
        <div>
          <h1 class="page-title">Séances</h1>
          <p class="page-subtitle">Planifiez et gérez les horaires de projection.</p>
        </div>
        <button class="btn btn-primary" (click)="openCreateModal()">
          <i-lucide name="plus" [size]="18"></i-lucide>
          Nouvelle Séance
        </button>
      </header>

      <div class="seances-list">
        <app-card>
          <table class="data-table">
            <thead>
              <tr>
                <th>Date & Heure</th>
                <th>Film</th>
                <th>Salle</th>
                <th>Prix</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let seance of seances">
                <td>
                  <div class="date-cell">
                    <span class="hour">{{ seance.dateHeure | date:'HH:mm' }}</span>
                    <span class="date">{{ seance.dateHeure | date:'dd MMM yyyy' }}</span>
                  </div>
                </td>
                <td>
                  <div class="film-info">
                    <span class="film-name">Film #{{ seance.filmId }}</span>
                  </div>
                </td>
                <td>
                  <div class="salle-info">
                    <i-lucide name="clapperboard" [size]="14"></i-lucide>
                    <span>Salle #{{ seance.salleId }}</span>
                  </div>
                </td>
                <td>
                  <span class="price-badge">{{ seance.prix }} TND</span>
                </td>
                <td>
                  <div class="actions-cell">
                    <button class="icon-btn" (click)="editSeance(seance)"><i-lucide name="edit" [size]="16"></i-lucide></button>
                    <button class="icon-btn danger" (click)="deleteSeance(seance.id)"><i-lucide name="trash-2" [size]="16"></i-lucide></button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </app-card>
      </div>
    </div>

    <!-- Modal simplified -->
    <div class="modal-backdrop" *ngIf="showModal">
      <div class="modal-content">
        <header class="modal-header">
          <h2>{{ editing ? 'Modifier' : 'Planifier' }} Séance</h2>
          <button (click)="showModal = false"><i-lucide name="x" [size]="20"></i-lucide></button>
        </header>
        <div class="modal-body">
          <div class="form-grid">
            <div class="form-group full-width">
              <label>Film</label>
              <select [(ngModel)]="currentSeance.filmId">
                <option *ngFor="let film of films" [value]="film.id">{{ film.titre }}</option>
              </select>
            </div>
            <div class="form-group">
              <label>Salle</label>
              <select [(ngModel)]="currentSeance.salleId">
                <option *ngFor="let salle of salles" [value]="salle.id">{{ salle.nom }}</option>
              </select>
            </div>
            <div class="form-group">
              <label>Prix (TND)</label>
              <input type="number" [(ngModel)]="currentSeance.prix">
            </div>
            <div class="form-group full-width">
              <label>Date et Heure</label>
              <input type="datetime-local" [(ngModel)]="currentSeance.dateHeure">
            </div>
          </div>
        </div>
        <footer class="modal-footer">
          <button class="btn btn-secondary" (click)="showModal = false">Annuler</button>
          <button class="btn btn-primary" (click)="saveSeance()">Enregistrer</button>
        </footer>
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

    .date-cell { display: flex; flex-direction: column; }
    .hour { font-weight: 700; color: var(--text); }
    .date { font-size: 0.75rem; color: var(--text-muted); }

    .film-name { font-weight: 600; color: var(--text); }
    .salle-info { display: flex; align-items: center; gap: 8px; font-size: 0.875rem; color: var(--text-muted); }

    .price-badge { background: rgba(34, 197, 94, 0.1); color: var(--success); padding: 4px 10px; border-radius: 6px; font-weight: 700; font-size: 0.875rem; }

    .actions-cell { display: flex; gap: 8px; }
    .icon-btn { width: 32px; height: 32px; border-radius: 6px; display: flex; align-items: center; justify-content: center; color: var(--text-muted); transition: all 0.2s; }
    .icon-btn:hover { background: rgba(99, 102, 241, 0.1); color: var(--primary); }
    .icon-btn.danger:hover { background: rgba(239, 68, 68, 0.1); color: var(--danger); }

    .btn { display: flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 8px; font-weight: 600; font-size: 0.875rem; transition: all 0.2s; }
    .btn-primary { background: var(--primary); color: white; }
    .btn-secondary { background: var(--bg); border: 1px solid var(--border); color: var(--text); }

    /* Modal */
    .modal-backdrop { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; z-index: 1000; }
    .modal-content { background: var(--card); width: 100%; max-width: 500px; border-radius: 16px; border: 1px solid var(--border); display: flex; flex-direction: column; }
    .modal-header { padding: 20px 24px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
    .modal-body { padding: 24px; }
    .modal-footer { padding: 16px 24px; border-top: 1px solid var(--border); display: flex; justify-content: flex-end; gap: 12px; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .full-width { grid-column: span 2; }
    .form-group { display: flex; flex-direction: column; gap: 8px; }
    .form-group label { font-size: 0.875rem; font-weight: 600; color: var(--text); }
    .form-group input, .form-group select { background: var(--bg); border: 1px solid var(--border); border-radius: 8px; padding: 10px 12px; color: var(--text); outline: none; }
  `]
})
export class SeancesComponent implements OnInit {
  seances: any[] = [];
  films: any[] = [];
  salles: any[] = [];
  showModal = false;
  editing = false;
  currentSeance: any = {};

  constructor(
    private seanceService: SeanceService,
    private filmService: FilmService,
    private salleService: SalleService
  ) {}

  ngOnInit() { 
    this.load();
    this.filmService.getAll().subscribe((data: any[]) => this.films = data);
    this.salleService.getAll().subscribe((data: any[]) => this.salles = data);
  }

  load() {
    this.seanceService.getAll().subscribe((data: any[]) => this.seances = data);
  }

  openCreateModal() {
    this.currentSeance = { prix: 10 };
    this.editing = false;
    this.showModal = true;
  }

  editSeance(seance: any) {
    this.currentSeance = { ...seance };
    this.editing = true;
    this.showModal = true;
  }

  saveSeance() {
    if (this.editing) {
      this.seanceService.update(this.currentSeance.id, this.currentSeance).subscribe(() => {
        this.showModal = false;
        this.load();
      });
    } else {
      this.seanceService.create(this.currentSeance).subscribe(() => {
        this.showModal = false;
        this.load();
      });
    }
  }

  deleteSeance(id: number) {
    if (confirm('Supprimer cette séance ?')) {
      this.seanceService.delete(id).subscribe(() => this.load());
    }
  }
}
