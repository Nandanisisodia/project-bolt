export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  isbn?: string;
  category: BookCategory;
  condition: BookCondition;
  price: number;
  mrp: number;
  description?: string;
  location: string;
  image: string;
  postedBy?: number;
  postedDate?: Date;
}

export type BookCategory = 
  | 'fiction'
  | 'non-fiction'
  | 'textbooks'
  | 'children'
  | 'business'
  | 'self-help'
  | 'biography'
  | 'romance';

export type BookCondition = 
  | 'new'
  | 'like-new'
  | 'good'
  | 'acceptable';

export type SortOption = 
  | 'newest'
  | 'price-low'
  | 'price-high'
  | 'title';

export type NotificationType = 'success' | 'error';

export interface Category {
  id: BookCategory;
  name: string;
  icon: string;
}