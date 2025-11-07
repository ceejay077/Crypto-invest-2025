import React from "react";
import Head from "next/head";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-8">
      <Head>
        <title>Privacy Policy - Crypto Investment Mentorship</title>
        <meta
          name="description"
          content="Privacy Policy for Sri Lankan Crypto Investment Mentorship Service."
        />
      </Head>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-6">Privacy Policy</h1>
        <p className="mb-4">Last Updated: November 6, 2025</p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            1. Information We Collect
          </h2>
          <p className="mb-2">
            We collect personal information that you voluntarily provide to us
            when you register on the Service, express an interest in obtaining
            information about us or our products and services, when you
            participate in activities on the Service, or otherwise when you
            contact us.
          </p>
          <ul className="list-disc list-inside ml-4">
            <li className="mb-2">
              **Personal Data:** Name, email address, phone number, and payment
              information.
            </li>
            <li className="mb-2">
              **Usage Data:** Information on how the Service is accessed and
              used (e.g., IP address, browser type, pages visited, time spent on
              pages).
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            2. How We Use Your Information
          </h2>
          <p className="mb-2">We use the information we collect or receive:</p>
          <ul className="list-disc list-inside ml-4">
            <li className="mb-2">To provide and maintain our Service.</li>
            <li className="mb-2">
              To manage your account and provide customer support.
            </li>
            <li className="mb-2">
              To send you updates, signals, and promotional communications.
            </li>
            <li className="mb-2">
              To improve our Service and develop new features.
            </li>
            <li className="mb-2">To monitor the usage of our Service.</li>
            <li className="mb-2">
              To detect, prevent and address technical issues.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            3. Sharing Your Information
          </h2>
          <p className="mb-2">
            We do not sell, trade, or otherwise transfer to outside parties your
            Personally Identifiable Information unless we provide users with
            advance notice. This does not include website hosting partners and
            other parties who assist us in operating our website, conducting our
            business, or serving our users, so long as those parties agree to
            keep this information confidential. We may also release information
            when its release is appropriate to comply with the law, enforce our
            site policies, or protect ours or others' rights, property or
            safety.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            4. Data Security
          </h2>
          <p className="mb-2">
            We implement a variety of security measures to maintain the safety
            of your personal information when you place an order or enter,
            submit, or access your personal information. Your personal
            information is contained behind secured networks and is only
            accessible by a limited number of persons who have special access
            rights to such systems, and are required to keep the information
            confidential.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            5. Your Data Protection Rights
          </h2>
          <p className="mb-2">
            Depending on your location, you may have the following data
            protection rights:
          </p>
          <ul className="list-disc list-inside ml-4">
            <li className="mb-2">
              The right to access, update or to delete the information we have
              on you.
            </li>
            <li className="mb-2">The right to rectify your information.</li>
            <li className="mb-2">
              The right to object to our processing of your Personal Data.
            </li>
            <li className="mb-2">
              The right to request that we restrict the processing of your
              personal information.
            </li>
            <li className="mb-2">The right to data portability.</li>
            <li className="mb-2">The right to withdraw consent.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-3">
            6. Changes to This Privacy Policy
          </h2>
          <p className="mb-2">
            We may update our Privacy Policy from time to time. We will notify
            you of any changes by posting the new Privacy Policy on this page.
            You are advised to review this Privacy Policy periodically for any
            changes.
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
