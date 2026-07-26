import React from 'react';
import { Link } from 'react-router-dom';

const BookCard = ({ book, variant = 'default', onHover }) => {
  const isHero = variant === 'hero';
  
  return (
    <Link
      to={`/read/${book.id}`}
      className="group block transition-all duration-300"
      style={{
        transform: isHero ? 'perspective(800px) rotateY(-4deg) rotateX(2deg)' : 'none',
      }}
      onMouseEnter={(e) => {
        if (isHero) {
          e.currentTarget.style.transform = 'perspective(800px) rotateY(-2deg) rotateX(1deg) translateY(-8px)';
        } else {
          e.currentTarget.style.transform = 'translateY(-8px)';
        }
        if (onHover) onHover();
      }}
      onMouseLeave={(e) => {
        if (isHero) {
          e.currentTarget.style.transform = 'perspective(800px) rotateY(-4deg) rotateX(2deg)';
        } else {
          e.currentTarget.style.transform = 'translateY(0)';
        }
      }}
    >
      <div className={`relative ${isHero ? 'w-48' : 'w-36'} mx-auto`}>
        {/* Book cover with realistic shadow */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent rounded-md" />
          {book.coverImageUrl ? (
            <img
              src={book.coverImageUrl}
              alt={book.title}
              className={`w-full object-cover rounded-md shadow-card group-hover:shadow-hover transition-all duration-300 ${
                isHero ? 'h-64' : 'h-48'
              }`}
              style={{
                transform: 'translateZ(0)',
              }}
            />
          ) : (
            <div
              className={`w-full bg-gradient-to-br from-[#E8DDD0] to-[#D4C5B0] rounded-md shadow-card group-hover:shadow-hover transition-all duration-300 flex items-center justify-center ${
                isHero ? 'h-64' : 'h-48'
              }`}
            >
              <span className="text-4xl opacity-50">📖</span>
            </div>
          )}
          {/* Book spine shadow effect */}
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-r from-black/10 to-transparent rounded-l-md" />
        </div>
        
        {/* Book metadata */}
        <div className="mt-3 text-center">
          <h3 className={`font-serif font-semibold text-text-primary line-clamp-1 ${
            isHero ? 'text-base' : 'text-sm'
          }`}>
            {book.title}
          </h3>
          <p className="text-xs text-text-secondary mt-0.5 line-clamp-1">
            {book.authorName}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;