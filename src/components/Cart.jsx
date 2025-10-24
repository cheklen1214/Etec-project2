import React from 'react';
import { Link } from 'react-router-dom';

const Cart = ({ cart, updateCartQuantity, removeFromCart, isLoggedIn }) => {
  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const tax = totalPrice * 0.08;
  const shipping = totalPrice > 0 ? 2.99 : 0;
  const finalTotal = totalPrice + tax + shipping;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-amber-50 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Shopping Cart</h1>
          <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🛒</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">
              Looks like you haven't added any delicious coffee or pastries to your cart yet.
            </p>
            <Link
              to="/menu"
              className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-6 rounded-lg transition"
            >
              Browse Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Shopping Cart</h1>
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Your Items</h2>
                <span className="text-gray-600">{cart.length} items</span>
              </div>
              
              <div className="space-y-6">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center border-b border-amber-100 pb-6">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    
                    <div className="ml-4 flex-1">
                      <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                      <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                      <p className="text-amber-600 font-semibold text-lg mt-2">${item.price}</p>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center hover:bg-amber-200 transition"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      
                      <span className="w-8 text-center font-semibold text-gray-800">
                        {item.quantity}
                      </span>
                      
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center hover:bg-amber-200 transition"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    
                    <div className="ml-6 text-right">
                      <p className="text-lg font-semibold text-gray-800">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 text-sm mt-2 transition"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 flex justify-between items-center">
                <Link
                  to="/menu"
                  className="text-amber-600 hover:text-amber-700 font-semibold flex items-center transition"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Continue Shopping
                </Link>
                
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to clear your cart?')) {
                      cart.forEach(item => removeFromCart(item.id));
                    }
                  }}
                  className="text-red-500 hover:text-red-700 font-semibold transition"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow-lg p-6 h-fit sticky top-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>
            
            <div className="space-y-3 mb-4">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="text-gray-800">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="border-t border-amber-100 pt-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-800">${totalPrice.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Tax (8%)</span>
                <span className="text-gray-800">${tax.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="text-gray-800">
                  {shipping > 0 ? `$${shipping.toFixed(2)}` : 'Free'}
                </span>
              </div>
              
              <div className="flex justify-between font-bold text-lg border-t border-amber-100 pt-3 mt-2">
                <span className="text-gray-800">Total</span>
                <span className="text-amber-700">${finalTotal.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="mt-6 space-y-3">
              {isLoggedIn ? (
                <Link
                  to="/checkout"
                  className="block w-full bg-amber-600 hover:bg-amber-700 text-white text-center font-bold py-3 px-4 rounded-lg transition"
                >
                  Proceed to Checkout
                </Link>
              ) : (
                <div className="space-y-3">
                  <Link
                    to="/login"
                    className="block w-full bg-amber-600 hover:bg-amber-700 text-white text-center font-bold py-3 px-4 rounded-lg transition"
                  >
                    Login to Checkout
                  </Link>
                  <p className="text-sm text-gray-600 text-center">
                    or{' '}
                    <Link to="/register" className="text-amber-600 hover:text-amber-700 font-semibold">
                      create an account
                    </Link>
                  </p>
                </div>
              )}
              
              <Link
                to="/menu"
                className="block w-full bg-amber-100 hover:bg-amber-200 text-amber-700 text-center font-bold py-3 px-4 rounded-lg transition"
              >
                Continue Shopping
              </Link>
            </div>
            
            {/* Security Badge */}
            <div className="mt-6 p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center justify-center space-x-2 text-green-700">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-semibold">Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recently Viewed Suggestions */}
        <div className="max-w-6xl mx-auto mt-12">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">You Might Also Like</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Sample suggested products */}
              {[
                {
                  id: 11,
                  name: "Iced Coffee",
                  description: "Chilled coffee with ice",
                  price: 4.25,
                  image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop"
                },
                {
                  id: 12,
                  name: "Banana Bread",
                  description: "Homemade banana bread slice",
                  price: 3.75,
                  image: "https://images.unsplash.com/photo-1585515320317-5a1fe3cafc6a?w=400&h=300&fit=crop"
                },
                {
                  id: 13,
                  name: "Hot Chocolate",
                  description: "Rich and creamy hot chocolate",
                  price: 4.00,
                  image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop"
                }
              ].map(product => (
                <div key={product.id} className="border border-amber-200 rounded-lg p-4 hover:shadow-md transition">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-32 object-cover rounded-lg mb-3"
                  />
                  <h3 className="font-semibold text-gray-800">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-amber-600 font-semibold">${product.price}</span>
                    <button className="text-amber-600 hover:text-amber-700 text-sm font-semibold">
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;