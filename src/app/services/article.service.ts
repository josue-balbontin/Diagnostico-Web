import { Injectable } from '@angular/core';
import { Article } from '../models';

const KEY = 'aw_res_articles_v1';

@Injectable({ providedIn: 'root' })
export class ArticleService {
  private articles: Article[] = [];

  constructor() {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      this.articles = JSON.parse(raw);
    } else {
      // default static list
      this.articles = [
        { id: 'a-1', title: 'Sala de reuniones' },
        { id: 'a-2', title: 'Proyector' },
        { id: 'a-3', title: 'Cámara' }
      ];
      this.save();
    }
  }

  list(): Article[] {
    return [...this.articles];
  }

  get(id: string) {
    return this.articles.find(a => a.id === id) ?? null;
  }

  create(title: string, description?: string) {
    const a: Article = { id: 'a-' + Date.now(), title, description };
    this.articles.push(a);
    this.save();
    return a;
  }

  update(id: string, data: Partial<Article>) {
    const idx = this.articles.findIndex(a => a.id === id);
    if (idx === -1) return null;
    this.articles[idx] = { ...this.articles[idx], ...data };
    this.save();
    return this.articles[idx];
  }

  remove(id: string) {
    this.articles = this.articles.filter(a => a.id !== id);
    this.save();
  }

  private save() {
    localStorage.setItem(KEY, JSON.stringify(this.articles));
  }
}
