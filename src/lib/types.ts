export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  tags?: string[];
  publishedYear?: number;
}

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  favoriteGenres: string[];
  updatedAt: string;
}
