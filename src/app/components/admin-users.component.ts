import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3>Usuarios</h3>
    <ul>
      <li *ngFor="let u of users">{{ u.name }} — {{ u.email }} — {{ u.role }}</li>
    </ul>
  `
})
export class AdminUsersComponent implements OnInit {
  users: any[] = [];

  constructor(private auth: AuthService) {}

  ngOnInit() {
    this.users = this.auth.listUsers();
  }
}
