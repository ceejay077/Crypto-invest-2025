import React from "react";

const Services = () => {
  return (
    <section className="py-20 text-white bg-primary-charcoal">
      <div className="container mx-auto text-center">
        <h2 className="text-4xl font-bold">What You Get for ₨5,000</h2>
        <div className="grid grid-cols-1 gap-8 mt-12 md:grid-cols-3">
          <div className="p-8">
            <h3 className="text-2xl font-bold">Complete Setup Support</h3>
            <p className="mt-4 text-gray-400">
              We guide you from Binance app download to your first trade
            </p>
          </div>
          <div className="p-8">
            <h3 className="text-2xl font-bold">VIP Signals Group</h3>
            <p className="mt-4 text-gray-400">
              Daily trading signals in Telegram/WhatsApp with real-time updates
            </p>
          </div>
          <div className="p-8">
            <h3 className="text-2xl font-bold">LKR to USDT Help</h3>
            <p className="mt-4 text-gray-400">
              Step-by-step guidance to safely convert your rupees to crypto
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
