import React from 'react';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">About CoffeeShop</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center mb-8">
            <div className="md:w-1/2 mb-6 md:mb-0">
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&h=400&fit=crop"
                alt="CoffeeShop Interior"
                className="rounded-lg shadow-md"
              />
            </div>
            <div className="md:w-1/2 md:pl-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2010, CoffeeShop began as a small neighborhood café with a simple mission: 
                to serve exceptional coffee while building a warm, welcoming community space.
              </p>
              <p className="text-gray-600">
                Today, we continue to honor that mission by sourcing the finest beans from sustainable 
                farms and creating a space where everyone feels at home.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-4">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Sustainable Sourcing</h3>
              <p className="text-gray-600 text-sm">
                We partner with ethical farms that prioritize environmental stewardship.
              </p>
            </div>
            
            <div className="text-center p-4">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏆</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Quality Craft</h3>
              <p className="text-gray-600 text-sm">
                Our baristas are trained to craft the perfect cup every time.
              </p>
            </div>
            
            <div className="text-center p-4">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">❤️</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Community First</h3>
              <p className="text-gray-600 text-sm">
                We believe in giving back and supporting our local community.
              </p>
            </div>
          </div>

          <div className="bg-amber-50 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Values</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-amber-700 mb-1">Quality & Excellence</h3>
                <p className="text-gray-600">
                  We never compromise on quality. From bean selection to brewing techniques, 
                  every step is carefully considered to deliver excellence.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-amber-700 mb-1">Sustainability</h3>
                <p className="text-gray-600">
                  We're committed to environmentally responsible practices, from compostable 
                  packaging to energy-efficient equipment.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-amber-700 mb-1">Community</h3>
                <p className="text-gray-600">
                  CoffeeShop is more than a business—it's a gathering place where friendships 
                  are forged and ideas are shared.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;