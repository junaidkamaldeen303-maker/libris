import React from 'react';
import BookCard from './BookCard';

const RecommendationRow = ({ title, books }) => {
  if (!books || books.length === 0) return null;

  return (
    <div className="mb-12">
      <h2 className="text-sm uppercase tracking-[0.2em] text-text-secondary mb-6 font-medium">
        {title}
      </h2>
      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
        {books.map((book) => (
          <div key={book.id} className="flex-shrink-0">
            <BookCard book={book} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendationRow;