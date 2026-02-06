import { Component, OnInit } from '@angular/core';
import { ArticleService } from '../services/article.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-articles',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h3>Artículos (Admin)</h3>
    <ul>
      <li *ngFor="let a of articles">
        <input [(ngModel)]="a.title" (blur)="save(a)" />
        <button (click)="remove(a.id)">Eliminar</button>
      </li>
    </ul>
    <div>
      <input placeholder="Nuevo título" [(ngModel)]="newTitle" />
      <button (click)="add()">Agregar</button>
    </div>
  `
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
  add() { if (!this.newTitle) return; this.service.create(this.newTitle); this.newTitle = ''; this.articles = this.service.list(); }
}
