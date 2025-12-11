import React from 'react';
import { categories } from '../data/categories';
import { BookCategory } from '../types';

interface CategoriesProps {
  onCategorySelect: (category: BookCategory) => void;
}

export const Categories: React.FC<CategoriesProps> = ({ onCategorySelect }) => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Browse Categories</h2>
        <div className="flex overflow-x-auto space-x-4 pb-4">
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => onCategorySelect(category.id)}
              className="flex-shrink-0 bg-white p-6 rounded-xl shadow-sm cursor-pointer hover:shadow-md hover:scale-105 transition-all duration-300 min-w-[120px] text-center"
            >
              <div className="text-3xl mb-3">{category.icon}</div>
              <h4 className="font-medium text-gray-900">{category.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};