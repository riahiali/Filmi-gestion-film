import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="stat-card">
      <div class="stat-icon" [style.background-color]="color + '15'" [style.color]="color">
        <i-lucide [name]="icon" [size]="24"></i-lucide>
      </div>
      <div class="stat-info">
        <p class="stat-label">{{ label }}</p>
        <h2 class="stat-value">{{ value }}</h2>
        <div class="stat-trend" *ngIf="trend !== undefined" [ngClass]="trend >= 0 ? 'up' : 'down'">
          <i-lucide [name]="trend >= 0 ? 'trending-up' : 'trending-down'" [size]="16"></i-lucide>
          <span>{{ trend >= 0 ? '+' : '' }}{{ trend }}%</span>
          <span class="trend-label">vs last month</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .stat-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 24px;
      display: flex;
      align-items: flex-start;
      gap: 20px;
      transition: all 0.2s ease;
    }

    .stat-card:hover {
      border-color: var(--primary);
    }

    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .stat-info {
      flex: 1;
    }

    .stat-label {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--text-muted);
      margin-bottom: 4px;
    }

    .stat-value {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--text);
      margin-bottom: 8px;
    }

    .stat-trend {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .stat-trend.up {
      color: var(--success);
    }

    .stat-trend.down {
      color: var(--danger);
    }

    .trend-label {
      color: var(--text-muted);
      font-weight: 400;
      margin-left: 4px;
    }
  `]
})
export class StatCardComponent {
  @Input() label: string = '';
  @Input() value: string | number = '';
  @Input() icon: string = 'activity';
  @Input() color: string = '#6366F1';
  @Input() trend?: number;
}
