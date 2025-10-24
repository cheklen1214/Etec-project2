import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-amber-900 text-amber-100">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="text-2xl font-bold text-amber-50 flex items-center mb-4">
              <span className="mr-2">☕</span>
              CoffeeShop
            </Link>
            <p className="text-amber-200 mb-4 leading-relaxed">
              Serving the finest coffee blends and delicious pastries since 2010. 
              Your perfect cup of happiness awaits.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-amber-800 hover:bg-amber-700 rounded-full flex items-center justify-center transition"
                aria-label="Facebook"
              >
                <span className="text-lg">📘</span>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-amber-800 hover:bg-amber-700 rounded-full flex items-center justify-center transition"
                aria-label="Instagram"
              >
                <span className="text-lg">📷</span>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-amber-800 hover:bg-amber-700 rounded-full flex items-center justify-center transition"
                aria-label="Twitter"
              >
                <span className="text-lg">🐦</span>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-amber-800 hover:bg-amber-700 rounded-full flex items-center justify-center transition"
                aria-label="YouTube"
              >
                <span className="text-lg">📺</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-amber-50 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/" 
                  className="text-amber-200 hover:text-amber-50 transition flex items-center"
                >
                  <span className="mr-2">🏠</span>
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/menu" 
                  className="text-amber-200 hover:text-amber-50 transition flex items-center"
                >
                  <span className="mr-2">📋</span>
                  Menu
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className="text-amber-200 hover:text-amber-50 transition flex items-center"
                >
                  <span className="mr-2">ℹ️</span>
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="text-amber-200 hover:text-amber-50 transition flex items-center"
                >
                  <span className="mr-2">📞</span>
                  Contact
                </Link>
              </li>
              <li>
                <Link 
                  to="/cart" 
                  className="text-amber-200 hover:text-amber-50 transition flex items-center"
                >
                  <span className="mr-2">🛒</span>
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-amber-50 mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-amber-300 mr-3 mt-1">📍</span>
                <div>
                  <p className="text-amber-200">123 Coffee Street</p>
                  <p className="text-amber-200">Brew City, BC 12345</p>
                </div>
              </li>
              <li className="flex items-center">
                <span className="text-amber-300 mr-3">📞</span>
                <a 
                  href="tel:+15551234567" 
                  className="text-amber-200 hover:text-amber-50 transition"
                >
                  (555) 123-COFFEE
                </a>
              </li>
              <li className="flex items-center">
                <span className="text-amber-300 mr-3">✉️</span>
                <a 
                  href="mailto:hello@coffeeshop.com" 
                  className="text-amber-200 hover:text-amber-50 transition"
                >
                  hello@coffeeshop.com
                </a>
              </li>
              <li className="flex items-start">
                <span className="text-amber-300 mr-3 mt-1">🕒</span>
                <div>
                  <p className="text-amber-200">Mon-Fri: 6:00 AM - 9:00 PM</p>
                  <p className="text-amber-200">Sat-Sun: 7:00 AM - 10:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter & App */}
          <div>
            <h3 className="text-lg font-semibold text-amber-50 mb-4">Stay Updated</h3>
            <p className="text-amber-200 mb-4">
              Subscribe to our newsletter for exclusive offers and coffee tips!
            </p>
            
            {/* Newsletter Signup */}
            <div className="mb-6">
              <div className="flex flex-col space-y-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="px-4 py-2 rounded-lg bg-amber-800 border border-amber-600 text-amber-50 placeholder-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
                <button
                  type="button"
                  className="bg-amber-600 hover:bg-amber-500 text-amber-50 font-semibold py-2 px-4 rounded-lg transition"
                >
                  Subscribe
                </button>
              </div>
            </div>

            {/* Mobile App Download */}
            <div>
              <p className="text-amber-200 mb-3">Get our mobile app:</p>
              <div className="flex space-x-3">
                <button className="flex-1 bg-amber-800 hover:bg-amber-700 text-amber-50 py-2 px-3 rounded-lg transition text-sm font-medium flex items-center justify-center">
                  <span className="mr-2">📱</span>
                  App Store
                </button>
                <button className="flex-1 bg-amber-800 hover:bg-amber-700 text-amber-50 py-2 px-3 rounded-lg transition text-sm font-medium flex items-center justify-center">
                  <span className="mr-2">🤖</span>
                  Play Store
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-amber-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-amber-300 text-sm">
              <p>&copy; {currentYear} CoffeeShop. All rights reserved.</p>
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap justify-center space-x-6 text-sm">
              <a 
                href="#" 
                className="text-amber-300 hover:text-amber-50 transition"
              >
                Privacy Policy
              </a>
              <a 
                href="#" 
                className="text-amber-300 hover:text-amber-50 transition"
              >
                Terms of Service
              </a>
              <a 
                href="#" 
                className="text-amber-300 hover:text-amber-50 transition"
              >
                Cookie Policy
              </a>
              <a 
                href="#" 
                className="text-amber-300 hover:text-amber-50 transition"
              >
                Sitemap
              </a>
            </div>

            {/* Payment Methods */}
            <div className="flex items-center space-x-3">
              <span className="text-amber-300 text-sm mr-2">We accept:</span>
              <div className="flex space-x-2">
                <div className="w-8 h-8 bg-amber-800 rounded flex items-center justify-center">
                  <span className="text-xs">💳</span>
                </div>
                <div className="w-8 h-8 bg-amber-800 rounded flex items-center justify-center">
                  <span className="text-xs">📱</span>
                </div>
                <div className="w-8 h-8 bg-amber-800 rounded flex items-center justify-center">
                  <span className="text-xs">🏦</span>
                </div>
                <div className="w-8 h-8 bg-amber-800 rounded flex items-center justify-center">
                  <span className="text-xs">🔒</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-12 h-12 bg-amber-600 hover:bg-amber-500 text-amber-50 rounded-full shadow-lg flex items-center justify-center transition z-50"
        aria-label="Back to top"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;