import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="admin-container">
      <h2>Panel de Administración</h2>
      <nav class="admin-nav">
        <a routerLink="articles" routerLinkActive="active">Gestionar Artículos</a>
        <a routerLink="users" routerLinkActive="active">Gestionar Usuarios</a>
      </nav>
      <main>
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .admin-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
    }
    .admin-nav {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
    }
    .admin-nav a {
      padding: 0.5rem 1rem;
      background: #007bff;
      color: white;
      text-decoration: none;
      border-radius: 4px;
      transition: background 0.3s;
    }
    .admin-nav a:hover, .admin-nav a.active {
      background: #0056b3;
    }
    main {
      background: #fff;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
  `]
})
export class AdminComponent {}
