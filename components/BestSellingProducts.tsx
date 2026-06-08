'use client';

import Image from 'next/image';

export default function BestSellingProducts() {
  const products = [
    { 
      id: 1, 
      name: 'The north coat', 
      price: 260, 
      originalPrice: 360, 
      rating: 5, 
      reviews: 65,
      image: '/images/coat.png'
    },
    { 
      id: 2, 
      name: 'Gucci duffle bag', 
      price: 960, 
      originalPrice: 1160, 
      rating: 5, 
      reviews: 65,
      image: '/images/bag.png'
    },
    { 
      id: 3, 
      name: 'RGB liquid CPU Cooler', 
      price: 160, 
      originalPrice: 170, 
      rating: 5, 
      reviews: 65,
      image: '/images/cooler.png'
    },
    { 
      id: 4, 
      name: 'Small BookShelf', 
      price: 360, 
      originalPrice: null, 
      rating: 5, 
      reviews: 65,
      image: '/images/book-shelf.png'
    },
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>★</span>
    ));
  };

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          <div className="w-5 h-10 bg-red-500 rounded-sm"></div>
          <span className="text-red-500 font-semibold text-sm">This Month</span>
        </div>

        {/* Title and View All Button */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-black">Best Selling Products</h2>
          <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded font-semibold transition">
            View All
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="group">
              {/* Product Card */}
              <div className="bg-gray-100 rounded-lg relative overflow-hidden mb-4">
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
              </div>

              {/* Product Info */}
              <h3 className="font-semibold text-sm mb-2 text-black">{product.name}</h3>
              
              {/* Price */}
              <div className="flex gap-2 mb-2">
                <span className="text-red-500 font-bold">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-gray-400 line-through text-sm">${product.originalPrice}</span>
                )}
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
      </div>
    </section>
  );
}
