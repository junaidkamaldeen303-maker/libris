import React from 'react';

const features = [
  { title: 'Novels', icon: '📖', desc: 'Fiction, romance, thriller, sci-fi' },
  { title: 'Textbooks', icon: '📚', desc: 'Educational and technical resources' },
  { title: 'Manga & Comics', icon: '🎨', desc: 'Visual stories from creators worldwide' }
];

const Features = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-serif font-bold text-center text-[#4A3B32] mb-12">
        Everything you love to read
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        {features.map((item) => (
          <div 
            key={item.title} 
            className="p-6 rounded-2xl bg-[#FDF8F0] text-center hover:shadow-soft transition-all duration-300"
          >
            <div className="text-5xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold text-[#4A3B32] mb-2">{item.title}</h3>
            <p className="text-[#8B7355]">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;