import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';

const Menu = ({ addToCart, cart }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock API call - in a real app, this would be an actual API endpoint
  useEffect(() => {
    const mockProducts = [
      {
        id: 1,
        name: "Hot Americano",
        description: "Strong espresso with hot water for a bold flavor.",
        price: 2.99,
        category: "hot",
        image: "https://i.pinimg.com/1200x/8b/45/f3/8b45f3e93b37c0e4bdb1548f69c8c04f.jpg"
      },
      {
        id: 2,
        name: "Hot Latte",
        description: "Smooth espresso with steamed milk and foam.",
        price: 3.49,
        category: "hot",
        image: "https://i.pinimg.com/1200x/33/9d/6a/339d6a1c33de0834a23a9e6d4c4e507a.jpg"
      },
      {
        id: 3,
        name: "Cappuccino",
        description: "Classic espresso drink with frothy milk foam.",
        price: 3.25,
        category: "hot",
        image: "https://i.pinimg.com/1200x/3e/8c/7a/3e8c7a6a25e5a2b9636e47b341e17664.jpg"
      },
      {
        id: 4,
        name: "Caffe Misto",
        description: "Classic espresso drink with frothy milk foam.",
        price: 3.25,
        category: "hot",
        image: "https://i.pinimg.com/1200x/0c/67/ae/0c67ae6ff89b5b6f1e93cfcd6f6652e0.jpg"
      },
      {
        id: 5,
        name: "Hot Matcha",
        description: "Classic espresso drink with frothy milk foam.",
        price: 3.25,
        category: "hot",
        image: "https://i.pinimg.com/1200x/ef/71/43/ef7143aee4cf97d3c9b5f8191e4a1d31.jpg"
      },
      {
        id: 6,
        name: "White Chocolate Mocha",
        description: "Classic espresso drink with frothy milk foam.",
        price: 3.25,
        category: "hot",
        image: "https://i.pinimg.com/1200x/aa/b3/74/aab374f5580b8729398e4ac3d4b8231c.jpg"
      },
      {
        id: 7,
        name: "Hot Chocolate",
        description: "Classic espresso drink with frothy milk foam.",
        price: 3.25,
        category: "hot",
        image: "https://i.pinimg.com/1200x/ef/f4/0a/eff40aa2a38b4c5139b2d7bce02dfb0e.jpg"
      },
      {
        id: 8,
        name: "Caramel Macchiato",
        description: "Classic espresso drink with frothy milk foam.",
        price: 3.25,
        category: "hot",
        image: "https://i.pinimg.com/1200x/a5/b2/48/a5b248e627a62ec0d7b8c49e06a8e3a4.jpg"
      },
      {
        id: 10,
        name: "Ice Latte",
        description: "Chilled espresso over ice with cold milk.",
        price: 3.99,
        category: "iced",
        image: "https://i.pinimg.com/1200x/ab/1a/1b/ab1a1b2f52f8b1e09e7dfb7a1e2b39a1.jpg"
      },
      {
        id: 11,
        name: "Cream Protein",
        description: "Chilled espresso over ice with cold milk.",
        price: 3.99,
        category: "iced",
        image: "https://i.pinimg.com/1200x/9a/fb/4c/9afb4c4d2b18e493c87293df82735a27.jpg"
      },
      {
        id: 12,
        name: "Raspberry Cream",
        description: "Espresso, chocolate, and milk served over ice.",
        price: 4.25,
        category: "iced",
        image: "https://i.pinimg.com/1200x/f8/7d/6f/f87d6fa13f0e5ad5b6ce9a68e8e5f93f.jpg"
      },
      {
        id: 13,
        name: "Matcha Latte",
        description: "Slow-steeped coffee served cold and smooth.",
        price: 3.75,
        category: "iced",
        image: "https://i.pinimg.com/1200x/34/2a/21/342a21bfb1b5e09a7b32c51a9a182bbf.jpg"
      },
      {
        id: 14,
        name: "Vanilla Sweet Cream",
        description: "Chilled espresso over ice with cold milk.",
        price: 3.99,
        category: "iced",
        image: "https://i.pinimg.com/1200x/af/89/4c/af894c47e0e7c0f927adf3ed46b76ac5.jpg"
      },
      {
        id: 15,
        name: "Brown Sugar",
        description: "Chilled espresso over ice with cold milk.",
        price: 3.99,
        category: "iced",
        image: "https://i.pinimg.com/1200x/45/3f/2a/453f2a621be7d2f5b2fdfb941eac7f56.jpg"
      },
      {
        id: 16,
        name: "Ice Chocolate",
        description: "Chilled espresso over ice with cold milk.",
        price: 3.99,
        category: "iced",
        image: "https://i.pinimg.com/1200x/fd/32/7e/fd327e47bca41dcbf7f3b4bcae8164a9.jpg"
      },
      {
        id: 17,
        name: "Caramel Macchiato",
        description: "Chilled espresso over ice with cold milk.",
        price: 3.99,
        category: "iced",
        image: "https://i.pinimg.com/1200x/23/43/ab/2343ab8834c3adab0bfa5c89a1c9ffac.jpg"
      },
      {
        id: 18,
        name: "Pecan Crunch Oatmilk Latte",
        description: "Chilled espresso over ice with cold milk.",
        price: 3.99,
        category: "iced",
        image: "https://i.pinimg.com/1200x/d4/7e/99/d47e999e37b43126cfbb8b4423a6c4ab.jpg"
      },
      {
        id: 18,
        name: "Pecan Crunch Oatmilk Latte",
        description: "Chilled espresso over ice with cold milk.",
        price: 3.99,
        category: "iced",
        image: "https://i.pinimg.com/1200x/d4/7e/99/d47e999e37b43126cfbb8b4423a6c4ab.jpg"
      },
      {
      id: 18,
      name: "Mango Juice",
      description: "Fresh mango blended into a sweet tropical drink.",
      price: 2.5,
      category: "fruit",
      image: "https://example.com/images/mango-juice.jpg"
    },
    {
      id: 19,
      name: "Orange Juice",
      description: "Freshly squeezed orange juice full of vitamin C.",
      price: 2.25,
      category: "fruit",
      image: "https://example.com/images/orange-juice.jpg"
    },
    {
      id: 20,
      name: "Strawberry Juice",
      description: "Refreshing strawberry juice made from fresh berries.",
      price: 2.75,
      category: "fruit",
      image: "https://example.com/images/strawberry-juice.jpg"
    },
    {
      id: 21,
      name: "Apple Juice",
      description: "Fresh apple juice made from crisp apples.",
      price: 2.75,
      category: "fruit",
      image: "https://example.com/images/apple-juice.jpg"
    },
    {
      id: 22,
      name: "Grape Juice",
      description: "Rich grape juice made from fresh grapes.",
      price: 2.75,
      category: "fruit",
      image: "https://example.com/images/grape-juice.jpg"
    },
    {
      id: 23,
      name: "Banana Juice",
      description: "Creamy banana juice blended to perfection.",
      price: 2.75,
      category: "fruit",
      image: "https://example.com/images/banana-juice.jpg"
    },
    {
      id: 24,
      name: "Papaya Juice",
      description: "Smooth papaya juice made from tropical fruit.",
      price: 2.75,
      category: "fruit",
      image: "https://example.com/images/papaya-juice.jpg"
    },
    {
      id: 25,
      name: "Watermelon Juice",
      description: "Refreshing watermelon juice made from fresh slices.",
      price: 2.75,
      category: "fruit",
      image: "https://example.com/images/watermelon-juice.jpg"
    },
    {
      id: 26,
      name: "Pineapple Juice",
      description: "Sweet pineapple juice full of tropical flavor.",
      price: 2.75,
      category: "fruit",
      image: "https://example.com/images/pineapple-juice.jpg"
    },
    {
      id: 27,
      name: "Kiwi Juice",
      description: "Tangy kiwi juice made from fresh green kiwis.",
      price: 2.75,
      category: "fruit",
      image: "https://example.com/images/kiwi-juice.jpg"
    },
    {
      id: 28,
      name: "Blueberry Juice",
      description: "Rich blueberry juice made from fresh berries.",
      price: 2.75,
      category: "fruit",
      image: "https://example.com/images/blueberry-juice.jpg"
    },
    {
      id: 29,
      name: "Avocado Juice",
      description: "Smooth avocado juice with a creamy texture.",
      price: 2.75,
      category: "fruit",
      image: "https://example.com/images/avocado-juice.jpg"
    }

      
      

    ];

    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
  }, []);

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'hot', name: 'Hot Drink' },
    { id: 'iced', name: 'Ice Drink' },
    { id: 'fruit', name: 'Fruit Juice' }
  ];

  const filterProducts = (category = selectedCategory, query = searchQuery) => {
    let filtered = products;

    if (category !== 'all') {
      filtered = filtered.filter(product => product.category === category);
    }

    if (query) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    filterProducts(category, searchQuery);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    filterProducts(selectedCategory, query);
  };

  const isInCart = (productId) => {
    return cart.some(item => item.id === productId);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Our Menu</h1>

      {/* Search and Filter Section */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <SearchBar products={products} onSearch={handleSearch} />
          
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition ${
                  selectedCategory === category.id
                    ? 'bg-amber-600 text-white'
                    : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600">No products found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
              inCart={isInCart(product.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Menu;