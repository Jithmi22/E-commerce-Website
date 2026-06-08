'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ExploreProducts() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const products = [
    { 
      id: 1, 
      name: 'Breed Dry Dog Food', 
      price: 100, 
      rating: 3, 
      reviews: 35, 
      image: '/images/food.png',
      isNew: false,
      colors: []
    },
    { 
      id: 2, 
      name: 'CANON EOS DSLR Camera', 
      price: 360, 
      rating: 4, 
      reviews: 95, 
      image: '/images/camera.png',
      isNew: false,
      colors: []
    },
    { 
      id: 3, 
      name: 'ASUS FHD Gaming Laptop', 
      price: 700, 
      rating: 5, 
      reviews: 325, 
      image: '/images/laptop.png',
      isNew: false,
      colors: []
    },
    { 
      id: 4, 
      name: 'Curaology Product Set', 
      price: 500, 
      rating: 4, 
      reviews: 145, 
      image: '/images/curology.png',
      isNew: false,
      colors: []
    },
    { 
      id: 5, 
      name: 'Kids Electric Car', 
      price: 960, 
      rating: 5, 
      reviews: 65, 
      image: '/images/car.png',
      isNew: true,
      colors: ['#DC2626', '#EF4444']
    },
    { 
      id: 6, 
      name: 'Jr. Zoom Soccer Cleats', 
      price: 1160, 
      rating: 5, 
      reviews: 35, 
      image: '/images/shoes.png',
      isNew: false,
      colors: ['#FBBF24', '#DC2626']
    },
    { 
      id: 7, 
      name: 'GPII Shooter USB Gamepad', 
      price: 660, 
      rating: 4, 
      reviews: 55, 
      image: '/images/game.png',
      isNew: true,
      colors: ['#000000', '#DC2626']
    },
    { 
      id: 8, 
      name: 'Quilted Satin Jacket', 
      price: 660, 
      rating: 5, 
      reviews: 65, 
      image: '/images/jacket.png',
      isNew: false,
      colors: ['#000000', '#DC2626']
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
          <span className="text-red-500 font-semibold text-sm">Our Products</span>
        </div>

        {/* Title and Navigation */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black">Explore Our Products</h2>
          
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
              <div className="bg-white border border-gray-200 rounded-lg relative overflow-hidden mb-4">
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
                  {product.isNew && (
                    <div className="absolute top-3 left-3 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold z-10">
                      NEW
                    </div>
                  )}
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
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {renderStars(product.rating)}
                </div>
                <span className="text-sm text-gray-600">({product.reviews})</span>
              </div>

              {/* Color Variants */}
              {product.colors.length > 0 && (
                <div className="flex gap-2 mt-2">
                  {product.colors.map((color, idx) => (
                    <div
                      key={idx}
                      className="w-4 h-4 rounded-full border border-gray-300 cursor-pointer hover:border-black transition"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              )}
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
