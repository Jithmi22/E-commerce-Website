'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Categories list for sidebar
  const categories = [
    "Woman's Fashion",
    "Men's Fashion",
    "Electronics",
    "Home & Lifestyle",
    "Medicine",
    "Sports & Outdoor",
    "Baby's & Toys",
    "Groceries & Pets",
    "Health & Beauty"
  ];

  // Slider data with image paths
  const slides = [
    {
      title: "iPhone 14 Series",
      discount: "Up to 10% off Voucher",
      appleLogoImage: "/images/apple-logo.png",
      heroImage: "/images/hero-img.png"
    },
    {
      title: "iPhone 14 Pro",
      discount: "Up to 15% off Voucher",
      appleLogoImage: "/images/apple-logo.png",
      heroImage: "/images/hero-img.png"
    },
    {
      title: "iPhone 14 Max",
      discount: "Up to 12% off Voucher",
      appleLogoImage: "/images/apple-logo.png",
      heroImage: "/images/hero-img.png"
    },
    {
      title: "iPhone 14 Mini",
      discount: "Up to 8% off Voucher",
      appleLogoImage: "/images/apple-logo.png",
      heroImage: "/images/hero-img.png"
    }
  ];

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentItem = slides[currentSlide];

  return (
    <div className="flex gap-0">
      {/* Left Sidebar - Categories on White Background */}
      <aside className="w-72 bg-white border-r border-gray-300 p-8">
        <nav className="space-y-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="flex items-center justify-between text-gray-800 hover:text-red-500 cursor-pointer transition-colors"
            >
              <span className="font-medium text-base">{category}</span>
              <span className="text-gray-400">›</span>
            </div>
          ))}
        </nav>
      </aside>

      {/* Right Side - Hero Banner (Black Background) */}
      <section className="flex-1 bg-black text-white">
        <div className="relative">
          <div className="grid grid-cols-2 gap-8 items-center px-12 py-12">
            {/* Left Content */}
            <div className="space-y-6 flex flex-col justify-center">
              {/* Apple Logo & Series */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 relative">
                  <Image
                    src={currentItem.appleLogoImage}
                    alt="Apple Logo"
                    fill
                    className="object-contain"
                  />
                </div>
                <p className="text-lg font-medium">{currentItem.title}</p>
              </div>

              {/* Main Heading */}
              <h1 className="text-5xl font-bold leading-tight">
                {currentItem.discount}
              </h1>

              {/* Shop Now Button */}
              <button className="flex items-center gap-2 text-white hover:opacity-80 transition-opacity w-fit">
                <span className="text-base font-medium">Shop Now</span>
                <span className="text-xl">→</span>
              </button>
            </div>

            {/* Right Image Area */}
            <div className="flex justify-center items-center">
              <Image
                src={currentItem.heroImage}
                alt="iPhone"
                width={300}
                height={300}
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 pb-6">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide ? "bg-red-500 w-8" : "bg-gray-500 w-2"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
