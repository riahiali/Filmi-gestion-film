import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { CardComponent } from './shared/components/card.component';
import { CategoryService } from './services/data.services';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule, CardComponent],
  template: `
    <div class="page-container">
      <header class="page-header">
        <div>
          <h1 class="page-title">Catégories</h1>
          <p class="page-subtitle">Organisez vos films par genres et thèmes.</p>
        </div>
        <button class="btn btn-primary" (click)="openCreateModal()">
          <i-lucide name="plus" [size]="18"></i-lucide>
          Nouvelle Catégorie
        </button>
      </header>

      <div class="categories-grid">
        <div class="category-card-wrapper" *ngFor="let cat of categories">
          <app-card [title]="cat.nom" [subtitle]="cat.description">
            <div class="category-stats">
              <div class="stat-item">
                <span class="stat-value">24</span>
                <span class="stat-label">Films</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">1.2k</span>
                <span class="stat-label">Vues</span>
              </div>
            </div>
            <div footer class="card-footer-actions">
              <button class="icon-btn" (click)="editCategory(cat)"><i-lucide name="edit" [size]="18"></i-lucide></button>
              <button class="icon-btn danger" (click)="deleteCategory(cat.id)"><i-lucide name="trash-2" [size]="18"></i-lucide></button>
            </div>
          </app-card>
        </div>
      </div>
    </div>

    <!-- Modal simplified for brevity -->
    <div class="modal-backdrop" *ngIf="showModal">
      <div class="modal-content">
        <header class="modal-header">
          <h2>{{ editing ? 'Modifier' : 'Ajouter' }} Catégorie</h2>
          <button (click)="showModal = false"><i-lucide name="x" [size]="20"></i-lucide></button>
        </header>
        <div class="modal-body">
          <div class="form-group">
            <label>Nom</label>
            <input type="text" [(ngModel)]="currentCat.nom">
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea [(ngModel)]="currentCat.description" rows="3"></textarea>
          </div>
        </div>
        <footer class="modal-footer">
          <button class="btn btn-secondary" (click)="showModal = false">Annuler</button>
          <button class="btn btn-primary" (click)="saveCategory()">Enregistrer</button>
        </footer>
      </div>
    </div>
  `,
  styles: [`
    .page-container { display: flex; flex-direction: column; gap: 32px; }
    .page-header { display: flex; justify-content: space-between; align-items: center; }
    .page-title { font-size: 1.875rem; font-weight: 700; color: var(--text); }
    .page-subtitle { color: var(--text-muted); }

    .categories-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 24px;
    }

    .category-stats {
      display: flex;
      gap: 24px;
      margin-top: 16px;
    }

    .stat-item {
      display: flex;
      flex-direction: column;
    }

    .stat-value {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text);
    }

    .stat-label {
      font-size: 0.75rem;
      color: var(--text-muted);
      text-transform: uppercase;
      font-weight: 600;
    }

    .card-footer-actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      width: 100%;
    }

    .icon-btn {
      width: 32px; height: 32px; border-radius: 6px; display: flex; align-items: center; justify-content: center;
      color: var(--text-muted); transition: all 0.2s;
    }
    .icon-btn:hover { background: rgba(99, 102, 241, 0.1); color: var(--primary); }
    .icon-btn.danger:hover { background: rgba(239, 68, 68, 0.1); color: var(--danger); }

    .btn { display: flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 8px; font-weight: 600; font-size: 0.875rem; transition: all 0.2s; }
    .btn-primary { background: var(--primary); color: white; }
    .btn-secondary { background: var(--bg); border: 1px solid var(--border); color: var(--text); }

    /* Modal - Same as films or move to global */
    .modal-backdrop { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; z-index: 1000; }
    .modal-content { background: var(--card); width: 100%; max-width: 440px; border-radius: 16px; border: 1px solid var(--border); display: flex; flex-direction: column; }
    .modal-header { padding: 20px 24px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
    .modal-body { padding: 24px; display: flex; flex-direction: column; gap: 16px; }
    .modal-footer { padding: 16px 24px; border-top: 1px solid var(--border); display: flex; justify-content: flex-end; gap: 12px; }
    .form-group { display: flex; flex-direction: column; gap: 8px; }
    .form-group label { font-size: 0.875rem; font-weight: 600; color: var(--text); }
    .form-group input, .form-group textarea { background: var(--bg); border: 1px solid var(--border); border-radius: 8px; padding: 10px 12px; color: var(--text); outline: none; }
  `]
})
export class CategoriesComponent implements OnInit {
  categories: any[] = [];
  showModal = false;
  editing = false;
  currentCat: any = {};

  constructor(private catService: CategoryService) {}

  ngOnInit() { this.load(); }

  load() {
    this.catService.getAll().subscribe((data: any[]) => this.categories = data);
  }

  openCreateModal() {
    this.currentCat = {};
    this.editing = false;
    this.showModal = true;
  }

  editCategory(cat: any) {
    this.currentCat = { ...cat };
    this.editing = true;
    this.showModal = true;
  }

  saveCategory() {
    if (this.editing) {
      this.catService.update(this.currentCat.id, this.currentCat).subscribe(() => {
        this.showModal = false;
        this.load();
      });
    } else {
      this.catService.create(this.currentCat).subscribe(() => {
        this.showModal = false;
        this.load();
      });
    }
  }

  deleteCategory(id: number) {
    if (confirm('Supprimer cette catégorie ?')) {
      this.catService.delete(id).subscribe(() => this.load());
    }
  }
}
