export interface Category {
  value: string;
  name: string;
  count: number;
}

export interface SiteInfo {
  name: string;
  tagline: string;
  description: string;
  email: string;
  social: Record<string, string>;
}

export interface Author {
  name: string;
  avatar: string;
  role: string;
}

export interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: Author;
  image: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
}
