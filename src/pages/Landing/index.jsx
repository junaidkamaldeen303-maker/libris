import React from 'react';
import Hero from './Hero';
import Features from './Features';
import HowItWorks from './HowItWorks';
import ForAuthors from './ForAuthors';
import Footer from './Footer';

const Landing = () => {
  return (
    <div className="min-h-screen bg-[#F5EAD8]">
      <Hero />
      <Features />
      <HowItWorks />
      <ForAuthors />
      <Footer />
    </div>
  );
};

export default Landing;