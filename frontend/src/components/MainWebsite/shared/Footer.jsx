import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#EEF3FF] text-gray-800 py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo Section */}
          <div className="flex items-center">
            <img 
              src="/logo.png" 
              alt="Company Logo" 
              className="h-12 w-auto mr-4"
            />
            <span className="text-xl font-bold">GOODY SALT</span>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold mb-4 uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/" 
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link 
                  to="/products" 
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link 
                  to="/contacts" 
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Contacts
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4 uppercase tracking-wider">
              Categories
            </h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/products/sasa" 
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  SASA
                </Link>
              </li>
              <li>
                <Link 
                  to="/products/masa" 
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  MASA
                </Link>
              </li>
              <li>
                <Link 
                  to="/products/iodized-salt" 
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Iodized Salt
                </Link>
              </li>
              <li>
                <Link 
                  to="/products/lite-salt" 
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Lite Salt
                </Link>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="text-lg font-semibold mb-4 uppercase tracking-wider">
              Follow Us
            </h3>
            <div className="flex space-x-4">
              <a 
                href="https://instagram.com/saudisalt" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 mt-12 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            © {currentYear} GOODY SALT. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
