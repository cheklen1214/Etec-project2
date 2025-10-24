import React from 'react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Home = () => {
  const featuredProducts = [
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
  ];
   const slides = [
    {
      id: 1,


      image: "https://scontent.fpnh5-2.fna.fbcdn.net/v/t39.30808-6/540288926_1077650707850528_6206245510443374897_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=86c6b0&_nc_eui2=AeHdJ1VQEn-ypQGqxuqfrY8TdPB1e7ld1mV08HV7uV3WZXHgRYUxVmvl7g-jlNA9uG1mhH1M_m77QpNqw3lHU-vP&_nc_ohc=ZkoAsbwDzwAQ7kNvwEhqDeL&_nc_oc=AdkvrW3JyoWHsZx1JRZh_L5pkMrDTXro7tLMPk_BJvwo_DeMzkS71mmVvdUiIWmoVR0&_nc_zt=23&_nc_ht=scontent.fpnh5-2.fna&_nc_gid=fdxDZJYGpHX4Tg-9f4zeiQ&oh=00_AfdzkAApbkCoBY0ipY_N8cXdFOIb9XUenL1jQBKERGSYtQ&oe=68F1CF1B"
    },
    {
      id: 2,
    

      image: "https://scontent.fpnh5-3.fna.fbcdn.net/v/t39.30808-6/504525384_4106178416337733_7269126783116441615_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=86c6b0&_nc_eui2=AeGUFSnF-cbZC8v7NerSvZFKZPoSi4JbLqVk-hKLglsupTBcyA4OJi2JQ-QZtGgAPjUJHnsIJcV6xmwXhnGdHAGj&_nc_ohc=7aWTJebW_JQQ7kNvwFz8k6_&_nc_oc=AdkywIEnSfPWF2F2vPGPhNgkQCuFCK_X-Y9FI533AD_Ql7Njm-eeLzdc6P2rwjxb3KU&_nc_zt=23&_nc_ht=scontent.fpnh5-3.fna&_nc_gid=FTBUjGZb4HKk9ncqQ6QCng&oh=00_AfcE6L4TJDE-vDapyFoTEYICKPk62KXkJ9kAaSfrczXbpw&oe=68F1B35A"
    },
    {
      id: 3,

      image: "https://scontent.fpnh5-1.fna.fbcdn.net/v/t39.30808-6/484850155_950972003851733_4694915351315261968_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=86c6b0&_nc_eui2=AeHYA2N2pw43K0dzGdOuLx-N3ouboXEi2bzei5uhcSLZvCk8LobhJPspdbM58u30XVBF3oXS354Y7HXya3IC3v59&_nc_ohc=1eUIHfY0GKIQ7kNvwFrQiSW&_nc_oc=AdkLHQtdGrD52apCeqo1lIe_nSA-NSRRo2ULJBCTDmIkrQn1pn-DdElOZIBLeTYHQqw&_nc_zt=23&_nc_ht=scontent.fpnh5-1.fna&_nc_gid=Ag2zIdCuuAWSENthlDPMpA&oh=00_AfdK1dswvjkyfJOa1Z8PQDSzeivIo19cMfNYOxb8Gu16Lw&oe=68F1CF22"
    }
  ];

  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  // Auto-advance slides
  useEffect(() => {
    if (!autoPlay) return;
    
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    
    return () => clearInterval(interval);
  }, [autoPlay, slides.length]);

  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  const goToSlide = (index) => {
    setCurrent(index);
  };
  

  return (
    <>
    <div>
      {/* Hero Section */}
      <section className=" text-white ">
  
        
     <div className="max-w-full mx-auto">
      <div className="relative overflow-hidden ">
        {/* Slides */}
        <div className="relative h-96 md:h-[750px]">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                index === current ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className=" absolute inset-0  from-black/70 to-transparent" />
    
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full z-10 transition"
          aria-label="Previous slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full z-10 transition"
          aria-label="Next slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition ${
              index === current ? 'bg-white' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>



        {/* Auto-play toggle */}
        <button
          className="absolute top-0 mt-40  bg-gray-1000 min-h-screen w-full flex place-content-center items-center"
        >
        <div className="container mx-auto px-4 text-center">
          {/* <h1 className="text-5xl text-amber-600 font-bold mb-6">Welcome to CoffeeShop</h1>
          <p className="text-xl mb-8 text-amber-100">
            Discover the finest coffee blends and delicious pastries
          </p> */}
          <Link 
            to="/menu" 
            className="bg-amber-500 hover:bg-amber-400 text-amber-900 font-bold py-3 px-8 rounded-lg text-lg transition"
          >
            Explore Menu
          </Link>
        </div>
        </button>
      </div>
      <section className="py-16 bg-white">
  <div className="container mx-auto px-4">
    <h2 className="text-4xl font-bold text-center mb-12 text-amber-700">
      sdvfl;d'sdsesfl
    </h2>

    {/* Cards Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* ☕️ Hot Drinks */}
      <div className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
        <img
          src="https://i.pinimg.com/736x/77/43/93/7743932828a926041d790886372aa630.jpg"
          alt="Hot Drinks"
          className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to- from-black/70 via-black/30 to-transparent flex flex-col justify-end text-center text-white p-6 transition duration-500 group-hover:from-black/80">
          <div className="text-5xl mb-2"></div>
          <h3 className="text-2xl font-semibold mb-2">Hot Drinks</h3>
          <p className="text-gray-200 text-sm">
            Enjoy rich and creamy coffees, brewed to perfection for your perfect cozy moment.
          </p>
        </div>
      </div>

      <div className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
        <img
          src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80"
          alt="Iced Drinks"
          className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to- from-black/70 via-black/30 to-transparent flex flex-col justify-end text-center text-white p-6 transition duration-500 group-hover:from-black/80">
          <div className="text-5xl mb-2"></div>
          <h3 className="text-2xl font-semibold mb-2">Iced Drinks</h3>
          <p className="text-gray-200 text-sm">
            Stay refreshed with our iced coffees, smoothies, and cold brews — cool and energizing.
          </p>
        </div>
      </div>

      {/* 🍓 Fruit Juice */}
      <div className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
        <img className="w-full h-72 object-cover group-hover:scale-110 transition duration-500" src="https://i.pinimg.com/736x/ab/a6/9e/aba69eec196a2abb0181c912297c6944.jpg" alt="" />
        <div className="absolute inset-0 bg-gradient-to- from-black/70 via-black/30 to-transparent flex flex-col justify-end text-center text-white p-6 transition duration-500 group-hover:from-black/80">
          <div className="text-5xl mb-2"></div>
          <h3 className="text-2xl font-semibold mb-2">Fruit Juice</h3>
          <p className="text-gray-200 text-sm">
            Freshly pressed fruit juices full of flavor, vitamins, and natural sweetness — made daily.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

    </div>
      </section>
      
      

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Featured Products
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <div key={product.id} className="bg-amber-50 rounded-lg p-6 text-center shadow-md">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-amber-700">${product.price}</span>
                  <Link 
                    to="/menu" 
                    className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded transition"
                  >
                    Order Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 bg-amber-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0 ">
              <img 
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&h=400&fit=crop"
                alt="Coffee Shop Interior"
                className="rounded-lg shadow-lg"
              />
            </div>
            <div className="md:w-1/2 md:pl-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-6 text-lg">
                Since 2010, CoffeeShop has been serving the finest coffee blends sourced from 
                sustainable farms around the world. Our passion for quality and community 
                drives everything we do.
              </p>
              <Link 
                to="/about" 
                className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-6 rounded-lg transition"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
    
    
    </>
  );
};

export default Home;