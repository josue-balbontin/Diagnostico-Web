import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <h2>Login</h2>
    <form (ngSubmit)="onSubmit()">
      <div><label>Email<br/><input name="email" [(ngModel)]="email" required/></label></div>
      <div><label>Password<br/><input name="password" type="password" [(ngModel)]="password" required/></label></div>
      <button type="submit">Login</button>
    </form>
    <p>¿No tienes cuenta? <a routerLink="/register">Regístrate</a></p>
    <p *ngIf="error" style="color:red">{{ error }}</p>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    const res = this.auth.login(this.email, this.password);
    if (!res.ok) this.error = res.message || 'Error';
    else this.router.navigate(['/articles']);
  }
}
