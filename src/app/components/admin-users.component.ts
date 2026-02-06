import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3>Gestionar Usuarios</h3>
    <div class="users-list">
      <div *ngFor="let u of users" class="user-item">
        <span class="user-name">{{ u.name }}</span>
        <span class="user-email">{{ u.email }}</span>
        <span class="user-role" [class.admin]="u.role === 'admin'">{{ u.role }}</span>
      </div>
    </div>
  `,
  styles: [`
    .users-list {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .user-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      background: #f8f9fa;
      border-radius: 4px;
      justify-content: space-between;
    }
    .user-name {
      font-weight: bold;
    }
    .user-email {
      color: #6c757d;
    }
    .user-role {
      padding: 0.25rem 0.5rem;
      background: #17a2b8;
      color: white;
      border-radius: 4px;
      font-size: 0.875rem;
    }
    .user-role.admin {
      background: #ffc107;
      color: #212529;
    }
  `]
})
export class AdminUsersComponent implements OnInit {
  users: any[] = [];

  constructor(private auth: AuthService) {}

  ngOnInit() {
    this.users = this.auth.listUsers();
  }
}
