import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArticleService } from '../services/article.service';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-articles',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <h2>Artículos</h2>
    <ul>
      <li *ngFor="let a of articles">
        <strong>{{ a.title }}</strong>
        <button (click)="reserve(a.id)">Reservar</button>
      </li>
    </ul>
  `
})
export class ArticlesListComponent implements OnInit {
  articles: any[] = [];

  constructor(private articleService: ArticleService, private router: Router) {}

  ngOnInit() {
    this.articles = this.articleService.list();
  }

  reserve(articleId: string) {
    this.router.navigate(['/reserve', articleId]);
  }
}
