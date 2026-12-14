'use client';

import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import JelloTitle from '@/components/JelloTitle';

const fallingBubbles = [
  { left: '24%', size: 16, delay: '0s', duration: '4.6s' },
  { left: '38%', size: 24, delay: '0.7s', duration: '5.4s' },
  { left: '52%', size: 14, delay: '0.3s', duration: '4.2s' },
  { left: '66%', size: 22, delay: '1.1s', duration: '5.1s' },
  { left: '78%', size: 18, delay: '0.5s', duration: '4.8s' },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [projectCounter, setProjectCounter] = useState(0);

  // Count-up number
  useEffect(() => {
    const target = 24;
    const duration = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setProjectCounter(Math.floor(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Gentle mouse parallax on side cards (desktop only)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(max-width: 1279px)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      const moveX = e.clientX - window.innerWidth / 2;
      const moveY = e.clientY - window.innerHeight / 2;

      section.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax') || '0');
        el.style.transform = `translate3d(${moveX * speed}px, ${moveY * speed}px, 0)`;
      });
    };

    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" ref={sectionRef} className="sky-canvas">
      {/* Awan kabur — semua di sisi kiri, jauh dari foto */}
      <div className="soft-cloud-left" aria-hidden="true" />
      <div className="soft-cloud-far-left" aria-hidden="true" />

      <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 pt-4">
        {/* Sapaan + judul raksasa + bubble jatuh */}
        <div className="relative w-full max-w-[920px] mx-auto flex flex-col items-center">
          {fallingBubbles.map((b, idx) => (
            <span
              key={idx}
              className="hero-bubble"
              style={{
                left: b.left,
                top: '-16px',
                width: `${b.size}px`,
                height: `${b.size}px`,
                animationDelay: b.delay,
                animationDuration: b.duration,
              }}
              aria-hidden="true"
            />
          ))}

          <p className="wingly-hero-greet">Hello 👋 I&apos;m</p>

          <h1 className="wingly-hero-title">
            <JelloTitle text="ADITYA" bubbleDrop delayOffset={0.04} />
            <br />
            <JelloTitle text="BECKHAM!" bubbleDrop delayOffset={0.34} />
          </h1>
        </div>

        {/* Layout: awan+kartu kiri · foto subjek · kartu kanan */}
        <div className="hero-layout">
          {/* Tengah: sayap, awan fluffy di kiri, foto subjek, CTA */}
          <div className="center-stage">
            <svg className="wings-svg" viewBox="0 0 360 180" fill="none" aria-hidden="true">
              <path
                d="M135 110 C95 60, 65 45, 58 68 C52 85, 78 102, 95 108 C65 102, 42 108, 45 124 C48 138, 76 136, 98 132 C74 138, 62 148, 68 158 C75 168, 105 155, 135 142"
                fill="#FFFFFF"
                stroke="#181A18"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M225 110 C265 60, 295 45, 302 68 C308 85, 282 102, 265 108 C295 102, 318 108, 315 124 C312 138, 284 136, 262 132 C286 138, 298 148, 292 158 C285 168, 255 155, 225 142"
                fill="#FFFFFF"
                stroke="#181A18"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Awan fluffy besar — ditaruh jauh di kiri, di belakang subjek */}
            <div className="fluffy-cloud" aria-hidden="true">
              <div className="puff p1" />
              <div className="puff p2" />
              <div className="puff p3" />
              <div className="puff p4" />
              <div className="puff p5" />
              <div className="cloud-base" />
            </div>

            <div className="cloud-subject-wrap">
              <Image
                src="/assets/images/profile/Pemuda Bekerja Santai di Atas Awan.png"
                alt="Aditya Beckham bekerja santai di atas awan"
                fill
                sizes="(max-width: 768px) 320px, (max-width: 1280px) 400px, 460px"
                priority
                className="cloud-subject-img"
              />
            </div>

            <div className="relative z-[6] mt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-3 bg-[#e4fa6e] text-[#141a14] font-bold text-sm sm:text-base py-2 pr-2 pl-6 rounded-full shadow-xl hover:-translate-y-1 transition-all group"
              >
                <span>Explore Projects</span>
                <span className="w-9 h-9 rounded-full bg-[#1d221c] text-[#e4fa6e] flex items-center justify-center transition-transform group-hover:rotate-45">
                  <ArrowUpRight size={16} strokeWidth={2.5} />
                </span>
              </a>

              <a
                href="mailto:abfirmansyah01@gmail.com"
                className="inline-flex items-center bg-[#1d221c] text-white hover:text-[#e4fa6e] font-semibold text-sm py-3 px-5 rounded-full shadow-lg hover:-translate-y-0.5 transition-all"
              >
                Let&apos;s Talk!
              </a>

              <a
                href="#guestbook"
                className="inline-flex items-center bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-[#141a14] font-semibold text-sm py-3 px-5 rounded-full shadow-lg ring-1 ring-white/35 hover:-translate-y-0.5 transition-all"
              >
                Pin a Sticky Note
              </a>
            </div>
          </div>

          {/* Kartu kiri: foto ngoding saja, tanpa teks tambahan */}
          <aside
            className="hero-side hero-side-left xl:col-start-1 xl:row-start-1"
            data-parallax="0.02"
          >
            <div className="dark-card p-2.5">
              <div className="relative w-full h-[150px] sm:h-[170px] xl:h-[150px] rounded-xl overflow-hidden ring-1 ring-white/10">
                <Image
                  src="/assets/images/profile/foto_ngoding.jpeg"
                  alt="Aditya Beckham Coding"
                  fill
                  sizes="(max-width: 1280px) 46vw, 230px"
                  className="object-cover"
                />
              </div>
            </div>
          </aside>

          {/* Kartu kanan: jumlah project */}
          <aside
            className="hero-side hero-side-right xl:col-start-3 xl:row-start-1"
            data-parallax="0.03"
          >
            <div className="dark-card p-5">
              <span className="text-[12px] text-white/70">Projects Build</span>

              <div className="flex items-baseline gap-1.5 mt-2">
                <span className="text-[32px] font-bold text-[#e4fa6e] tracking-tight leading-none">
                  {projectCounter}
                </span>
                <span className="text-[11px] font-semibold text-white/85">PROJECTS</span>
              </div>

              <div className="mt-4 h-1.5 w-full rounded-full bg-white/12 overflow-hidden">
                <span className="block h-full w-3/4 rounded-full bg-[#e4fa6e]" />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}