import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

import { SidebarService } from '../services/sidebar.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, LucideAngularModule],
  template: `
    <aside class="sidebar" [class.collapsed]="sidebarService.isCollapsed()">
      <div class="sidebar-header">
        <div class="logo">
          <div class="logo-icon">F</div>
          <span class="logo-text" *ngIf="!sidebarService.isCollapsed()">Ciné Filmi</span>
        </div>
      </div>

      <nav class="sidebar-nav">
        <div class="nav-section">
          <p class="section-title" *ngIf="!sidebarService.isCollapsed()">Menu Principal</p>
          <ul class="nav-list">
            <li *ngFor="let item of mainNav">
              <a [routerLink]="item.route" routerLinkActive="active" class="nav-link" [title]="item.label">
                <i-lucide [name]="item.icon" [size]="20"></i-lucide>
                <span class="link-text" *ngIf="!sidebarService.isCollapsed()">{{ item.label }}</span>
              </a>
            </li>
          </ul>
        </div>

        <div class="nav-section">
          <p class="section-title" *ngIf="!sidebarService.isCollapsed()">Gestion</p>
          <ul class="nav-list">
            <li *ngFor="let item of managementNav">
              <a [routerLink]="item.route" routerLinkActive="active" class="nav-link" [title]="item.label">
                <i-lucide [name]="item.icon" [size]="20"></i-lucide>
                <span class="link-text" *ngIf="!sidebarService.isCollapsed()">{{ item.label }}</span>
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <div class="sidebar-footer">
        <button class="collapse-btn" (click)="sidebarService.toggle()">
          <i-lucide [name]="sidebarService.isCollapsed() ? 'chevron-right' : 'chevron-left'" [size]="20"></i-lucide>
        </button>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 260px;
      height: 100vh;
      background: var(--card);
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: fixed;
      left: 0;
      top: 0;
      z-index: 100;
    }

    .sidebar.collapsed {
      width: 80px;
    }

    .sidebar-header {
      padding: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .logo-icon {
      width: 32px;
      height: 32px;
      background: var(--primary);
      color: white;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 1.25rem;
    }

    .logo-text {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text);
      white-space: nowrap;
    }

    .sidebar-nav {
      flex: 1;
      padding: 0 16px;
      overflow-y: auto;
    }

    .nav-section {
      margin-bottom: 24px;
    }

    .section-title {
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      color: var(--text-muted);
      margin-bottom: 12px;
      padding-left: 12px;
    }

    .nav-list {
      list-style: none;
    }

    .nav-link {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      border-radius: 8px;
      color: var(--text-muted);
      transition: all 0.2s ease;
      margin-bottom: 4px;
    }

    .nav-link:hover {
      background: rgba(99, 102, 241, 0.1);
      color: var(--primary);
    }

    .nav-link.active {
      background: var(--primary);
      color: white;
    }

    .link-text {
      font-weight: 500;
      white-space: nowrap;
    }

    .sidebar-footer {
      padding: 16px;
      border-top: 1px solid var(--border);
      display: flex;
      justify-content: center;
    }

    .collapse-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-muted);
      transition: background 0.2s ease;
    }

    .collapse-btn:hover {
      background: rgba(0,0,0,0.05);
      color: var(--text);
    }
  `]
})
export class SidebarComponent {
  constructor(public sidebarService: SidebarService) {}

  mainNav: NavItem[] = [
    { label: 'Tableau de bord', icon: 'layout-dashboard', route: '/dashboard' },
    { label: 'Analytiques', icon: 'bar-chart-3', route: '/analytics' },
  ];

  managementNav: NavItem[] = [
    { label: 'Films', icon: 'film', route: '/films' },
    { label: 'Catégories', icon: 'tags', route: '/categories' },
    { label: 'Salles', icon: 'clapperboard', route: '/salles' },
    { label: 'Séances', icon: 'calendar', route: '/seances' },
    { label: 'Réservations', icon: 'ticket', route: '/reservations' },
    { label: 'Paiements', icon: 'credit-card', route: '/paiements' },
  ];
}
