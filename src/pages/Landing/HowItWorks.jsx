import React from 'react';

const steps = [
  { step: '01', title: 'Sign Up', desc: 'Create your free account in seconds.' },
  { step: '02', title: 'Choose Role', desc: 'Read as a Reader or Publish as an Author.' },
  { step: '03', title: 'Enjoy', desc: 'Discover content or upload your work.' },
];

const HowItWorks = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-serif font-bold text-center text-[#4A3B32] mb-12">
        How It Works
      </h2>
      <div className="grid md:grid-cols-3 gap-8 text-center">
        {steps.map((item) => (
          <div key={item.step}>
            <div className="text-5xl font-bold text-[#D4883B]/30 mb-4">
              {item.step}
            </div>
            <h3 className="text-xl font-semibold text-[#4A3B32] mb-2">
              {item.title}
            </h3>
            <p className="text-[#8B7355]">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;