import React from "react";
import Head from "next/head";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-8">
      <Head>
        <title>Terms of Service - Crypto Investment Mentorship</title>
        <meta
          name="description"
          content="Terms of Service for Sri Lankan Crypto Investment Mentorship Service."
        />
      </Head>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-6">Terms of Service</h1>
        <p className="mb-4">Last Updated: November 6, 2025</p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            1. Acceptance of Terms
          </h2>
          <p className="mb-2">
            By accessing and using the Crypto Investment Mentorship service
            ("Service"), you agree to be bound by these Terms of Service
            ("Terms"), all applicable laws and regulations, and agree that you
            are responsible for compliance with any applicable local laws. If
            you do not agree with any of these terms, you are prohibited from
            using or accessing this site. The materials contained in this
            website are protected by applicable copyright and trademark law.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            2. Service Description
          </h2>
          <p className="mb-2">
            Our Service provides mentorship, daily trading signals, educational
            content, and support for individuals in Sri Lanka interested in
            cryptocurrency investment. This includes guidance on setting up
            exchange accounts, converting LKR to USDT, and understanding trading
            strategies. We aim for a 90% success rate with our signals, but past
            performance is not indicative of future results.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            3. User Obligations
          </h2>
          <ul className="list-disc list-inside ml-4">
            <li className="mb-2">
              You must be at least 18 years old to use this Service.
            </li>
            <li className="mb-2">
              You agree to provide accurate and complete information when
              registering for the Service.
            </li>
            <li className="mb-2">
              You are responsible for maintaining the confidentiality of your
              account information.
            </li>
            <li className="mb-2">
              You agree not to use the Service for any unlawful purpose or in
              any way that could damage, disable, overburden, or impair the
              Service.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            4. Fees and Payments
          </h2>
          <p className="mb-2">
            The Service requires a one-time fee of ₨5,000 for lifetime VIP
            access, which includes 5 USDT free investment credit, daily AI bot
            trading signals, complete Binance setup help, video tutorials, LKR
            to USDT conversion guide, and 1-on-1 video call support. All fees
            are non-refundable unless otherwise stated.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            5. Disclaimer of Warranties
          </h2>
          <p className="mb-2">
            The Service is provided on an "as is" and "as available" basis. We
            make no warranties, expressed or implied, and hereby disclaim and
            negate all other warranties, including without limitation, implied
            warranties or conditions of merchantability, fitness for a
            particular purpose, or non-infringement of intellectual property or
            other violation of rights. Further, we do not warrant or make any
            representations concerning the accuracy, likely results, or
            reliability of the use of the materials on its Internet web site or
            otherwise relating to such materials or on any sites linked to this
            site.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            6. Limitation of Liability
          </h2>
          <p className="mb-2">
            In no event shall the Crypto Investment Mentorship service or its
            suppliers be liable for any damages (including, without limitation,
            damages for loss of data or profit, or due to business
            interruption,) arising out of the use or inability to use the
            materials on the Service's Internet site, even if the Crypto
            Investment Mentorship service or a Crypto Investment Mentorship
            service authorized representative has been notified orally or in
            writing of the possibility of such damage. Because some
            jurisdictions do not allow limitations on implied warranties, or
            limitations of liability for consequential or incidental damages,
            these limitations may not apply to you.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            7. Governing Law
          </h2>
          <p className="mb-2">
            Any claim relating to the Crypto Investment Mentorship service's
            website shall be governed by the laws of Sri Lanka without regard to
            its conflict of law provisions.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            8. Changes to Terms
          </h2>
          <p className="mb-2">
            We reserve the right to revise these Terms at any time without
            notice. By using this website you are agreeing to be bound by the
            then current version of these Terms of Service.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsOfService;
