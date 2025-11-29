"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Features', href: '#features' },
    { name: 'Interviews', href: '#interviews' },
    { name: 'Student Wins', href: '#testimonials' },
    {
      name: 'Courses',
      href: '#',
      dropdown: [
        'Copywriting',
        'Stocks',
        'Freelancing',
        'Business & Finance',
        'E-commerce',
        'Content Creation + AI'
      ]
    },
    { name: 'About Andrew', href: '#' }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#050e15] py-3 border-b border-white/10' : 'bg-transparent py-5'
      }`}>
      <div className="container mx-auto px-10 md:px-32 flex justify-between items-center">
        {/* Logo Section - Text then Logo */}
        <div className="flex items-center gap-3 cursor-pointer">
          <span className="font-sans font-bold text-xl text-white tracking-tight">
            The Real World
          </span>
          <div className="relative w-10 h-10">
            <Image
              src="/assets/logo/logo.webp"
              alt="The Real World Logo"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <div key={item.name} className="relative group">
              <Link
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-white hover:text-[#ffcf23] font-inter text-[16px] font-medium transition-colors flex items-center gap-1"
              >
                {item.name}
                {item.dropdown && (
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform group-hover:rotate-180">
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </Link>

              {/* Dropdown */}
              {item.dropdown && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[500px] bg-[#050e15] border border-white/10 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <div className="p-4 grid grid-cols-2 gap-2">
                    {item.dropdown.map((subItem) => (
                      <Link
                        key={subItem}
                        href="#"
                        className="px-4 py-3 text-white hover:text-[#ffcf23] font-inter text-[16px] transition-colors hover:bg-white/5 rounded-md"
                      >
                        {subItem}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4 pl-8">
          <button className="hidden md:block font-sans text-sm font-bold text-trw-brand border border-trw-brand px-6 py-2 rounded hover:bg-trw-brand hover:text-black transition-all">
            Log in
          </button>
          <button className="bg-trw-brand hover:bg-trw-brand_hover text-black font-sans font-bold text-sm px-6 py-2 rounded transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,202,0,0.2)]">
            Join Now
          </button>
        </div>
      </div>
    </nav>
  );
};