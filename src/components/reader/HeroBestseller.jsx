import React from 'react';

const HeroBestseller = ({ books }) => {
  if (!books || books.length === 0) return null;
  
  // Take first 3 books for hero display
  const heroBooks = books.slice(0, 3);

  return (
    <div className="mb-16">
      <div className="flex items-baseline justify-between mb-8">
        <div>
          <h2 className="text-xs uppercase tracking-[0.3em] text-text-secondary font-medium mb-2">
            Editor's Pick
          </h2>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-text-primary tracking-wide">
            Bestseller
          </h1>
        </div>
        <button className="px-6 py-2.5 rounded-full border border-warm-border text-text-secondary hover:border-primary hover:text-primary transition-all duration-200 text-sm font-medium">
          Watch full list
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {heroBooks.map((book, index) => (
          <div key={book.id} className="relative">
            {/* Perspective transform for hero books */}
            <div 
              className="group cursor-pointer transition-all duration-300 hover:-translate-y-2"
              style={{
                transform: 'perspective(800px) rotateY(-4deg) rotateX(2deg)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'perspective(800px) rotateY(-2deg) rotateX(1deg) translateY(-8px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'perspective(800px) rotateY(-4deg) rotateX(2deg)';
              }}
            >
              {/* Book cover with depth */}
              <div className="relative w-48 mx-auto">
                {book.coverImageUrl ? (
                  <img
                    src={book.coverImageUrl}
                    alt={book.title}
                    className="w-full h-64 object-cover rounded-md shadow-hover"
                  />
                ) : (
                  <div className="w-full h-64 bg-gradient-to-br from-[#E8DDD0] to-[#D4C5B0] rounded-md shadow-hover flex items-center justify-center">
                    <span className="text-5xl opacity-50">📖</span>
                  </div>
                )}
                {/* Spine shadow */}
                <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/15 to-transparent rounded-l-md" />
              </div>
              
              {/* Book info */}
              <div className="text-center mt-4">
                <h3 className="font-serif font-semibold text-text-primary">
                  {book.title}
                </h3>
                <p className="text-sm text-text-secondary mt-0.5">
                  {book.authorName}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroBestseller;