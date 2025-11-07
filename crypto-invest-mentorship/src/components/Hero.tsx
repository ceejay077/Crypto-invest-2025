import React from "react";

const Hero = () => {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen text-white bg-primary-black">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-primary-charcoal to-transparent opacity-70" />
        <div
          className="absolute inset-0 bg-green-500 rounded-full blur-3xl opacity-20 animate-pulse"
          style={{ top: "10%", left: "10%", width: "400px", height: "400px" }}
        />
        <div
          className="absolute inset-0 bg-yellow-300 rounded-full blur-3xl opacity-10 animate-pulse"
          style={{
            bottom: "10%",
            right: "10%",
            width: "300px",
            height: "300px",
          }}
        />
      </div>
      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-4xl p-8 text-center">
        <h1 className="text-6xl font-bold leading-tight md:text-7xl">
          Start Your Crypto Journey
          <br />
          <span className="text-accent-neon-lime">with Expert Guidance</span>
        </h1>
        <p className="mt-6 text-lg text-gray-300 md:text-xl">
          Join 500+ Sri Lankans investing in crypto with 90% success rate
          signals. Get 5 USDT free + lifetime VIP access for just ₨5,000
        </p>
        <a
          href="https://wa.me/9479153971"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-4 mt-8 font-bold text-black transition-transform duration-300 transform rounded-full shadow-lg bg-accent-neon-lime hover:scale-105 hover:shadow-xl"
        >
          Get Started
        </a>
        <div className="mt-6 text-sm text-gray-400">
          <span>✓ 90% Success Rate</span>
          <span className="mx-2">|</span>
          <span>✓ Daily Signals</span>
          <span className="mx-2">|</span>
          <span>✓ Full Support</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
