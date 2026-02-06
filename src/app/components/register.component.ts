import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="auth-container">
      <h2>Registro</h2>
      <form (ngSubmit)="onSubmit()">
        <div>
          <label for="name">Nombre</label>
          <input id="name" name="name" [(ngModel)]="name" required />
        </div>
        <div>
          <label for="email">Correo electrónico</label>
          <input id="email" name="email" type="email" [(ngModel)]="email" required />
        </div>
        <div>
          <label for="password">Contraseña</label>
          <input id="password" name="password" type="password" [(ngModel)]="password" required />
        </div>
        <button type="submit" [disabled]="loading">
          {{ loading ? 'Cargando...' : 'Crear cuenta' }}
        </button>
      </form>
      <p class="auth-link">¿Ya tienes cuenta? <a routerLink="/login">Inicia sesión</a></p>
      <p *ngIf="error" class="error">{{ error }}</p>
    </div>
  `,
  styles: [`
    .auth-container {
      max-width: 400px;
      margin: 2rem auto;
      text-align: center;
    }
    .auth-link {
      margin-top: 1rem;
    }
  `]
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    this.loading = true;
    this.error = '';
    const res = this.auth.register(this.name, this.email, this.password);
    if (!res.ok) {
      this.error = res.message || 'Error al registrar';
      this.loading = false;
    } else {
      this.router.navigate(['/articles']);
    }
  }
}
