import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="py-8 text-white bg-primary-black">
      <div className="container mx-auto text-center">
        <div className="flex justify-center space-x-8">
          <Link
            href="/terms-of-service"
            className="hover:text-accent-neon-lime"
          >
            Terms of Service
          </Link>
          <Link href="/privacy-policy" className="hover:text-accent-neon-lime">
            Privacy Policy
          </Link>
          <Link href="/risk-disclosure" className="hover:text-accent-neon-lime">
            Risk Disclosure
          </Link>
        </div>
        <p className="mt-8 text-gray-500">
          © 2025 Crypto Investment Mentorship. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
