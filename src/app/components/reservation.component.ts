import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ArticleService } from '../services/article.service';
import { ReservationService } from '../services/reservation.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-reserve',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="reservation-container" *ngIf="article; else notFound">
      <h2>Reservar: {{ article.title }}</h2>
      <form (ngSubmit)="doReserve()">
        <div>
          <label for="start">Fecha y hora de inicio</label>
          <input id="start" name="start" type="datetime-local" [(ngModel)]="start" required />
        </div>
        <div>
          <label for="end">Fecha y hora de fin</label>
          <input id="end" name="end" type="datetime-local" [(ngModel)]="end" required />
        </div>
        <p *ngIf="msg" class="error">{{ msg }}</p>
        <button type="submit" [disabled]="loading">
          {{ loading ? 'Reservando...' : 'Confirmar Reserva' }}
        </button>
      </form>
      <div class="existing-reservations">
        <h3>Reservas existentes</h3>
        <ul>
          <li *ngFor="let r of existing">
            {{ r.start | date:'medium' }} → {{ r.end | date:'medium' }}
          </li>
        </ul>
      </div>
    </div>
    <ng-template #notFound>
      <p>Artículo no encontrado</p>
    </ng-template>
  `,
  styles: [`
    .reservation-container {
      max-width: 600px;
      margin: 0 auto;
    }
    form {
      background: #fff;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      margin-bottom: 2rem;
    }
    .existing-reservations {
      background: #fff;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    .existing-reservations ul {
      padding-left: 1rem;
    }
    .existing-reservations li {
      background: none;
      box-shadow: none;
      padding: 0.5rem 0;
      border-bottom: 1px solid #eee;
    }
  `]
})
export class ReservationComponent implements OnInit {
  article: any = null;
  start = '';
  end = '';
  msg = '';
  existing: any[] = [];
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private articleService: ArticleService,
    private reservationService: ReservationService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id') || undefined;
    if (id) {
      this.article = this.articleService.get(id);
      this.existing = this.reservationService.listForArticle(id);
    }
  }

  doReserve() {
    this.msg = '';
    if (!this.auth.current) {
      this.msg = 'Debes iniciar sesión para reservar';
      return;
    }
    if (!this.start || !this.end) {
      this.msg = 'Selecciona fecha y hora de inicio y fin';
      return;
    }
    this.loading = true;
    const res = this.reservationService.create({
      userId: this.auth.current!.id,
      articleId: this.article.id,
      start: new Date(this.start).toISOString(),
      end: new Date(this.end).toISOString()
    });
    if (!res.ok) {
      this.msg = res.message || 'No se pudo reservar';
      this.loading = false;
    } else {
      this.router.navigate(['/articles']);
    }
  }
}
