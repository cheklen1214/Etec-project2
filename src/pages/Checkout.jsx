import React, { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';

const Checkout = ({ cart, updateCartQuantity, removeFromCart, clearCart, isLoggedIn }) => {
  const [checkoutStep, setCheckoutStep] = useState('cart');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [shippingInfo, setShippingInfo] = useState({
    name: '',
    address: '',
    city: '',
    zipCode: '',
    phone: ''
  });

  // Redirect to login if not authenticated
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const tax = totalPrice * 0.08; // 8% tax
  const shipping = totalPrice > 0 ? 2.99 : 0; // $2.99 shipping
  const finalTotal = totalPrice + tax + shipping;

  const handleCheckout = () => {
    // Store order details before clearing cart
    setOrderDetails({
      totalPrice,
      tax,
      shipping,
      finalTotal
    });
    // Show success page and clear cart
    setOrderSuccess(true);
    clearCart();
  };

  if (orderSuccess && orderDetails) {
    const orderNumber = Math.floor(100000 + Math.random() * 900000);
    const estimatedTime = new Date(Date.now() + 0 * 60000).toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });

    return (
      <div className="min-h-screen bg-gradient-to- from-amber-50 via-orange-50 to-amber-100 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Success Card */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden mb-6 animate-fade-in">
            {/* Header with animated checkmark */}
            <div className="bg-gradient-to- from-green-400 to-emerald-500 p-8 text-center">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg animate-bounce-once">
                <svg className="w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h1 className="text-4xl font-bold text-white mb-2">Payment Successful!</h1>
              <p className="text-green-50 text-lg">Your order has been confirmed</p>
            </div>

            {/* Order Details */}
            <div className="p-8">
              <div className="bg-amber-50 rounded-xl p-6 mb-6">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="text-sm text-gray-600">Order Number</p>
                    <p className="text-2xl font-bold text-amber-800">#{orderNumber}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Estimated Ready Time</p>
                    <p className="text-2xl font-bold text-amber-800">{estimatedTime}</p>
                  </div>
                </div>
                <div className="border-t border-amber-200 pt-4">
                  <p className="text-sm text-gray-600 mb-2">Total Paid</p>
                  <p className="text-3xl font-bold text-gray-800">${orderDetails.finalTotal.toFixed(2)}</p>
                </div>
              </div>

              {/* Order Summary */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Order Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${orderDetails.totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (8%)</span>
                    <span>${orderDetails.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>${orderDetails.shipping.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-gray-800 text-lg">
                    <span>Total</span>
                    <span>${orderDetails.finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Status Steps */}
              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">Order Status</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white mr-3">✓</div>
                    <div>
                      <p className="font-medium text-gray-800">Order Placed</p>
                      <p className="text-sm text-gray-500">Payment confirmed</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white mr-3 animate-pulse">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6z"></path>
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Preparing</p>
                      <p className="text-sm text-gray-500">Your order is being prepared</p>
                    </div>
                  </div>
                  <div className="flex items-center opacity-50">
                    <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center mr-3">
                      <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"></path>
                        <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z"></path>
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-gray-600">Out for Delivery</p>
                      <p className="text-sm text-gray-400">Estimated in 20-30 minutes</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notification */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-blue-500 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
                  </svg>
                  <div>
                    <p className="font-medium text-blue-800">Confirmation Sent</p>
                    <p className="text-sm text-blue-600 mt-1">Order details have been sent to your email</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/menu"
                  className="flex-1 bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-6 rounded-lg transition text-center shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Continue Shopping
                </Link>
                <Link
                  to="/"
                  className="flex-1 bg-white border-2 border-amber-600 text-amber-600 hover:bg-amber-50 font-bold py-4 px-6 rounded-lg transition text-center"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <p className="text-gray-600 mb-2">Need help with your order?</p>
            <p className="text-amber-600 font-semibold">Contact us: (555) 123-4567</p>
          </div>
        </div>

        <style>{`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes bounce-once {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          .animate-fade-in {
            animation: fade-in 0.5s ease-out;
          }
          .animate-bounce-once {
            animation: bounce-once 0.6s ease-out;
          }
        `}</style>
      </div>
    );
  }

  if (cart.length === 0 && checkoutStep === 'cart') {
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center py-12">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-6">
            Add some delicious coffee or pastries to your cart first!
          </p>
          <Link
            to="/menu"
            className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Checkout</h1>

        {/* Simple Progress Indicator */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex justify-center items-center">
            <div className="text-center text-amber-600">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 bg-amber-600 text-white shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </div>
              <span className="text-lg font-semibold">Review Your Order</span>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Main Content */}
          <div>
            {checkoutStep === 'cart' && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Shopping Cart</h2>
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center border-b border-amber-100 pb-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="ml-4 flex-1">
                        <h3 className="font-semibold text-gray-800">{item.name}</h3>
                        <p className="text-amber-600 font-semibold">${item.price}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center"
                        >
                          -
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-4 text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex justify-end">
                  <button
                    onClick={handleCheckout}
                    className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-8 rounded-lg transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;