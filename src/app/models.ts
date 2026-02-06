export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role?: 'admin' | 'user';
}

export interface Article {
  id: string;
  title: string;
  description?: string;
}

export interface Reservation {
  id: string;
  userId: string;
  articleId: string;
  start: string; // ISO
  end: string; // ISO
}
