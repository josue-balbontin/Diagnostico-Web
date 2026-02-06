import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterModule],
  template: `
    <h2>Panel de Administración</h2>
    <nav>
      <a routerLink="articles">Artículos</a> |
      <a routerLink="users">Usuarios</a>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class AdminComponent {}
