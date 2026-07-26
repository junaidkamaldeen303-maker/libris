import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-20 text-center">
      <h1 className="text-6xl md:text-7xl font-serif font-bold text-[#4A3B32] mb-4">
        <span className="text-[#D4883B]">Libris</span>
      </h1>
      <p className="text-xl text-[#8B7355] italic mb-8">
        Read your Choice
      </p>
      <p className="text-lg text-[#8B7355] max-w-2xl mx-auto mb-12">
        One platform for novels, textbooks, and manga.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link 
          to="/signup?role=reader" 
          className="px-8 py-3 bg-[#D4883B] text-white rounded-full font-semibold text-lg transition-all duration-200 hover:bg-[#C47A2E] hover:shadow-md"
        >
          Become a Reader
        </Link>
        <Link 
          to="/signup?role=author" 
          className="px-8 py-3 border-2 border-[#D4883B] text-[#D4883B] rounded-full font-semibold text-lg transition-all duration-200 hover:bg-[#D4883B] hover:text-white hover:shadow-md"
        >
          Become an Author
        </Link>
      </div>
    </section>
  );
};

export default Hero;