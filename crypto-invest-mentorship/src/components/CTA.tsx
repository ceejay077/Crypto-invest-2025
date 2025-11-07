import React from "react";

const CTA = () => {
  return (
    <section className="py-20 text-white bg-primary-charcoal">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold">Let's Connect and Start Trading</h2>
        <a
          href="https://wa.me/9479153971"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-4 mt-8 font-bold text-black transition-transform duration-300 transform rounded-full shadow-lg bg-accent-neon-lime hover:scale-105 hover:shadow-xl"
        >
          Get Started
        </a>
      </div>
    </section>
  );
};

export default CTA;
