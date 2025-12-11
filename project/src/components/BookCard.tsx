import React from 'react';
import { MapPin } from 'lucide-react';
import { Book } from '../types';

interface BookCardProps {
  book: Book;
}

export const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const discountPercent = Math.round((1 - book.price / book.mrp) * 100);

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105 overflow-hidden">
      <div className="h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={book.image}
          alt={book.title}
          className="max-w-full max-h-full object-cover"
        />
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-gray-900 mb-2 truncate" title={book.title}>
          {book.title}
        </h3>
        <p className="text-gray-600 text-sm mb-3">by {book.author}</p>
        <div className="mb-4">
          <span className="text-xl font-bold text-indigo-600">₹{book.price}</span>
          {book.mrp > book.price && (
            <>
              <span className="text-sm text-gray-500 line-through ml-2">₹{book.mrp}</span>
              <span className="text-xs text-green-600 font-semibold ml-2">
                {discountPercent}% off
              </span>
            </>
          )}
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center text-gray-500 text-sm">
            <MapPin className="h-4 w-4 mr-1" />
            <span>{book.location}</span>
          </div>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 transition-colors">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};