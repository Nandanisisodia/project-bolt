import React from 'react';
import { BookCard } from './BookCard';
import { Book, BookCategory, BookCondition, SortOption } from '../types';

interface BooksGridProps {
  books: Book[];
  categoryFilter: BookCategory | 'all';
  conditionFilter: BookCondition | 'all';
  sortOption: SortOption;
  onCategoryChange: (category: BookCategory | 'all') => void;
  onConditionChange: (condition: BookCondition | 'all') => void;
  onSortChange: (sort: SortOption) => void;
}

export const BooksGrid: React.FC<BooksGridProps> = ({
  books,
  categoryFilter,
  conditionFilter,
  sortOption,
  onCategoryChange,
  onConditionChange,
  onSortChange
}) => {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Books</h2>
        
        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 space-y-4 md:space-y-0">
          <div className="flex flex-wrap gap-4">
            <select
              value={categoryFilter}
              onChange={(e) => onCategoryChange(e.target.value as BookCategory | 'all')}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            >
              <option value="all">All Categories</option>
              <option value="fiction">Fiction</option>
              <option value="non-fiction">Non-Fiction</option>
              <option value="textbooks">Textbooks</option>
              <option value="children">Children</option>
              <option value="business">Business</option>
              <option value="self-help">Self-Help</option>
              <option value="biography">Biography</option>
              <option value="romance">Romance</option>
            </select>

            <select
              value={conditionFilter}
              onChange={(e) => onConditionChange(e.target.value as BookCondition | 'all')}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            >
              <option value="all">Any Condition</option>
              <option value="new">New</option>
              <option value="like-new">Like New</option>
              <option value="good">Good</option>
              <option value="acceptable">Acceptable</option>
            </select>

            <select
              value={sortOption}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="title">Title: A to Z</option>
            </select>
          </div>
          
          <span className="text-gray-600">
            {books.length} books found
          </span>
        </div>

        {/* Books Grid */}
        {books.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No books found. Try adjusting your filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};