'use client';

import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 py-4 px-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold text-black">Exclusive</div>
        
        <ul className="hidden md:flex gap-8 flex-1 justify-center">
          <li><a href="#" className= "text-black" >Home</a></li>
          <li><a href="#" className="text-black">Contact</a></li>
          <li><a href="#" className="text-black">About</a></li>
          <li><a href="#" className="text-black">Sign Up</a></li>
        </ul>

        <div className="flex gap-6 items-center">
          <div className="hidden sm:flex items-center bg-gray-100 px-4 py-2 rounded gap-2 w-56">
            <input 
              type="text" 
              placeholder="What are you looking for?" 
              className="bg-gray-100 flex-1 outline-none text-sm text-gray-700"
            />
            <button className="text-gray-500 hover:text-gray-700">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
          <div className="flex gap-4">
            <button className="text-xl">❤️</button>
            <button className="text-xl">🛒</button>
          </div>
        </div>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          ☰
        </button>
      </div>

      {isMenuOpen && (
        <ul className="md:hidden mt-4 space-y-2">
          <li><a href="#" className="block py-2 hover:text-red-500">Home</a></li>
          <li><a href="#" className="block py-2 hover:text-red-500">Contact</a></li>
          <li><a href="#" className="block py-2 hover:text-red-500">About</a></li>
          <li><a href="#" className="block py-2 hover:text-red-500">Sign Up</a></li>
        </ul>
      )}
    </nav>
  );
}
