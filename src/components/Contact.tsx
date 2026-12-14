'use client';

import React from 'react';
import JelloTitle from '@/components/JelloTitle';

export default function Contact() {
  return (
    <section id="contact" className="sky-section py-20 md:py-24 px-5 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <div className="wingly-glass-panel p-8 md:p-12 reveal-on-scroll">
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <span className="wingly-pill-badge mb-3">get in touch</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white drop-shadow-sm">
              <JelloTitle text="GetinTouch();" />
            </h2>
            <p className="text-white/90 text-base mt-3">
              &quot;Learning, Silent, and Leveling Up.&quot;
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Email Card */}
            <a
              href="mailto:abfirmansyah01@gmail.com"
              className="dark-card p-5 flex items-center gap-4 transition-all hover:-translate-y-1 hover:border-[#e4fa6e]/60 group min-w-0"
            >
              <div className="w-12 h-12 rounded-xl bg-[#e4fa6e] text-[#141a14] flex items-center justify-center shrink-0 transition-transform group-hover:scale-110">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] uppercase tracking-wider text-white/55 font-semibold">
                  Email Me
                </span>
                <span className="text-sm font-semibold text-white truncate" title="abfirmansyah01@gmail.com">
                  abfirmansyah01@gmail.com
                </span>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href="https://github.com/Adityabeckham"
              target="_blank"
              rel="noreferrer"
              className="dark-card p-5 flex items-center gap-4 transition-all hover:-translate-y-1 hover:border-[#e4fa6e]/60 group min-w-0"
            >
              <div className="w-12 h-12 rounded-xl bg-[#e4fa6e] text-[#141a14] flex items-center justify-center shrink-0 transition-transform group-hover:scale-110">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] uppercase tracking-wider text-white/55 font-semibold">
                  GitHub
                </span>
                <span className="text-sm font-semibold text-white truncate" title="github.com/Adityabeckham">
                  github.com/Adityabeckham
                </span>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/aditya-beckham"
              target="_blank"
              rel="noreferrer"
              className="dark-card p-5 flex items-center gap-4 transition-all hover:-translate-y-1 hover:border-[#e4fa6e]/60 group min-w-0"
            >
              <div className="w-12 h-12 rounded-xl bg-[#e4fa6e] text-[#141a14] flex items-center justify-center shrink-0 transition-transform group-hover:scale-110">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.75a1.48 1.48 0 1 0 0 2.96 1.48 1.48 0 0 0 0-2.96z" />
                </svg>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] uppercase tracking-wider text-white/55 font-semibold">
                  LinkedIn
                </span>
                <span className="text-sm font-semibold text-white truncate" title="in/aditya-beckham">
                  in/aditya-beckham
                </span>
              </div>
            </a>

            {/* Instagram Card */}
            <a
              href="https://www.instagram.com/aditya_beckf"
              target="_blank"
              rel="noreferrer"
              className="dark-card p-5 flex items-center gap-4 transition-all hover:-translate-y-1 hover:border-[#e4fa6e]/60 group min-w-0"
            >
              <div className="w-12 h-12 rounded-xl bg-[#e4fa6e] text-[#141a14] flex items-center justify-center shrink-0 transition-transform group-hover:scale-110">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] uppercase tracking-wider text-white/55 font-semibold">
                  Instagram
                </span>
                <span className="text-sm font-semibold text-white truncate" title="@aditya_beckf">
                  @aditya_beckf
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
