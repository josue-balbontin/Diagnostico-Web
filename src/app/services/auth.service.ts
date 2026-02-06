import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models';

const STORAGE_KEY = 'aw_res_users_v1';
const SESSION_KEY = 'aw_res_session_v1';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private users: User[] = [];
  private subject = new BehaviorSubject<User | null>(null);
  user$ = this.subject.asObservable();

  constructor() {
    const raw = localStorage.getItem(STORAGE_KEY);
    this.users = raw ? JSON.parse(raw) : [];
    const session = localStorage.getItem(SESSION_KEY);
    if (session) {
      try {
        const u = JSON.parse(session) as User;
        this.subject.next(u);
      } catch {}
    }
    // ensure an admin exists
    if (!this.users.find(u => u.role === 'admin')) {
      const admin: User = { id: 'u-admin', name: 'Admin', email: 'admin@local', password: 'admin', role: 'admin' };
      this.users.push(admin);
      this.saveUsers();
    }
  }

  private saveUsers() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.users));
  }

  register(name: string, email: string, password: string): { ok: boolean; message?: string } {
    if (this.users.find(u => u.email === email)) return { ok: false, message: 'Email already in use' };
    const user: User = { id: 'u-' + Date.now(), name, email, password, role: 'user' };
    this.users.push(user);
    this.saveUsers();
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    this.subject.next(user);
    return { ok: true };
  }

  login(email: string, password: string): { ok: boolean; message?: string } {
    const user = this.users.find(u => u.email === email && u.password === password);
    if (!user) return { ok: false, message: 'Invalid credentials' };
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    this.subject.next(user);
    return { ok: true };
  }

  logout() {
    localStorage.removeItem(SESSION_KEY);
    this.subject.next(null);
  }

  get current(): User | null {
    return this.subject.getValue();
  }

  isAdmin(): boolean {
    const u = this.current;
    return !!u && u.role === 'admin';
  }

  listUsers(): User[] {
    return this.users.map(u => ({ ...u, password: undefined }));
  }
}
