import React from 'react';
import BookCard from './BookCard';

const Bookshelf = ({ title, books, variant = 'default' }) => {
  if (!books || books.length === 0) return null;

  return (
    <div className="mb-12">
      {title && (
        <h2 className="text-sm uppercase tracking-[0.2em] text-text-secondary mb-6 font-medium">
          {title}
        </h2>
      )}
      <div className="relative">
        {/* Bookshelf wood texture line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4C5B0] via-[#C4B5A0] to-[#D4C5B0] rounded-full" />
        <div className="absolute bottom-0 left-0 right-0 h-3 bg-gradient-to-t from-black/5 to-transparent rounded-b-lg" />
        
        {/* Books */}
        <div className={`flex gap-6 pb-6 overflow-x-auto scrollbar-hide ${
          variant === 'hero' ? 'justify-center' : ''
        }`}>
          {books.map((book) => (
            <BookCard key={book.id} book={book} variant={variant} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Bookshelf;