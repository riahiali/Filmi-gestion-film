import { Component, OnInit } from '@angular/core';
import { FilmService, CategoryService } from './services/data.services';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { CardComponent } from './shared/components/card.component';

@Component({
  selector: 'app-films',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule, CardComponent],
  template: `
    <div class="films-container">
      <header class="page-header">
        <div>
          <h1 class="page-title">Films</h1>
          <p class="page-subtitle">Gérez votre catalogue de films et les détails de production.</p>
        </div>
        <button class="btn btn-primary" (click)="openCreateModal()">
          <i-lucide name="plus" [size]="18"></i-lucide>
          Ajouter un Film
        </button>
      </header>

      <div class="filters-bar">
        <div class="search-input">
          <i-lucide name="search" [size]="18"></i-lucide>
          <input type="text" [(ngModel)]="searchQuery" (input)="filterFilms()" placeholder="Rechercher un film...">
        </div>
        <div class="filter-group">
          <select [(ngModel)]="selectedCategory" (change)="filterFilms()">
            <option value="">Toutes les catégories</option>
            <option *ngFor="let cat of categories" [value]="cat.id">{{ cat.nom }}</option>
          </select>
          <div class="view-toggle">
            <button [class.active]="viewMode === 'grid'" (click)="viewMode = 'grid'">
              <i-lucide name="grid" [size]="18"></i-lucide>
            </button>
            <button [class.active]="viewMode === 'list'" (click)="viewMode = 'list'">
              <i-lucide name="list" [size]="18"></i-lucide>
            </button>
          </div>
        </div>
      </div>

      <div class="films-grid" *ngIf="viewMode === 'grid'">
        <div class="film-card-wrapper" *ngFor="let film of filteredFilms">
          <app-card customClass="film-card">
            <div class="film-poster">
              <img [src]="film.affiche || 'assets/placeholder-poster.jpg'" [alt]="film.titre">
              <div class="film-overlay">
                <button class="icon-btn" (click)="editFilm(film)"><i-lucide name="edit" [size]="18"></i-lucide></button>
                <button class="icon-btn danger" (click)="deleteFilm(film.id)"><i-lucide name="trash-2" [size]="18"></i-lucide></button>
              </div>
              <span class="category-tag">{{ film.categorieId }}</span>
            </div>
            <div class="film-content">
              <h3 class="film-title">{{ film.titre }}</h3>
              <p class="film-description">{{ film.description | slice:0:80 }}...</p>
              <div class="film-footer">
                <span class="duration">
                  <i-lucide name="clock" [size]="14"></i-lucide>
                  {{ film.duree }} min
                </span>
                <span class="rating">
                  <i-lucide name="star" [size]="14"></i-lucide>
                  {{ film.noteMoyenne || 'N/A' }}
                </span>
              </div>
            </div>
          </app-card>
        </div>
      </div>

      <div class="films-list" *ngIf="viewMode === 'list'">
        <app-card>
          <table class="data-table">
            <thead>
              <tr>
                <th>Film</th>
                <th>Catégorie</th>
                <th>Durée</th>
                <th>Note</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let film of filteredFilms">
                <td>
                  <div class="film-cell">
                    <div class="film-mini-poster"></div>
                    <div>
                      <p class="cell-title">{{ film.titre }}</p>
                      <p class="cell-subtitle">{{ film.dateSortie | date }}</p>
                    </div>
                  </div>
                </td>
                <td>{{ film.categorieId }}</td>
                <td>{{ film.duree }} min</td>
                <td>
                  <div class="rating-cell">
                    <i-lucide name="star" [size]="14"></i-lucide>
                    {{ film.noteMoyenne || 'N/A' }}
                  </div>
                </td>
                <td>
                  <div class="actions-cell">
                    <button class="icon-btn" (click)="editFilm(film)"><i-lucide name="edit" [size]="16"></i-lucide></button>
                    <button class="icon-btn danger" (click)="deleteFilm(film.id)"><i-lucide name="trash-2" [size]="16"></i-lucide></button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </app-card>
      </div>
    </div>

    <!-- Modal simple (Normalement dans un composant séparé) -->
    <div class="modal-backdrop" *ngIf="showModal">
      <div class="modal-content">
        <header class="modal-header">
          <h2>{{ editingFilm ? 'Modifier' : 'Ajouter' }} un Film</h2>
          <button (click)="closeModal()"><i-lucide name="x" [size]="20"></i-lucide></button>
        </header>
        <div class="modal-body">
          <div class="form-grid">
            <div class="form-group">
              <label>Titre</label>
              <input type="text" [(ngModel)]="currentFilm.titre" placeholder="Ex: Interstellar">
            </div>
            <div class="form-group">
              <label>Catégorie</label>
              <select [(ngModel)]="currentFilm.categorieId">
                <option *ngFor="let cat of categories" [value]="cat.id">{{ cat.nom }}</option>
              </select>
            </div>
            <div class="form-group full-width">
              <label>Description</label>
              <textarea [(ngModel)]="currentFilm.description" rows="3"></textarea>
            </div>
            <div class="form-group">
              <label>Durée (min)</label>
              <input type="number" [(ngModel)]="currentFilm.duree">
            </div>
            <div class="form-group">
              <label>Date de sortie</label>
              <input type="date" [(ngModel)]="currentFilm.dateSortie">
            </div>
            <div class="form-group full-width">
              <label>URL de l'affiche</label>
              <input type="text" [(ngModel)]="currentFilm.affiche">
            </div>
          </div>
        </div>
        <footer class="modal-footer">
          <button class="btn btn-secondary" (click)="closeModal()">Annuler</button>
          <button class="btn btn-primary" (click)="saveFilm()">Enregistrer</button>
        </footer>
      </div>
    </div>
  `,
  styles: [`
    .films-container { display: flex; flex-direction: column; gap: 24px; }
    
    .page-header { display: flex; justify-content: space-between; align-items: center; }
    .page-title { font-size: 1.875rem; font-weight: 700; color: var(--text); }
    .page-subtitle { color: var(--text-muted); margin-top: 4px; }

    .filters-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: var(--card);
      padding: 16px 24px;
      border-radius: 12px;
      border: 1px solid var(--border);
    }

    .search-input {
      position: relative;
      display: flex;
      align-items: center;
      width: 320px;
    }

    .search-input i-lucide { position: absolute; left: 12px; color: var(--text-muted); }
    .search-input input {
      width: 100%;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 8px 12px 8px 40px;
      color: var(--text);
      outline: none;
    }

    .filter-group { display: flex; gap: 16px; align-items: center; }
    .filter-group select {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 8px 12px;
      color: var(--text);
      outline: none;
    }

    .view-toggle {
      display: flex;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 4px;
    }

    .view-toggle button {
      padding: 6px 10px;
      border-radius: 6px;
      color: var(--text-muted);
      transition: all 0.2s;
    }

    .view-toggle button.active {
      background: var(--primary);
      color: white;
    }

    .films-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 24px;
    }

    .film-poster {
      position: relative;
      height: 380px;
      overflow: hidden;
      background: #000;
    }

    .film-poster img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    .film-card:hover .film-poster img { transform: scale(1.05); }

    .film-overlay {
      position: absolute;
      top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(15, 23, 42, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .film-card:hover .film-overlay { opacity: 1; }

    .category-tag {
      position: absolute;
      top: 12px;
      left: 12px;
      background: var(--primary);
      color: white;
      padding: 4px 10px;
      border-radius: 6px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .film-content { padding: 0; }
    .film-title { font-size: 1.125rem; font-weight: 700; margin-bottom: 8px; color: var(--text); }
    .film-description { font-size: 0.875rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 16px; }

    .film-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 16px;
      border-top: 1px solid var(--border);
    }

    .duration, .rating {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--text-muted);
    }

    .rating { color: var(--warning); }

    .icon-btn {
      width: 36px;
      height: 36px;
      background: white;
      color: var(--bg);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }

    .icon-btn.danger:hover { background: var(--danger); color: white; }
    .icon-btn:hover { background: var(--primary); color: white; }

    /* List View Table */
    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th { text-align: left; padding: 16px; font-size: 0.75rem; text-transform: uppercase; color: var(--text-muted); border-bottom: 1px solid var(--border); }
    .data-table td { padding: 16px; border-bottom: 1px solid var(--border); color: var(--text); }

    .film-cell { display: flex; align-items: center; gap: 12px; }
    .film-mini-poster { width: 32px; height: 44px; background: var(--border); border-radius: 4px; }
    .cell-title { font-weight: 600; }
    .cell-subtitle { font-size: 0.75rem; color: var(--text-muted); }

    .rating-cell { display: flex; align-items: center; gap: 6px; color: var(--warning); font-weight: 600; }
    .actions-cell { display: flex; gap: 8px; }

    /* Modal */
    .modal-backdrop {
      position: fixed;
      top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0,0,0,0.5);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .modal-content {
      background: var(--card);
      width: 100%;
      max-width: 600px;
      border-radius: 16px;
      border: 1px solid var(--border);
      display: flex;
      flex-direction: column;
    }

    .modal-header {
      padding: 24px;
      border-bottom: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .modal-body { padding: 24px; }
    .modal-footer { padding: 20px 24px; border-top: 1px solid var(--border); display: flex; justify-content: flex-end; gap: 12px; }

    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .full-width { grid-column: span 2; }

    .form-group { display: flex; flex-direction: column; gap: 8px; }
    .form-group label { font-size: 0.875rem; font-weight: 600; color: var(--text); }
    .form-group input, .form-group select, .form-group textarea {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 10px 12px;
      color: var(--text);
      outline: none;
    }

    .btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      border-radius: 8px;
      font-weight: 600;
      font-size: 0.875rem;
      transition: all 0.2s;
    }

    .btn-primary { background: var(--primary); color: white; }
    .btn-secondary { background: var(--bg); border: 1px solid var(--border); color: var(--text); }
  `]
})
export class FilmsComponent implements OnInit {
  films: any[] = [];
  filteredFilms: any[] = [];
  categories: any[] = [];
  
