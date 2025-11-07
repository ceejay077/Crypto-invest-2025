import React from "react";

const Pricing = () => {
  return (
    <section className="py-20 text-white bg-primary-black">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold">
          Ready to Start Your Crypto Journey?
        </h2>
        <p className="max-w-2xl mx-auto mt-4 text-lg text-gray-400">
          Get everything you need for just ₨5,000
        </p>
        <div className="max-w-md p-8 mx-auto mt-12 rounded-lg bg-primary-charcoal">
          <h3 className="text-3xl font-bold">₨5,000 One-Time Fee</h3>
          <ul className="mt-8 text-left">
            <li className="flex items-center mt-4">
              <span className="mr-2 text-green-500">✓</span>
              <span>5 USDT Free Investment Credit</span>
            </li>
            <li className="flex items-center mt-4">
              <span className="mr-2 text-green-500">✓</span>
              <span>Lifetime VIP Signals Access</span>
            </li>
            <li className="flex items-center mt-4">
              <span className="mr-2 text-green-500">✓</span>
              <span>AI Bot Trading Signals Daily</span>
            </li>
            <li className="flex items-center mt-4">
              <span className="mr-2 text-green-500">✓</span>
              <span>Complete Binance Setup Help</span>
            </li>
            <li className="flex items-center mt-4">
              <span className="mr-2 text-green-500">✓</span>
              <span>Video Tutorials Library</span>
            </li>
            <li className="flex items-center mt-4">
              <span className="mr-2 text-green-500">✓</span>
              <span>LKR to USDT Conversion Guide</span>
            </li>
            <li className="flex items-center mt-4">
              <span className="mr-2 text-green-500">✓</span>
              <span>1-on-1 Video Call Support</span>
            </li>
          </ul>
          <a
            href="https://wa.me/9479153971"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 mt-8 font-bold text-black transition-transform duration-300 transform rounded-full shadow-lg bg-accent-neon-lime hover:scale-105 hover:shadow-xl"
          >
            Join VIP Group
          </a>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
