import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from './services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, LucideAngularModule],
  template: `
    <div class="login-page">
      <div class="background-blobs">
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
        <div class="blob blob-3"></div>
      </div>

      <div class="login-card register-card">
        <div class="login-header">
          <div class="logo-icon">F</div>
          <h1>Créer un compte</h1>
          <p>Rejoignez la révolution de la gestion cinéma</p>
        </div>

        <form (ngSubmit)="register()" #registerForm="ngForm" class="login-form">
          <div class="form-row">
            <div class="form-group">
              <label for="nom">Nom</label>
              <input type="text" id="nom" name="nom" [(ngModel)]="user.nom" placeholder="Ben Ali" required>
            </div>
            <div class="form-group">
              <label for="prenom">Prénom</label>
              <input type="text" id="prenom" name="prenom" [(ngModel)]="user.prenom" placeholder="Ahmed" required>
            </div>
          </div>

          <div class="form-group">
            <label for="email">Adresse Email</label>
            <div class="input-wrapper">
              <i-lucide name="mail" [size]="18"></i-lucide>
              <input type="email" id="email" name="email" [(ngModel)]="user.email" placeholder="ahmed@exemple.tn" required>
            </div>
          </div>

          <div class="form-group">
            <label for="password">Mot de passe</label>
            <div class="input-wrapper">
              <i-lucide name="lock" [size]="18"></i-lucide>
              <input type="password" id="password" name="password" [(ngModel)]="user.password" placeholder="••••••••" required>
            </div>
          </div>

          <button type="submit" class="login-btn" [disabled]="!registerForm.valid">
            <span>S'inscrire</span>
            <i-lucide name="user-plus" [size]="18"></i-lucide>
          </button>
        </form>

        <div class="login-footer">
          <p>Déjà un compte ? <a routerLink="/login">Se connecter</a></p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Reuse styles from login component or move to global */
    .login-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #0F172A; position: relative; overflow: hidden; font-family: 'Inter', sans-serif; }
    .background-blobs { position: absolute; width: 100%; height: 100%; z-index: 0; }
    .blob { position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.4; animation: float 20s infinite alternate; }
    .blob-1 { width: 400px; height: 400px; background: #6366F1; top: -100px; right: -100px; }
    .blob-2 { width: 300px; height: 300px; background: #8B5CF6; bottom: -50px; left: -50px; animation-delay: -5s; }
    .blob-3 { width: 250px; height: 250px; background: #3B82F6; top: 50%; left: 50%; transform: translate(-50%, -50%); animation-delay: -10s; }
    @keyframes float { from { transform: translate(0, 0) scale(1); } to { transform: translate(40px, 40px) scale(1.1); } }

    .login-card { width: 100%; max-width: 500px; background: rgba(30, 41, 59, 0.7); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 24px; padding: 48px; position: relative; z-index: 1; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); }
    .login-header { text-align: center; margin-bottom: 32px; }
    .logo-icon { width: 48px; height: 48px; background: #6366F1; color: white; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.5rem; margin: 0 auto 16px; }
    h1 { font-size: 1.5rem; font-weight: 700; color: white; margin-bottom: 8px; }
    .login-header p { color: #94A3B8; font-size: 0.875rem; }

    .login-form { display: flex; flex-direction: column; gap: 20px; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-group { display: flex; flex-direction: column; gap: 8px; }
    label { font-size: 0.875rem; font-weight: 500; color: #E2E8F0; }
    .input-wrapper { position: relative; display: flex; align-items: center; }
    .input-wrapper i-lucide { position: absolute; left: 12px; color: #64748B; }
    input { width: 100%; background: rgba(15, 23, 42, 0.5); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 12px 12px 12px 40px; color: white; font-size: 0.875rem; transition: all 0.2s ease; }
    .form-row input { padding-left: 16px; } /* No icon in row */
    input:focus { outline: none; border-color: #6366F1; box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.2); }

    .login-btn { background: #6366F1; color: white; border: none; border-radius: 12px; padding: 12px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 8px; transition: all 0.2s ease; }
    .login-btn:hover:not(:disabled) { background: #4F46E5; transform: translateY(-1px); }
    .login-btn:disabled { opacity: 0.5; cursor: not-allowed; }

    .login-footer { margin-top: 32px; text-align: center; font-size: 0.875rem; color: #94A3B8; }
    .login-footer a { color: #6366F1; font-weight: 600; }
  `]
})
export class RegisterComponent {
  user = { nom: '', prenom: '', email: '', password: '' };

  constructor(private authService: AuthService, private router: Router) {}

  error: string = '';
  loading: boolean = false;

  register() {
    this.loading = true;
    this.error = '';
    this.authService.register(this.user).subscribe({
      next: (res: any) => {
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.error = 'Erreur lors de l\'inscription';
        this.loading = false;
      }
    });
  }
}
