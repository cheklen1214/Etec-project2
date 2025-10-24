import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = ({ cart, isLoggedIn, user, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <header className="bg-amber-900 text-white shadow-lg sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-amber-100 flex items-center">
            <span className="mr-2">☕</span>
            CoffeeShop
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link 
              to="/" 
              className="hover:text-amber-200 transition font-medium py-2 border-b-2 border-transparent hover:border-amber-200"
            >
              Home
            </Link>
            <Link 
              to="/menu" 
              className="hover:text-amber-200 transition font-medium py-2 border-b-2 border-transparent hover:border-amber-200"
            >
              Menu
            </Link>
            <Link 
              to="/about" 
              className="hover:text-amber-200 transition font-medium py-2 border-b-2 border-transparent hover:border-amber-200"
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className="hover:text-amber-200 transition font-medium py-2 border-b-2 border-transparent hover:border-amber-200"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            {/* Auth Links */}
            {isLoggedIn ? (
              <div className="hidden md:flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-amber-700 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-amber-100">Hello, {user?.name}</span>
                </div>
                <button 
                  onClick={onLogout}
                  className="bg-amber-700 hover:bg-amber-600 px-4 py-2 rounded-lg transition font-medium"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden md:flex space-x-3">
                <Link 
                  to="/login" 
                  className="bg-amber-700 hover:bg-amber-600 px-4 py-2 rounded-lg transition font-medium"
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-amber-800 hover:bg-amber-700 px-4 py-2 rounded-lg transition font-medium"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Cart */}
            <div className="relative">
              <button 
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="relative p-2 hover:bg-amber-800 rounded-lg transition"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5.5M7 13l2.5 5.5m0 0L17 21" />
                </svg>
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center font-bold">
                    {cartItemCount}
                  </span>
                )}
              </button>

              {/* Cart Dropdown */}
              {isCartOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50 border border-amber-200">
                  <div className="p-4">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="text-lg font-semibold text-gray-800">Your Cart</h3>
                      <span className="text-sm text-gray-600">{cartItemCount} items</span>
                    </div>
                    
                    {cart.length === 0 ? (
                      <div className="text-center py-4">
                        <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-amber-600">🛒</span>
                        </div>
                        <p className="text-gray-600">Your cart is empty</p>
                      </div>
                    ) : (
                      <>
                        <div className="max-h-60 overflow-y-auto">
                          {cart.map(item => (
                            <div key={item.id} className="flex items-center py-3 border-b border-amber-100 last:border-b-0">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-12 h-12 object-cover rounded-lg"
                              />
                              <div className="ml-3 flex-1">
                                <p className="font-medium text-gray-800 text-sm">{item.name}</p>
                                <div className="flex justify-between items-center mt-1">
                                  <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                                  <p className="font-semibold text-amber-700 text-sm">
                                    ${(item.price * item.quantity).toFixed(2)}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        {/* Cart Total */}
                        <div className="border-t border-amber-100 pt-3 mt-3">
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-gray-600">Subtotal:</span>
                            <span className="font-semibold text-gray-800">${totalPrice.toFixed(2)}</span>
                          </div>
                          
                          <div className="space-y-2">
                            <Link 
                              to="/cart" 
                              className="block w-full bg-amber-600 hover:bg-amber-700 text-white text-center py-2 rounded-lg transition font-medium"
                              onClick={() => setIsCartOpen(false)}
                            >
                              View Full Cart
                            </Link>
                            <Link 
                              to={isLoggedIn ? "/checkout" : "/login"} 
                              className="block w-full bg-amber-500 hover:bg-amber-600 text-white text-center py-2 rounded-lg transition font-medium"
                              onClick={() => setIsCartOpen(false)}
                            >
                              {isLoggedIn ? 'Proceed to Checkout' : 'Login to Checkout'}
                            </Link>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 hover:bg-amber-800 rounded-lg transition"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-amber-700 pt-4">
            <nav className="flex flex-col space-y-4">
              <Link 
                to="/" 
                className="hover:text-amber-200 transition font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/menu" 
                className="hover:text-amber-200 transition font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Menu
              </Link>
              <Link 
                to="/about" 
                className="hover:text-amber-200 transition font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                to="/contact" 
                className="hover:text-amber-200 transition font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              
              {/* Mobile Auth Links */}
              {!isLoggedIn ? (
                <div className="flex space-x-3 pt-2">
                  <Link 
                    to="/login" 
                    className="flex-1 bg-amber-700 hover:bg-amber-600 text-center py-2 rounded transition font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link 
                    to="/register" 
                    className="flex-1 bg-amber-800 hover:bg-amber-700 text-center py-2 rounded transition font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Register
                  </Link>
                </div>
              ) : (
                <div className="pt-2 border-t border-amber-700">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-8 h-8 bg-amber-700 rounded-full flex items-center justify-center">
                      <span className="text-sm font-semibold">
                        {user?.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="text-amber-100">Hello, {user?.name}</span>
                  </div>
                  <button 
                    onClick={() => {
                      onLogout();
                      setIsMenuOpen(false);
                    }}
                    className="w-full bg-amber-700 hover:bg-amber-600 text-center py-2 rounded transition font-medium"
                  >
                    Logout
                  </button>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>

      {/* Overlay for cart dropdown */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 z-30"
          onClick={() => setIsCartOpen(false)}
        ></div>
      )}
    </header>
  );
};

export default Header;