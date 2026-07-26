import React from 'react';
import { Link } from 'react-router-dom';

const ForAuthors = () => {
  return (
    <section className="bg-gradient-to-r from-[#D4883B]/10 to-[#D4883B]/5 py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-serif font-bold text-[#4A3B32] mb-4">
          For Authors
        </h2>
        <p className="text-xl text-[#8B7355] max-w-2xl mx-auto mb-8">
          Upload your work. Get reviewed. Reach readers worldwide.
        </p>
        <Link
          to="/signup?role=author"
          className="inline-block px-8 py-3 bg-[#D4883B] text-white rounded-full font-semibold hover:bg-[#C47A2E] hover:shadow-md transition-all duration-200"
        >
          Start Publishing
        </Link>
      </div>
    </section>
  );
};

export default ForAuthors;