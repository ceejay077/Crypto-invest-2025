import React from "react";

const Features = () => {
  return (
    <section className="py-20 text-white bg-primary-black">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Card 1 */}
          <div className="p-8 rounded-lg bg-secondary-accent-deep-green">
            <h3 className="text-2xl font-bold">AI Trading Bots</h3>
            <p className="mt-4 text-gray-400">
              Our bots analyze 1000+ coin pairs in seconds to find the most
              profitable trades
            </p>
          </div>
          {/* Card 2 */}
          <div className="p-8 rounded-lg bg-secondary-accent-deep-green">
            <h3 className="text-2xl font-bold">90% Success Rate</h3>
            <p className="mt-4 text-gray-400">
              Proven track record with daily signals that deliver consistent
              results
            </p>
          </div>
          {/* Card 3 */}
          <div className="p-8 rounded-lg bg-accent-neon-lime text-black">
            <h3 className="text-2xl font-bold">Complete Beginner Package</h3>
            <p className="mt-4">
              Everything you need: 5 USDT investment + VIP group + Full setup
              support + Video tutorials
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
