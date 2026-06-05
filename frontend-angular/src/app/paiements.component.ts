import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { CardComponent } from './shared/components/card.component';
import { PaiementService } from './services/data.services';
import { StatCardComponent } from './shared/components/stat-card.component';

@Component({
  selector: 'app-paiements',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule, CardComponent, StatCardComponent],
  template: `
    <div class="page-container">
      <header class="page-header">
        <div>
          <h1 class="page-title">Paiements</h1>
          <p class="page-subtitle">Analytique des revenus et historique des transactions.</p>
        </div>
        <button class="btn btn-primary" (click)="loadStats()">
          <i-lucide name="refresh-cw" [size]="18"></i-lucide>
          Actualiser
        </button>
      </header>

      <div class="stats-grid" *ngIf="stats">
        <app-stat-card label="Revenu Total" [value]="stats.totalRevenue + ' TND'" icon="credit-card" color="#22C55E"></app-stat-card>
        <app-stat-card label="Transactions" [value]="stats.totalTransactions" icon="activity" color="#6366F1"></app-stat-card>
        <app-stat-card label="Panier Moyen" value="15.5 TND" icon="shopping-bag" color="#F59E0B"></app-stat-card>
      </div>

      <div class="transactions-list">
        <app-card title="Dernières Transactions">
          <table class="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Réservation</th>
                <th>Montant</th>
                <th>Mode</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let p of paiements">
                <td>#{{ p.id }}</td>
                <td>#{{ p.reservationId }}</td>
                <td><span class="amount">{{ p.montant }} TND</span></td>
                <td>{{ p.modePaiement }}</td>
                <td>
                  <span class="status-badge" [ngClass]="p.statut?.toLowerCase()">
                    {{ p.statut }}
                  </span>
                </td>
                <td>
                  <button class="btn btn-secondary btn-sm" (click)="downloadInvoice(p.id)">
                    <i-lucide name="download" [size]="16"></i-lucide>
                    Facture
                  </button>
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

    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }

    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th { text-align: left; padding: 16px; font-size: 0.75rem; text-transform: uppercase; color: var(--text-muted); border-bottom: 1px solid var(--border); }
    .data-table td { padding: 16px; border-bottom: 1px solid var(--border); color: var(--text); }

    .amount { font-weight: 700; color: var(--text); }

    .status-badge { padding: 4px 10px; border-radius: 6px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; }
    .status-badge.valide { background: rgba(34, 197, 94, 0.1); color: var(--success); }
    .status-badge.echoue { background: rgba(239, 68, 68, 0.1); color: var(--danger); }

    .btn { display: flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 8px; font-weight: 600; font-size: 0.875rem; transition: all 0.2s; }
    .btn-primary { background: var(--primary); color: white; }
    .btn-secondary { background: var(--bg); border: 1px solid var(--border); color: var(--text); }
    .btn-sm { padding: 6px 10px; font-size: 0.75rem; }
  `]
})
export class PaiementsComponent implements OnInit {
  paiements: any[] = [];
  stats: any;

  constructor(private pService: PaiementService) {}

  ngOnInit() {
    this.load();
    this.loadStats();
  }

  load() {
    this.pService.getAll().subscribe((data: any[]) => this.paiements = data);
  }

  loadStats() {
    this.pService.getStatistics().subscribe((data: any) => this.stats = data);
  }

  downloadInvoice(id: number) {
    this.pService.getInvoice(id).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `facture_${id}.pdf`;
      a.click();
    });
  }
}
