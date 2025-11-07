import React from "react";
import Head from "next/head";

const RiskDisclosure = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-8">
      <Head>
        <title>Risk Disclosure - Crypto Investment Mentorship</title>
        <meta
          name="description"
          content="Risk Disclosure for Sri Lankan Crypto Investment Mentorship Service."
        />
      </Head>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-6">Risk Disclosure</h1>
        <p className="mb-4">Last Updated: November 6, 2025</p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            Introduction to Cryptocurrency Risks
          </h2>
          <p className="mb-2">
            Investing in cryptocurrencies carries a high level of risk and may
            not be suitable for all investors. Before deciding to trade
            cryptocurrencies, you should carefully consider your investment
            objectives, level of experience, and risk appetite. The possibility
            exists that you could sustain a loss of some or all of your initial
            investment and therefore you should not invest money that you cannot
            afford to lose. You should be aware of all the risks associated with
            cryptocurrency trading, and seek advice from an independent
            financial advisor if you have any doubts.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            Key Risks Associated with Cryptocurrency Investment
          </h2>
          <ul className="list-disc list-inside ml-4">
            <li className="mb-2">
              <span className="text-white text-base">Market Volatility:</span>
              <span className="text-gray-500 text-xs ml-2">
                Cryptocurrency markets are highly volatile and can experience
                rapid and significant price swings. The value of your
                investments can go down as well as up, and you may lose all of
                your invested capital.
              </span>
            </li>
            <li className="mb-2">
              <span className="text-white text-base">Regulatory Risk:</span>
              <span className="text-gray-500 text-xs ml-2">
                The regulatory landscape for cryptocurrencies is uncertain and
                evolving. New regulations or changes to existing ones could
                negatively impact the value and liquidity of cryptocurrencies.
              </span>
            </li>
            <li className="mb-2">
              <span className="text-white text-base">Security Risks:</span>
              <span className="text-gray-500 text-xs ml-2">
                Cryptocurrencies are susceptible to cyberattacks, hacking, and
                theft. While security measures are in place, no system is
                entirely foolproof, and you could lose your assets due to
                security breaches.
              </span>
            </li>
            <li className="mb-2">
              <span className="text-white text-base">Liquidity Risk:</span>
              <span className="text-gray-500 text-xs ml-2">
                Some cryptocurrencies may have limited liquidity, making it
                difficult to buy or sell them quickly at a desired price. This
                can exacerbate losses during periods of high volatility.
              </span>
            </li>
            <li className="mb-2">
              <span className="text-white text-base">Technological Risks:</span>
              <span className="text-gray-500 text-xs ml-2">
                Cryptocurrency systems rely on complex technology. Technical
                failures, bugs, or network issues could lead to loss of funds or
                disruption of services.
              </span>
            </li>
            <li className="mb-2">
              <span className="text-white text-base">Operational Risks:</span>
              <span className="text-gray-500 text-xs ml-2">
                Exchanges and platforms used for trading cryptocurrencies may
                experience operational failures, downtime, or other issues that
                could affect your ability to trade or access your funds.
              </span>
            </li>
            <li className="mb-2">
              <span className="text-white text-base">
                Leverage and Margin Trading:
              </span>
              <span className="text-gray-500 text-xs ml-2">
                Trading with leverage or on margin can amplify both gains and
                losses. This significantly increases the risk of losing more
                than your initial investment.
              </span>
            </li>
            <li className="mb-2">
              <span className="text-white text-base">
                No Investor Protection:
              </span>
              <span className="text-gray-500 text-xs ml-2">
                Unlike traditional financial products, cryptocurrency
                investments may not be subject to the same investor protection
                schemes or regulatory oversight.
              </span>
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            Our Service and Risk
          </h2>
          <p className="mb-2">
            While our service aims to provide expert guidance and signals with a
            high success rate, it is crucial to understand that these are for
            educational and informational purposes only. We do not provide
            financial advice, and all investment decisions are solely your
            responsibility.{" "}
            <span className="text-gray-500 text-xs ml-2">
              Past performance of signals or mentorship is not an indicator or
              guarantee of future results. The cryptocurrency market is
              unpredictable, and you should always conduct your own research and
              consult with a qualified financial professional before making any
              investment decisions.
            </span>
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            Acknowledgement
          </h2>
          <p className="mb-2">
            By using our Service, you acknowledge that you have read,
            understood, and agree to accept the inherent risks associated with
            cryptocurrency investments.{" "}
            <span className="text-gray-500 text-xs ml-2">
              You agree that the Crypto Investment Mentorship service, its
              affiliates, employees, or partners shall not be held liable for
              any losses incurred as a result of your investment decisions.
            </span>
          </p>
        </section>
      </div>
    </div>
  );
};

export default RiskDisclosure;
