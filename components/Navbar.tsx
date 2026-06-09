'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsAccountOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const accountMenuItems = [
    {
      label: 'Manage My Account',
      href: '/account',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
    },
    {
      label: 'My Order',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      ),
    },
    {
      label: 'My Cancellations',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: 'My Reviews',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
    },
    {
      label: 'Logout',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
      ),
    },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 py-4 px-6 relative z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand */}
        <Link href="/" className="text-2xl font-bold text-black hover:text-red-500 transition-colors">
          Exclusive
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden md:flex gap-8 flex-1 justify-center">
          <li><Link href="/" className="text-black hover:text-red-500 transition-colors">Home</Link></li>
          <li><Link href="/contact" className="text-black hover:text-red-500 transition-colors">Contact</Link></li>
          <li><Link href="/about" className="text-black hover:text-red-500 transition-colors">About</Link></li>
          <li><Link href="/signup" className="text-black hover:text-red-500 transition-colors">Sign Up</Link></li>
        </ul>

        {/* Right side icons */}
        <div className="flex gap-5 items-center relative">
          {/* Search */}
          <div className="hidden sm:flex items-center bg-gray-100 px-4 py-2 rounded gap-2 w-48">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="bg-gray-100 flex-1 outline-none text-sm text-gray-700 w-full"
            />
            <button className="text-gray-500 hover:text-gray-700 flex-shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Wishlist icon */}
          <button className="text-gray-700 hover:text-red-500 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          {/* Cart icon */}
          <button className="text-gray-700 hover:text-red-500 transition-colors relative">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">2</span>
          </button>

          {/* Account icon + dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              id="account-btn"
              onClick={() => setIsAccountOpen((prev) => !prev)}
              className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white hover:bg-red-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>

            {/* Dropdown */}
            {isAccountOpen && (
              <div
                id="account-dropdown"
                className="absolute right-0 top-full mt-2 w-56 rounded shadow-xl z-50 overflow-hidden"
                style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
              >
                {accountMenuItems.map((item) => {
                  const content = (
                    <>
                      <span className="text-white opacity-80">{item.icon}</span>
                      {item.label}
                    </>
                  );
                  const className = "w-full flex items-center gap-3 px-4 py-3 text-white text-sm hover:bg-white/10 transition-colors text-left";

                  return item.href ? (
                    <Link key={item.label} href={item.href} className={className} onClick={() => setIsAccountOpen(false)}>
                      {content}
                    </Link>
                  ) : (
                    <button key={item.label} className={className}>
                      {content}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden ml-4" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <ul className="md:hidden mt-4 space-y-2 px-2 pb-4 border-t border-gray-100 pt-4">
          <li><Link href="/" className="block py-2 hover:text-red-500" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
          <li><Link href="/contact" className="block py-2 hover:text-red-500" onClick={() => setIsMenuOpen(false)}>Contact</Link></li>
          <li><Link href="/about" className="block py-2 hover:text-red-500" onClick={() => setIsMenuOpen(false)}>About</Link></li>
          <li><Link href="/signup" className="block py-2 hover:text-red-500" onClick={() => setIsMenuOpen(false)}>Sign Up</Link></li>
        </ul>
      )}
    </nav>
  );
}
