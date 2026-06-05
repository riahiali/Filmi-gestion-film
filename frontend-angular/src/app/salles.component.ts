import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { CardComponent } from './shared/components/card.component';
import { SalleService } from './services/data.services';

@Component({
  selector: 'app-salles',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule, CardComponent],
  template: `
    <div class="page-container">
      <header class="page-header">
        <div>
          <h1 class="page-title">Salles</h1>
          <p class="page-subtitle">Gérez vos salles de projection et leur configuration.</p>
        </div>
        <button class="btn btn-primary" (click)="openCreateModal()">
          <i-lucide name="plus" [size]="18"></i-lucide>
          Nouvelle Salle
        </button>
      </header>

      <div class="salles-grid">
        <div class="salle-card-wrapper" *ngFor="let salle of salles">
          <app-card>
            <div class="salle-header">
              <div class="salle-icon">
                <i-lucide name="clapperboard" [size]="24"></i-lucide>
              </div>
              <span class="status-badge" [ngClass]="salle.statut.toLowerCase()">{{ salle.statut }}</span>
            </div>
            <h3 class="salle-name">{{ salle.nom }}</h3>
            <p class="salle-type">{{ salle.typeSalle }}</p>
            
            <div class="salle-stats">
              <div class="capacity-info">
                <div class="info-label">Capacité</div>
                <div class="info-value">{{ salle.capacite }} places</div>
              </div>
              <div class="occupancy-info">
                <div class="info-label">Occupation</div>
                <div class="progress-bar">
                  <div class="progress-fill" [style.width.%]="75"></div>
                </div>
              </div>
            </div>

            <div footer class="card-footer-actions">
              <button class="icon-btn" (click)="editSalle(salle)"><i-lucide name="edit" [size]="18"></i-lucide></button>
              <button class="icon-btn danger" (click)="deleteSalle(salle.id)"><i-lucide name="trash-2" [size]="18"></i-lucide></button>
            </div>
          </app-card>
        </div>
      </div>
    </div>

    <!-- Modal simplified -->
    <div class="modal-backdrop" *ngIf="showModal">
      <div class="modal-content">
        <header class="modal-header">
          <h2>{{ editing ? 'Modifier' : 'Ajouter' }} Salle</h2>
          <button (click)="showModal = false"><i-lucide name="x" [size]="20"></i-lucide></button>
        </header>
        <div class="modal-body">
          <div class="form-grid">
            <div class="form-group">
              <label>Nom</label>
              <input type="text" [(ngModel)]="currentSalle.nom">
            </div>
            <div class="form-group">
              <label>Capacité</label>
              <input type="number" [(ngModel)]="currentSalle.capacite">
            </div>
            <div class="form-group">
              <label>Type</label>
              <select [(ngModel)]="currentSalle.typeSalle">
                <option value="IMAX">IMAX</option>
                <option value="2D">Standard 2D</option>
                <option value="3D">Standard 3D</option>
                <option value="VIP">VIP</option>
              </select>
            </div>
            <div class="form-group">
              <label>Statut</label>
              <select [(ngModel)]="currentSalle.statut">
                <option value="AVAILABLE">Disponible</option>
                <option value="MAINTENANCE">Maintenance</option>
                <option value="OCCUPIED">Occupée</option>
              </select>
            </div>
          </div>
        </div>
        <footer class="modal-footer">
          <button class="btn btn-secondary" (click)="showModal = false">Annuler</button>
          <button class="btn btn-primary" (click)="saveSalle()">Enregistrer</button>
        </footer>
      </div>
    </div>
  `,
  styles: [`
    .page-container { display: flex; flex-direction: column; gap: 32px; }
    .page-header { display: flex; justify-content: space-between; align-items: center; }
    .page-title { font-size: 1.875rem; font-weight: 700; color: var(--text); }
    .page-subtitle { color: var(--text-muted); }

    .salles-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 24px;
    }

    .salle-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; }
    .salle-icon { width: 48px; height: 48px; background: rgba(99, 102, 241, 0.1); color: var(--primary); border-radius: 12px; display: flex; align-items: center; justify-content: center; }
    
    .status-badge { padding: 4px 10px; border-radius: 6px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; }
    .status-badge.available { background: rgba(34, 197, 94, 0.1); color: var(--success); }
    .status-badge.maintenance { background: rgba(239, 68, 68, 0.1); color: var(--danger); }
    .status-badge.occupied { background: rgba(245, 158, 11, 0.1); color: var(--warning); }

    .salle-name { font-size: 1.25rem; font-weight: 700; color: var(--text); margin-bottom: 4px; }
    .salle-type { font-size: 0.875rem; color: var(--text-muted); margin-bottom: 24px; }

    .salle-stats { display: flex; flex-direction: column; gap: 16px; margin-bottom: 8px; }
    .info-label { font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; font-weight: 600; margin-bottom: 4px; }
    .info-value { font-weight: 600; color: var(--text); }

    .progress-bar { height: 6px; background: var(--bg); border-radius: 3px; overflow: hidden; margin-top: 8px; }
    .progress-fill { height: 100%; background: var(--primary); border-radius: 3px; }

    .card-footer-actions { display: flex; justify-content: flex-end; gap: 12px; width: 100%; }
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
    .form-group { display: flex; flex-direction: column; gap: 8px; }
    .form-group label { font-size: 0.875rem; font-weight: 600; color: var(--text); }
    .form-group input, .form-group select { background: var(--bg); border: 1px solid var(--border); border-radius: 8px; padding: 10px 12px; color: var(--text); outline: none; }
  `]
})
export class SallesComponent implements OnInit {
  salles: any[] = [];
  showModal = false;
  editing = false;
  currentSalle: any = {};

  constructor(private salleService: SalleService) {}

  ngOnInit() { this.load(); }

  load() {
    this.salleService.getAll().subscribe((data: any[]) => this.salles = data);
  }

  openCreateModal() {
    this.currentSalle = { statut: 'AVAILABLE', typeSalle: '2D' };
    this.editing = false;
    this.showModal = true;
  }

  editSalle(salle: any) {
    this.currentSalle = { ...salle };
    this.editing = true;
    this.showModal = true;
  }

  saveSalle() {
    if (this.editing) {
      this.salleService.update(this.currentSalle.id, this.currentSalle).subscribe(() => {
        this.showModal = false;
        this.load();
      });
    } else {
      this.salleService.create(this.currentSalle).subscribe(() => {
        this.showModal = false;
        this.load();
      });
    }
  }

  deleteSalle(id: number) {
    if (confirm('Supprimer cette salle ?')) {
      this.salleService.delete(id).subscribe(() => this.load());
    }
  }
}
