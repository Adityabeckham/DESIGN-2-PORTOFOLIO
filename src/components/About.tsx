'use client';

import React from 'react';
import Image from 'next/image';
import JelloTitle from '@/components/JelloTitle';

export default function About() {
  const stats = [
    { value: '1+', label: 'Learning Path' },
    { value: '24', label: 'Projects Build' },
    { value: '4+', label: 'Internships & Programs Completed' },
  ];

  const badges = [
    'Aspiring Software Engineer',
    'Frontend → Backend',
    'On the Journey to SWE',
    'Collaborative Team',
  ];

  return (
    <section id="about" className="sky-section py-20 md:py-24 px-5 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-12 text-center max-w-2xl mx-auto reveal-on-scroll">
          <span className="wingly-pill-badge mb-3">get to know me</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white drop-shadow-sm">
            <JelloTitle text="</AboutMe>" />
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Profile Card */}
          <div className="lg:col-span-5 reveal-on-scroll">
            <div className="wingly-card p-5 md:p-6">
              <div className="relative w-full h-[320px] sm:h-[360px] rounded-2xl overflow-hidden mb-3 bg-[#e6eff7]">
                <Image
                  src="/assets/images/profile/foto-about.png"
                  alt="Aditya Beckham"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover"
                />
              </div>
              <p className="text-center text-sm font-semibold opacity-70 mb-4 tracking-wide">
                that&apos;s me!
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {badges.map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#3576b8]/10 dark:bg-white/10 border border-[#3576b8]/15 dark:border-white/15"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Bio & Stats */}
          <div className="lg:col-span-7 flex flex-col gap-5 reveal-on-scroll">
            <div className="wingly-card p-6 md:p-8 flex flex-col gap-4">
              <p className="text-base sm:text-lg md:text-xl font-medium leading-relaxed">
                Hi! Aku <strong>Aditya Beckham</strong> — sedang dalam perjalanan fokus menjadi{' '}
                <strong className="text-[#2b6bb0] dark:text-[#e4fa6e]">Software Engineer (Full-Stack Web)</strong>.
                Aku percaya bahwa menjadi engineer yang solid bukan cuma bisa ngoding — tapi paham cara merancang
                sistem yang scalable, dan memecahkan masalah nyata di industry.
              </p>
              <p className="text-sm sm:text-base opacity-85 leading-relaxed">
                <strong>Progress perjalananku sejauh ini:</strong> mulai dari belajar dasar HTML/CSS/JS (Dicoding &amp; KOMDIGI),
                lanjut ke AI &amp; Backend Fundamentals (IDCamp IOH), lalu ke jalur Full-Stack intensive di{' '}
                <strong>DBS Foundation Coding Camp</strong> (Node.js, Express, PostgreSQL, Supabase, Agile Scrum),
                dan yang terbaru internship Web Developer di <strong>Mahreen Indonesia</strong> bikin company profile,
                studio portal, sampai admin UI pakai React + Tailwind + Figma handoff.
              </p>
              <p className="text-sm sm:text-base opacity-85 leading-relaxed">
                <strong>Fokusku saat ini:</strong> dalemin ekosistem <strong>React / Next.js</strong> di sisi frontend,
                arsitektur <strong>RESTful API &amp; Database design</strong> di backend, <strong>cloud deployment</strong>
                (Railway, Vercel, Supabase), dan integrasi AI untuk mempercepat development workflow. Target jangka pendek:
                makin sering ikut program &amp; internship profesional, target jangka panjang: jadi Full-Stack Software Engineer
                yang bikin produk benar-benar dipakai orang.
              </p>
            </div>

            {/* Wingly Dark Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="dark-card p-5">
                  <h3 className="text-3xl font-extrabold text-[#e4fa6e] leading-none mb-1.5">
                    {s.value}
                  </h3>
                  <p className="text-xs text-white/75 font-medium leading-snug">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="mailto:abfirmansyah01@gmail.com"
                className="inline-flex items-center justify-center gap-2.5 bg-[#e4fa6e] text-[#141a14] font-bold text-sm px-6 py-3 rounded-full shadow-lg hover:-translate-y-0.5 transition-all w-full sm:w-auto"
              >
                Let&apos;s Collaborate &amp; Oppourtunity
              </a>
              <a
                href="#experience"
                className="inline-flex items-center justify-center gap-2.5 bg-[#1d221c] text-white hover:text-[#e4fa6e] font-semibold text-sm px-6 py-3 rounded-full border border-white/15 shadow-md hover:-translate-y-0.5 transition-all w-full sm:w-auto"
              >
                See My Journey
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
