import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Categories } from './components/Categories';
import { BooksGrid } from './components/BooksGrid';
import { AuthModal } from './components/AuthModal';
import { SellBookModal } from './components/SellBookModal';
import { Notification } from './components/Notification';
import { Footer } from './components/Footer';
import { useAuth } from './hooks/useAuth';
import { useNotification } from './hooks/useNotification';
import { sampleBooks } from './data/sampleBooks';
import { Book, BookCategory, BookCondition, SortOption } from './types';

function App() {
  const { currentUser, login, register, logout } = useAuth();
  const { notification, showNotification } = useNotification();

  // State for books and filtering
  const [books, setBooks] = useState<Book[]>(sampleBooks);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<BookCategory | 'all'>('all');
  const [conditionFilter, setConditionFilter] = useState<BookCondition | 'all'>('all');
  const [sortOption, setSortOption] = useState<SortOption>('newest');

  // Modal states
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showSellModal, setShowSellModal] = useState(false);

  // Filter and sort books
  const filteredBooks = React.useMemo(() => {
    let filtered = books.filter(book => {
      const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           book.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || book.category === categoryFilter;
      const matchesCondition = conditionFilter === 'all' || book.condition === conditionFilter;
      
      return matchesSearch && matchesCategory && matchesCondition;
    });

    // Sort books
    switch (sortOption) {
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'title':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }

    return filtered;
  }, [books, searchTerm, categoryFilter, conditionFilter, sortOption]);

  const handleSellBook = () => {
    if (currentUser) {
      setShowSellModal(true);
    } else {
      setShowAuthModal(true);
    }
  };

  const handleAddBook = (bookData: Omit<Book, 'id' | 'image'>) => {
    const newBook: Book = {
      ...bookData,
      id: Date.now(),
      image: `https://images.pexels.com/photos/${Math.floor(Math.random() * 1000000)}/pexels-photo.jpeg?auto=compress&cs=tinysrgb&w=400`
    };
    
    setBooks(prev => [newBook, ...prev]);
  };

  const handleCategorySelect = (category: BookCategory) => {
    setCategoryFilter(category);
    // Scroll to books section
    const booksSection = document.querySelector('.books-grid-section');
    if (booksSection) {
      booksSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBrowseBooks = () => {
    const booksSection = document.querySelector('.books-grid-section');
    if (booksSection) {
      booksSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHowItWorks = () => {
    showNotification('Feature coming soon!', 'success');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        currentUser={currentUser}
        onSellBook={handleSellBook}
        onLogout={logout}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <Hero
        onBrowseBooks={handleBrowseBooks}
        onHowItWorks={handleHowItWorks}
      />

      <Categories onCategorySelect={handleCategorySelect} />

      <div className="books-grid-section">
        <BooksGrid
          books={filteredBooks}
          categoryFilter={categoryFilter}
          conditionFilter={conditionFilter}
          sortOption={sortOption}
          onCategoryChange={setCategoryFilter}
          onConditionChange={setConditionFilter}
          onSortChange={setSortOption}
        />
      </div>

      <Footer />

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLogin={login}
        onRegister={register}
        showNotification={showNotification}
      />

      <SellBookModal
        isOpen={showSellModal}
        onClose={() => setShowSellModal(false)}
        onSellBook={handleAddBook}
        showNotification={showNotification}
      />

      <Notification
        message={notification.message}
        type={notification.type}
        show={notification.show}
      />
    </div>
  );
}

export default App;