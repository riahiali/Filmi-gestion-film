import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatCardComponent } from './shared/components/stat-card.component';
import { CardComponent } from './shared/components/card.component';
import { LucideAngularModule } from 'lucide-angular';
import { NgxChartsModule, Color, ScaleType } from '@swimlane/ngx-charts';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, StatCardComponent, CardComponent, LucideAngularModule, NgxChartsModule],
  template: `
    <div class="dashboard-container">
      <header class="page-header">
        <div>
          <h1 class="page-title">Tableau de Bord</h1>
          <p class="page-subtitle">Bienvenue, voici un aperçu de votre cinéma aujourd'hui.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-secondary">
            <i-lucide name="download" [size]="18"></i-lucide>
            Exporter le rapport
          </button>
          <button class="btn btn-primary">
            <i-lucide name="plus" [size]="18"></i-lucide>
            Nouvelle Séance
          </button>
        </div>
      </header>

      <div class="stats-grid">
        <app-stat-card label="Films Totaux" value="124" icon="film" color="#6366F1" [trend]="12"></app-stat-card>
        <app-stat-card label="Réservations" value="1,482" icon="ticket" color="#8B5CF6" [trend]="8"></app-stat-card>
        <app-stat-card label="Revenu Total" value="12,850 TND" icon="credit-card" color="#22C55E" [trend]="15"></app-stat-card>
        <app-stat-card label="Taux d'occupation" value="78%" icon="users" color="#F59E0B" [trend]="-2"></app-stat-card>
      </div>

      <div class="charts-grid">
        <app-card title="Tendance des Revenus" subtitle="Revenu mensuel sur les 6 derniers mois">
          <div class="chart-container">
            <ngx-charts-area-chart
              [results]="revenueData"
              [scheme]="chartScheme"
              [xAxis]="true"
              [yAxis]="true"
              [showXAxisLabel]="false"
              [showYAxisLabel]="false"
              [gradient]="true">
            </ngx-charts-area-chart>
          </div>
        </app-card>

        <app-card title="Films les plus Populaires" subtitle="Basé sur le nombre de réservations">
          <div class="popular-films">
            <div class="film-item" *ngFor="let film of popularFilms">
              <div class="film-poster"></div>
              <div class="film-info">
                <p class="film-name">{{ film.name }}</p>
                <p class="film-meta">{{ film.reservations }} réservations</p>
              </div>
              <div class="film-progress">
                <div class="progress-bar">
                  <div class="progress-fill" [style.width.%]="film.percent"></div>
                </div>
              </div>
            </div>
          </div>
        </app-card>
      </div>

      <div class="bottom-grid">
        <app-card title="Séances à Venir" subtitle="Prochaines 24 heures">
          <div class="upcoming-sessions">
            <div class="session-item" *ngFor="let session of upcomingSessions">
              <div class="session-time">
                <span class="hour">{{ session.time }}</span>
                <span class="date">{{ session.date }}</span>
              </div>
              <div class="session-details">
                <p class="session-film">{{ session.film }}</p>
                <p class="session-salle">{{ session.salle }} • {{ session.seats }} places restantes</p>
              </div>
              <span class="status-badge" [ngClass]="session.status">{{ session.statusLabel }}</span>
            </div>
          </div>
        </app-card>

        <app-card title="Activité Récente">
          <div class="activity-feed">
            <div class="activity-item" *ngFor="let activity of recentActivity">
              <div class="activity-icon" [ngClass]="activity.type">
                <i-lucide [name]="activity.icon" [size]="16"></i-lucide>
              </div>
              <div class="activity-content">
                <p class="activity-text">
                  <span class="user">{{ activity.user }}</span> {{ activity.action }}
                </p>
                <p class="activity-time">{{ activity.time }}</p>
              </div>
            </div>
          </div>
        </app-card>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      display: flex;
      flex-direction: column;
      gap: 32px;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .page-title {
      font-size: 1.875rem;
      font-weight: 700;
      color: var(--text);
    }

    .page-subtitle {
      color: var(--text-muted);
      margin-top: 4px;
    }

    .header-actions {
      display: flex;
      gap: 12px;
    }

    .btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      border-radius: 8px;
      font-weight: 600;
      font-size: 0.875rem;
      transition: all 0.2s ease;
    }

    .btn-primary {
      background: var(--primary);
      color: white;
    }

    .btn-primary:hover {
      background: var(--primary-hover);
    }

    .btn-secondary {
      background: var(--card);
      border: 1px solid var(--border);
      color: var(--text);
    }

    .btn-secondary:hover {
      background: rgba(0,0,0,0.02);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 24px;
    }

    .charts-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 24px;
    }

    .chart-container {
      height: 300px;
      width: 100%;
    }

    .popular-films {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .film-item {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .film-poster {
      width: 40px;
      height: 56px;
      background: var(--border);
      border-radius: 4px;
    }

    .film-info {
      flex: 1;
    }

    .film-name {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--text);
    }

    .film-meta {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .film-progress {
      width: 80px;
    }

    .progress-bar {
      height: 6px;
      background: var(--border);
      border-radius: 3px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: var(--primary);
      border-radius: 3px;
    }

    .bottom-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }

    .upcoming-sessions {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .session-item {
      display: flex;
      align-items: center;
      gap: 16px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--border);
    }

    .session-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    .session-time {
      display: flex;
      flex-direction: column;
      align-items: center;
      min-width: 60px;
    }

    .hour {
      font-weight: 700;
      color: var(--text);
    }

    .date {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .session-details {
      flex: 1;
    }

    .session-film {
      font-weight: 600;
      color: var(--text);
    }

    .session-salle {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .status-badge {
      padding: 4px 8px;
      border-radius: 6px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .status-badge.confirmed { background: rgba(34, 197, 94, 0.1); color: var(--success); }
    .status-badge.pending { background: rgba(245, 158, 11, 0.1); color: var(--warning); }

    .activity-feed {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .activity-item {
      display: flex;
      gap: 12px;
    }

    .activity-icon {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .activity-icon.reservation { background: rgba(99, 102, 241, 0.1); color: var(--primary); }
    .activity-icon.payment { background: rgba(34, 197, 94, 0.1); color: var(--success); }

    .activity-content {
      flex: 1;
    }

    .activity-text {
      font-size: 0.875rem;
      color: var(--text);
    }

    .activity-text .user {
      font-weight: 600;
    }

    .activity-time {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    @media (max-width: 1024px) {
      .charts-grid, .bottom-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  revenueData = [
    {
      name: 'Revenu',
      series: [
        { name: 'Jan', value: 4000 },
        { name: 'Fév', value: 4500 },
        { name: 'Mar', value: 3800 },
        { name: 'Avr', value: 5200 },
        { name: 'Mai', value: 4800 },
        { name: 'Juin', value: 6100 }
      ]
    }
  ];

  popularFilms = [
    { name: 'Interstellar', reservations: 450, percent: 85 },
    { name: 'The Dark Knight', reservations: 380, percent: 72 },
    { name: 'Inception', reservations: 320, percent: 60 },
    { name: 'Oppenheimer', reservations: 290, percent: 55 }
  ];

  upcomingSessions = [
    { time: '18:30', date: 'Aujourd\'hui', film: 'Interstellar', salle: 'Salle IMAX', seats: 12, status: 'confirmed', statusLabel: 'Confirmé' },
    { time: '20:45', date: 'Aujourd\'hui', film: 'Inception', salle: 'Salle 4', seats: 45, status: 'pending', statusLabel: 'Remplissage' },
    { time: '22:15', date: 'Aujourd\'hui', film: 'The Dark Knight', salle: 'Salle 2', seats: 5, status: 'confirmed', statusLabel: 'Quasi complet' }
  ];

  recentActivity = [
    { user: 'Ahmed Ben Ali', action: 'a réservé 3 places pour Interstellar', time: 'Il y a 5 min', type: 'reservation', icon: 'ticket' },
    { user: 'Sarah Mansour', action: 'a effectué un paiement de 45 TND', time: 'Il y a 12 min', type: 'payment', icon: 'credit-card' },
    { user: 'Admin', action: 'a ajouté un nouveau film: Dune Part II', time: 'Il y a 45 min', type: 'reservation', icon: 'plus' }
  ];

  chartScheme: any = {
    domain: ['#6366F1', '#8B5CF6', '#22C55E', '#F59E0B']
  };

  ngOnInit() {
    // Initializations
  }
}
