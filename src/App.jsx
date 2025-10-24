import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import Cart from './components/Cart';

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load cart and user from localStorage on component mount
  useEffect(() => {
    const initializeApp = async () => {
      try {
        const savedCart = localStorage.getItem('coffeeShopCart');
        const savedUser = localStorage.getItem('coffeeShopUser');
        
        if (savedCart) {
          setCart(JSON.parse(savedCart));
        }
        
        if (savedUser) {
          const userData = JSON.parse(savedUser);
          setUser(userData);
          setIsLoggedIn(true);
        }
      } catch (error) {
        console.error('Error loading app data:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeApp();
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('coffeeShopCart', JSON.stringify(cart));
    }
  }, [cart, loading]);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCart(cart.map(item => 
      item.id === productId 
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('coffeeShopUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('coffeeShopUser');
  };

  const handleRegister = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('coffeeShopUser', JSON.stringify(userData));
  };

  // Show loading spinner while initializing
  if (loading) {
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-amber-800 text-lg">Loading CoffeeShop...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-amber-50 flex flex-col">
        <Header 
          cart={cart} 
          isLoggedIn={isLoggedIn} 
          user={user}
          onLogout={handleLogout}
          cartItemCount={getCartItemCount()}
          cartTotal={getCartTotal()}
        />
        
        <main className="flex-grow">
          <Routes>
            <Route 
              path="/" 
              element={<Home />} 
            />
            
            <Route 
              path="/menu" 
              element={
                <Menu 
                  addToCart={addToCart} 
                  cart={cart}
                  isLoggedIn={isLoggedIn}
                />
              } 
            />
            
            <Route 
              path="/about" 
              element={<About />} 
            />
            
            <Route 
              path="/contact" 
              element={<Contact />} 
            />
            
            <Route 
              path="/login" 
              element={
                <Login 
                  onLogin={handleLogin} 
                  isLoggedIn={isLoggedIn}
                />
              } 
            />
            
            <Route 
              path="/register" 
              element={
                <Register 
                  onRegister={handleRegister} 
                  isLoggedIn={isLoggedIn}
                />
              } 
            />
            
            <Route 
              path="/checkout" 
              element={
                <Checkout 
                  cart={cart} 
                  updateCartQuantity={updateCartQuantity}
                  removeFromCart={removeFromCart}
                  clearCart={clearCart}
                  isLoggedIn={isLoggedIn}
                  user={user}
                />
              } 
            />
            
            <Route 
              path="/cart" 
              element={
                <Cart 
                  cart={cart}
                  updateCartQuantity={updateCartQuantity}
                  removeFromCart={removeFromCart}
                  isLoggedIn={isLoggedIn}
                  cartTotal={getCartTotal()}
                />
              } 
            />

            {/* 404 Page - Catch all route */}
            <Route 
              path="*" 
              element={
                <div className="min-h-screen flex items-center justify-center bg-amber-50">
                  <div className="text-center">
                    <h1 className="text-6xl font-bold text-amber-600 mb-4">404</h1>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Page Not Found</h2>
                    <p className="text-gray-600 mb-8">
                      Sorry, the page you're looking for doesn't exist.
                    </p>
                    <Link 
                      to="/"
                      className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-6 rounded-lg transition"
                    >
                      Go Home
                    </Link>
                  </div>
                </div>
              } 
            />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

// Simple Link component for 404 page
const Link = ({ to, children, className, ...props }) => {
  const navigate = () => {
    window.location.href = to;
  };

  return (
    <button onClick={navigate} className={className} {...props}>
      {children}
    </button>
  );
};

export default App;