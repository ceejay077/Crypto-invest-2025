import React from "react";

const Proof = () => {
  return (
    <section className="py-20 text-white bg-primary-black">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold">Trusted by Sri Lankan Traders</h2>
        <p className="max-w-2xl mx-auto mt-4 text-lg text-gray-400">
          Our AI-powered signals deliver consistent results for beginners and
          experts alike
        </p>
        <div className="grid grid-cols-1 gap-8 mt-12 md:grid-cols-3">
          <div className="p-8 rounded-lg bg-primary-charcoal">
            <h3 className="text-2xl font-bold">Seamless Support</h3>
            <div className="mt-4 text-yellow-400">★★★★★</div>
          </div>
          <div className="p-8 rounded-lg bg-primary-charcoal">
            <h3 className="text-2xl font-bold">Daily Signals</h3>
            <p className="mt-4 text-gray-400">
              Fresh opportunities every single day with detailed entry/exit
              points
            </p>
          </div>
          <div className="p-8 rounded-lg bg-primary-charcoal">
            <h3 className="text-2xl font-bold">Results Delivered</h3>
            <p className="mt-4 text-gray-400">
              90% accuracy delivering consistent profits to our community
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Proof;
