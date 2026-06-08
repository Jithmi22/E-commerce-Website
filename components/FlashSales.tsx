'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function FlashSales() {
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 23,
    minutes: 19,
    seconds: 56,
  });

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const products = [
    { 
      id: 1, 
      name: 'HAVIT HV-G92 Gamepad', 
      price: 120, 
      originalPrice: 160, 
      rating: 5, 
      reviews: 88, 
      discount: 40,
      image: '/images/gamepad.png' // Update with your image path
    },
    { 
      id: 2, 
      name: 'AK-900 Wired Keyboard', 
      price: 960, 
      originalPrice: 1160, 
      rating: 4, 
      reviews: 75, 
      discount: 35,
      image: '/images/keyboard.png' // Update with your image path
    },
    { 
      id: 3, 
      name: 'IPS LCD Gaming Monitor', 
      price: 370, 
      originalPrice: 400, 
      rating: 5, 
      reviews: 99, 
      discount: 30,
      image: '/images/gaming-monitor.png' // Update with your image path
    },
    { 
      id: 4, 
      name: 'S-Series Comfort Chair', 
      price: 375, 
      originalPrice: 400, 
      rating: 4, 
      reviews: 99, 
      discount: 25,
      image: '/images/chair.png' // Update with your image path
    },
    { 
      id: 5, 
      name: 'S-Series Comfort Chair Pro', 
      price: 375, 
      originalPrice: 400, 
      rating: 5, 
      reviews: 99, 
      discount: 25,
      image: '/images/chair.png' // Update with your image path
    },
  ];

  const handlePrev = () => {
    setCurrentSlide(Math.max(0, currentSlide - 1));
  };

  const handleNext = () => {
    setCurrentSlide(Math.min(products.length - 4, currentSlide + 1));
  };

  const visibleProducts = products.slice(currentSlide, currentSlide + 4);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>★</span>
    ));
  };

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex items-center gap-4 mb-4">
          <div className="w-5 h-10 bg-red-500 rounded-sm"></div>
          <span className="text-red-500 font-semibold text-sm">Today's</span>
        </div>

        {/* Title and Timer Section */}
        <div className="flex justify-between items-start mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black">Flash Sales</h2>
          
          <div className="flex gap-3 text-center items-start">
            <div>
              <p className="text-xs text-black mb-1">Days</p>
              <div className="text-3xl font-bold text-black">{String(timeLeft.days).padStart(2, '0')}</div>
            </div>
            <div className="text-3xl font-bold text-black">:</div>
            <div>
              <p className="text-xs text-black mb-1">Hours</p>
              <div className="text-3xl font-bold text-black">{String(timeLeft.hours).padStart(2, '0')}</div>
            </div>
            <div className="text-3xl font-bold text-black">:</div>
            <div>
              <p className="text-xs text-black mb-1">Minutes</p>
              <div className="text-3xl font-bold text-black">{String(timeLeft.minutes).padStart(2, '0')}</div>
            </div>
            <div className="text-3xl font-bold text-black">:</div>
            <div>
              <p className="text-xs text-black mb-1">Seconds</p>
              <div className="text-3xl font-bold text-black">{String(timeLeft.seconds).padStart(2, '0')}</div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-2">
            <button 
              onClick={handlePrev}
              className="p-2 hover:bg-gray-100 rounded-full transition"
              disabled={currentSlide === 0}
            >
              <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              onClick={handleNext}
              className="p-2 hover:bg-gray-100 rounded-full transition"
              disabled={currentSlide >= products.length - 4}
            >
              <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {visibleProducts.map((product) => (
            <div key={product.id} className="group">
              {/* Product Card */}
              <div className="bg-gray-100 rounded-lg relative overflow-hidden mb-4">
                {/* Discount Badge */}
                <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold z-10">
                  -{product.discount}%
                </div>

                {/* Wishlist and Eye Icons */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
                  <button className="bg-white rounded-full p-2 hover:bg-gray-200 transition">
                    <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                  <button className="bg-white rounded-full p-2 hover:bg-gray-200 transition">
                    <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                </div>

                {/* Product Image */}
                <div className="w-full h-48 relative bg-gray-100 flex items-center justify-center">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={150}
                    height={150}
                    className="object-contain"
                  />
                </div>

                {/* Add to Cart Button - Visible on hover */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-0 left-0 right-0">
                  <button className="w-full bg-black text-white py-2 font-semibold hover:bg-gray-800">
                    Add To Cart
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <h3 className="font-semibold text-sm mb-2 text-black">{product.name}</h3>
              
              {/* Price */}
              <div className="flex gap-2 mb-2">
                <span className="text-red-500 font-bold">${product.price}</span>
                <span className="text-gray-400 line-through text-sm">${product.originalPrice}</span>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {renderStars(product.rating)}
                </div>
                <span className="text-sm text-gray-600">({product.reviews})</span>
              </div>
            </div>
          ))}
        </div>

        {/* View All Products Button */}
        <div className="flex justify-center">
          <button className="bg-red-500 hover:bg-red-600 text-white px-12 py-3 rounded font-semibold transition">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
