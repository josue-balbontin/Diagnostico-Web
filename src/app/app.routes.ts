import { Routes } from '@angular/router';
import { LoginComponent } from './components/login.component';
import { RegisterComponent } from './components/register.component';
import { ArticlesListComponent } from './components/articles-list.component';
import { ReservationComponent } from './components/reservation.component';
import { AdminComponent } from './components/admin.component';
import { AdminArticlesComponent } from './components/admin-articles.component';
import { AdminUsersComponent } from './components/admin-users.component';
import { adminGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/articles', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'articles', component: ArticlesListComponent },
  { path: 'reserve/:id', component: ReservationComponent },
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'articles', pathMatch: 'full' },
      { path: 'articles', component: AdminArticlesComponent },
      { path: 'users', component: AdminUsersComponent }
    ]
  }
];
