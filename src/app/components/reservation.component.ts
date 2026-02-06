import { Component } from '@angular/core';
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
    <h2>Reservar: {{ article?.title }}</h2>
    <div *ngIf="!article">Artículo no encontrado</div>
    <div *ngIf="article">
      <label>Inicio<br/><input type="datetime-local" [(ngModel)]="start"/></label>
      <label>Fin<br/><input type="datetime-local" [(ngModel)]="end"/></label>
      <div *ngIf="msg" style="color:red">{{ msg }}</div>
      <button (click)="doReserve()">Confirmar reserva</button>
      <h3>Reservas existentes</h3>
      <ul>
        <li *ngFor="let r of existing">{{ r.start }} → {{ r.end }}</li>
      </ul>
    </div>
  `
})
export class ReservationComponent {
  article: any = null;
  start = '';
  end = '';
  msg = '';
  existing: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private articleService: ArticleService,
    private reservationService: ReservationService,
    private auth: AuthService,
    private router: Router
  ) {
    const id = this.route.snapshot.paramMap.get('id') || undefined;
    if (id) {
      this.article = this.articleService.get(id);
      this.existing = this.reservationService.listForArticle(id);
    }
  }

  doReserve() {
    this.msg = '';
    if (!this.auth.current) { this.msg = 'Debes iniciar sesión'; return; }
    if (!this.start || !this.end) { this.msg = 'Seleccione inicio y fin'; return; }
    const res = this.reservationService.create({
      userId: this.auth.current!.id,
      articleId: this.article.id,
      start: new Date(this.start).toISOString(),
      end: new Date(this.end).toISOString()
    });
    if (!res.ok) { this.msg = res.message || 'No disponible'; }
    else { this.router.navigate(['/articles']); }
  }
}
