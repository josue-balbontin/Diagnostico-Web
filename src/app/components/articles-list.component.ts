import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArticleService } from '../services/article.service';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-articles',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="articles-container">
      <h2>Artículos Disponibles</h2>
      <div class="articles-grid">
        <div *ngFor="let a of articles" class="article-card">
          <h3>{{ a.title }}</h3>
          <p *ngIf="a.description">{{ a.description }}</p>
          <button (click)="reserve(a.id)" class="reserve-btn">Reservar</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .articles-container {
      text-align: center;
    }
    .articles-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1rem;
      margin-top: 2rem;
    }
    .article-card {
      background: #fff;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      transition: transform 0.2s;
    }
    .article-card:hover {
      transform: translateY(-2px);
    }
    .article-card h3 {
      margin-top: 0;
      color: #333;
    }
    .reserve-btn {
      background-color: #28a745;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: background-color 0.2s;
    }
    .reserve-btn:hover {
      background-color: #218838;
    }
  `]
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
