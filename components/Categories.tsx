'use client';

import { useState } from 'react';

export default function Categories() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const categories = [
    { name: 'Phones', icon: '📱' },
    { name: 'Computers', icon: '🖥️' },
    { name: 'SmartWatch', icon: '⌚' },
    { name: 'Camera', icon: '📷', highlight: true },
    { name: 'HeadPhones', icon: '🎧' },
    { name: 'Gaming', icon: '🎮' },
  ];

  const handlePrev = () => {
    setCurrentSlide(Math.max(0, currentSlide - 1));
  };

  const handleNext = () => {
    setCurrentSlide(Math.min(categories.length - 6, currentSlide + 1));
  };

  const visibleCategories = categories.slice(currentSlide, currentSlide + 6);

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          <div className="w-5 h-10 bg-red-500 rounded-sm"></div>
          <span className="text-red-500 font-semibold text-sm">Categories</span>
        </div>

        {/* Title and Navigation */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black">Browse By Category</h2>
          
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
              disabled={currentSlide >= categories.length - 6}
            >
              <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {visibleCategories.map((category, index) => (
            <div
              key={index}
              className={`border-2 rounded-lg p-6 text-center cursor-pointer transition ${
                category.highlight
                  ? 'bg-red-500 text-white border-red-500'
                  : 'border-gray-300 bg-white text-black hover:bg-red-500 hover:text-white hover:border-red-500'
              }`}
            >
              <div className="text-4xl mb-3">{category.icon}</div>
              <p className="font-semibold text-sm">{category.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
