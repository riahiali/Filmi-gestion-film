import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { ThemeService } from '../services/theme.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <header class="navbar">
      <div class="search-bar">
        <i-lucide name="search" [size]="18"></i-lucide>
        <input type="text" placeholder="Rechercher partout...">
      </div>

      <div class="actions">
        <button class="icon-btn" (click)="themeService.toggleTheme()">
          <i-lucide [name]="themeService.isDarkMode() ? 'sun' : 'moon'" [size]="20"></i-lucide>
        </button>
        
        <button class="icon-btn">
          <i-lucide name="bell" [size]="20"></i-lucide>
          <span class="badge">3</span>
        </button>

        <div class="user-profile">
          <div class="avatar">AD</div>
          <div class="user-info">
            <p class="name">Admin User</p>
            <p class="role">Administrateur</p>
          </div>
          <i-lucide name="chevron-down" [size]="16"></i-lucide>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .navbar {
      height: 72px;
      background: var(--bg);
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      position: sticky;
      top: 0;
      z-index: 90;
    }

    .search-bar {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 8px 12px;
      display: flex;
      align-items: center;
      gap: 10px;
      width: 400px;
      color: var(--text-muted);
    }

    .search-bar input {
      background: none;
      border: none;
      color: var(--text);
      width: 100%;
      outline: none;
      font-size: 0.875rem;
    }

    .actions {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .icon-btn {
      width: 40px;
      height: 40px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-muted);
      position: relative;
      transition: all 0.2s ease;
    }

    .icon-btn:hover {
      background: rgba(0,0,0,0.05);
      color: var(--text);
    }

    .badge {
      position: absolute;
      top: 8px;
      right: 8px;
      width: 8px;
      height: 8px;
      background: var(--danger);
      border-radius: 50%;
      border: 2px solid var(--bg);
    }

    .user-profile {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 6px 12px;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.2s ease;
    }

    .user-profile:hover {
      background: rgba(0,0,0,0.05);
    }

    .avatar {
      width: 36px;
      height: 36px;
      background: var(--primary);
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 0.875rem;
    }

    .user-info {
      display: flex;
      flex-direction: column;
    }

    .name {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--text);
    }

    .role {
      font-size: 0.75rem;
      color: var(--text-muted);
    }
  `]
})
export class NavbarComponent {
  constructor(public themeService: ThemeService) {}
}