  viewMode: 'grid' | 'list' = 'grid';
  searchQuery: string = '';
  selectedCategory: string = '';
  
  showModal = false;
  editingFilm = false;
  currentFilm: any = {};

  constructor(
    private filmService: FilmService,
    private categoryService: CategoryService
  ) {}

  ngOnInit() {
    this.loadFilms();
    this.categoryService.getAll().subscribe(data => this.categories = data);
  }

  loadFilms() {
    this.filmService.getAll().subscribe((data: any[]) => {
      this.films = data;
      this.filterFilms();
    });
  }

  filterFilms() {
    this.filteredFilms = this.films.filter(f => {
      const matchesSearch = f.titre.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesCat = this.selectedCategory === '' || f.categorieId == this.selectedCategory;
      return matchesSearch && matchesCat;
    });
  }

  openCreateModal() {
    this.currentFilm = {};
    this.editingFilm = false;
    this.showModal = true;
  }

  editFilm(film: any) {
    this.currentFilm = { ...film };
    this.editingFilm = true;
    this.showModal = true;
  }

  saveFilm() {
    if (this.editingFilm) {
      this.filmService.update(this.currentFilm.id, this.currentFilm).subscribe(() => {
        this.closeModal();
        this.loadFilms();
      });
    } else {
      this.filmService.create(this.currentFilm).subscribe(() => {
        this.closeModal();
        this.loadFilms();
      });
    }
  }

  deleteFilm(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce film ?')) {
      this.filmService.delete(id).subscribe(() => this.loadFilms());
    }
  }

  closeModal() {
    this.showModal = false;
  }
}
