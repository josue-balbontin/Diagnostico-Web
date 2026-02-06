import { Component, OnInit } from '@angular/core';
import { ArticleService } from '../services/article.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-articles',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h3>Gestionar Artículos</h3>
    <div class="articles-list">
      <div *ngFor="let a of articles" class="article-item">
        <input [(ngModel)]="a.title" (blur)="save(a)" placeholder="Título del artículo" />
        <button (click)="remove(a.id)" class="delete-btn">Eliminar</button>
      </div>
    </div>
    <div class="add-article">
      <input placeholder="Nuevo título" [(ngModel)]="newTitle" />
      <button (click)="add()" [disabled]="!newTitle.trim()">Agregar Artículo</button>
    </div>
  `,
  styles: [`
    .articles-list {
      margin-bottom: 2rem;
    }
    .article-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      background: #f8f9fa;
      border-radius: 4px;
      margin-bottom: 0.5rem;
    }
    .article-item input {
      flex: 1;
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    .delete-btn {
      background: #dc3545;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      transition: background 0.3s;
    }
    .delete-btn:hover {
      background: #c82333;
    }
    .add-article {
      display: flex;
      gap: 1rem;
      align-items: center;
    }
    .add-article input {
      flex: 1;
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    .add-article button {
      background: #28a745;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      transition: background 0.3s;
    }
    .add-article button:hover:not(:disabled) {
      background: #218838;
    }
    .add-article button:disabled {
      background: #6c757d;
      cursor: not-allowed;
    }
  `]
})
export class AdminArticlesComponent implements OnInit {
  articles: any[] = [];
  newTitle = '';

  constructor(private service: ArticleService) {}

  ngOnInit() {
    this.articles = this.service.list();
  }

  save(a: any) { this.service.update(a.id, { title: a.title }); }
  remove(id: string) { this.service.remove(id); this.articles = this.service.list(); }
  add() { if (!this.newTitle.trim()) return; this.service.create(this.newTitle.trim()); this.newTitle = ''; this.articles = this.service.list(); }
}
