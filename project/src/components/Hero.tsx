import React from 'react';
import { BookOpenCheck, HelpCircle } from 'lucide-react';

interface HeroProps {
  onBrowseBooks: () => void;
  onHowItWorks: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBrowseBooks, onHowItWorks }) => {
  return (
    <section className="bg-gradient-to-br from-indigo-600 to-indigo-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Buy & Sell Books Across India
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
          Discover thousands of books at affordable prices. Sell your used books and give them a new life.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onBrowseBooks}
            className="flex items-center justify-center space-x-2 bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            <BookOpenCheck className="h-5 w-5" />
            <span>Browse Books</span>
          </button>
          <button
            onClick={onHowItWorks}
            className="flex items-center justify-center space-x-2 border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition-colors"
          >
            <HelpCircle className="h-5 w-5" />
            <span>How It Works</span>
          </button>
        </div>
      </div>
    </section>
  );
};