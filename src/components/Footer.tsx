'use client';

import React from 'react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-[5] bg-[#141a14]/80 backdrop-blur-md text-white/80 border-t border-white/15 py-8 px-6 md:px-10">
      <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm">Aditya Beckham © 2026 · Junior Web Developer</p>
        <div className="flex items-center gap-4 text-sm">
          <a href="#home" onClick={scrollToTop} className="hover:text-[#e4fa6e] transition">
            Back to Top ↑
          </a>
          <span className="opacity-40">•</span>
          <a href="#guestbook" className="hover:text-[#e4fa6e] transition">
            Pin a Sticky Note 📌
          </a>
        </div>
      </div>
    </footer>
  );
}
