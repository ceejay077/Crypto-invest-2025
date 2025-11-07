import React from "react";

const Stats = () => {
  return (
    <section className="py-20 text-white bg-primary-charcoal">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold">Our Track Record</h2>
        <div className="grid grid-cols-1 gap-8 mt-12 md:grid-cols-3">
          <div className="p-8 rounded-lg bg-accent-neon-lime text-black">
            <h3 className="text-4xl font-bold">500+</h3>
            <p className="mt-2">Active Members</p>
          </div>
          <div className="p-8 rounded-lg bg-primary-black">
            <h3 className="text-4xl font-bold">175.6m</h3>
            <p className="mt-2">Total trading volume</p>
          </div>
          <div className="p-8 rounded-lg bg-red-500">
            <h3 className="text-4xl font-bold">90%</h3>
            <p className="mt-2">Success Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
