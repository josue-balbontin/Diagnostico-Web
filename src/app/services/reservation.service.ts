import { Injectable } from '@angular/core';
import { Reservation } from '../models';

const KEY = 'aw_res_reservations_v1';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private reservations: Reservation[] = [];

  constructor() {
    const raw = localStorage.getItem(KEY);
    this.reservations = raw ? JSON.parse(raw) : [];
  }

  list(): Reservation[] {
    return [...this.reservations];
  }

  listForArticle(articleId: string) {
    return this.reservations.filter(r => r.articleId === articleId);
  }

  isAvailable(articleId: string, startISO: string, endISO: string): boolean {
    const s = new Date(startISO).getTime();
    const e = new Date(endISO).getTime();
    if (e <= s) return false;
    const forArticle = this.listForArticle(articleId);
    return !forArticle.some(r => {
      const rs = new Date(r.start).getTime();
      const re = new Date(r.end).getTime();
      return !(re <= s || rs >= e);
    });
  }

  create(res: Omit<Reservation, 'id'>) {
    if (!this.isAvailable(res.articleId, res.start, res.end)) {
      return { ok: false, message: 'Conflicting reservation' };
    }
    const r: Reservation = { id: 'r-' + Date.now(), ...res };
    this.reservations.push(r);
    this.save();
    return { ok: true, reservation: r };
  }

  private save() {
    localStorage.setItem(KEY, JSON.stringify(this.reservations));
  }
}
