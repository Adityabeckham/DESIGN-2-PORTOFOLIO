'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { Volume2, VolumeX, Moon, Sun, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleTheme = useCallback(() => {
    const current =
      (document.documentElement.getAttribute('data-theme') as 'light' | 'dark') || theme;
    const nextTheme = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', nextTheme);
    try {
      localStorage.setItem('portfolio-theme', nextTheme);
    } catch (err) {
      console.warn('[Navbar] Failed to persist theme to localStorage:', err);
    }
    setTheme(nextTheme);
  }, [theme]);

  const toggleAudio = useCallback(async () => {
    try {
      if (!audioRef.current) {
        audioRef.current = new Audio('/assets/audio/music.mp3');
        audioRef.current.loop = true;
        audioRef.current.volume = 0.5;
      }
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch (err) {
      console.warn('[Navbar] Audio playback failed (autoplay policy or missing file):', err);
      setIsPlaying(false);
    }
  }, [isPlaying]);

  useEffect(() => {
    const applied = document.documentElement.getAttribute('data-theme');
    if (applied === 'light' || applied === 'dark') {
      const id = requestAnimationFrame(() => setTheme(applied));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const closeDrawer = () => setIsDrawerOpen(false);

  const navLinks = [
    { name: '</Home>', href: '#home' },
    { name: '</AboutMe>', href: '#about' },
    { name: '</Skills>', href: '#skills' },
    { name: '</Experience>', href: '#experience' },
    { name: '</Projects>', href: '#projects' },
    { name: '</Certificates>', href: '#certificates' },
    { name: '</Guestbook>', href: '#guestbook' },
    { name: '</Contact>', href: '#contact' },
  ];

  return (
    <>
      <header className={`macos-glass-nav${isScrolled ? ' scrolled' : ''}`}>
        <div className="macos-glass-bar flex items-center justify-between gap-2">
          {/* Brand: ikon rapi + nama singkat ABF hijau stabilo */}
          <a
            href="#home"
            className="flex items-center gap-2 shrink-0 group"
            aria-label="ABF Portfolio Home"
          >
            <span className="relative w-7 h-7 rounded-full overflow-hidden ring-1 ring-[#e4fa6e]/70 bg-[#1d221c] shrink-0 transition-transform group-hover:scale-105">
              <Image
                src="/assets/images/profile/foto-me.png"
                alt="ABF"
                fill
                sizes="28px"
                className="object-cover"
                priority
              />
            </span>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                color: 'var(--lime)',
                letterSpacing: '0.14em',
              }}
              className="text-[13px] md:text-sm leading-none"
            >
              ABF
            </span>
          </a>

          {/* Links */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-2 xl:px-2.5 py-1.5 rounded-full text-[10px] xl:text-[11px] font-medium text-white/90 hover:text-[#e4fa6e] hover:bg-white/12 transition-colors whitespace-nowrap"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              className={`w-7 h-7 rounded-full flex items-center justify-center transition cursor-pointer ${
                isPlaying
                  ? 'bg-[#e4fa6e] text-[#141a14]'
                  : 'bg-white/15 hover:bg-white/25 text-white ring-1 ring-white/25'
              }`}
              onClick={toggleAudio}
              title={isPlaying ? 'Pause background music' : 'Play background music'}
              aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
            >
              {isPlaying ? <Volume2 size={12} /> : <VolumeX size={12} />}
            </button>
            <button
              type="button"
              className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white ring-1 ring-white/25 flex items-center justify-center transition cursor-pointer"
              onClick={toggleTheme}
              title="Toggle Light/Dark Theme"
              aria-label={theme === 'light' ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
            >
              {theme === 'light' ? <Moon size={12} /> : <Sun size={12} />}
            </button>
            <a
              href="#contact"
              className="hidden sm:inline-flex px-3 py-1.5 bg-[#e4fa6e] hover:bg-white text-[#141a14] rounded-full text-[11px] font-bold transition-colors whitespace-nowrap"
            >
              Let&apos;s Talk!
            </a>
            <button
              type="button"
              className="lg:hidden w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white ring-1 ring-white/25 flex items-center justify-center transition cursor-pointer"
              onClick={() => setIsDrawerOpen(true)}
              aria-label="Open Navigation Menu"
            >
              <Menu size={15} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`drawer-backdrop${isDrawerOpen ? ' active' : ''}`}
        onClick={closeDrawer}
        aria-hidden="true"
      />
      <aside
        className={`mobile-nav-drawer${isDrawerOpen ? ' open' : ''}`}
        id="mobile-drawer"
        aria-label="Mobile Navigation"
      >
        <div>
          <div className="mobile-nav-header">
            <a href="#home" className="flex items-center gap-2" onClick={closeDrawer}>
              <span className="relative w-7 h-7 rounded-full overflow-hidden ring-1 ring-[#e4fa6e]/70 bg-[#1d221c]">
                <Image
                  src="/assets/images/profile/foto-me.png"
                  alt="ABF"
                  fill
                  sizes="28px"
                  className="object-cover"
                />
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  color: 'var(--lime)',
                  letterSpacing: '0.14em',
                }}
                className="text-sm"
              >
                ABF
              </span>
            </a>
            <button
              onClick={closeDrawer}
              aria-label="Close Menu"
              type="button"
              className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>

          <ul className="mobile-nav-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeDrawer}>
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex gap-2 justify-center py-3 border-t border-white/15">
            <button
              type="button"
              className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition ${
                isPlaying ? 'bg-[#e4fa6e] text-[#141a14]' : 'bg-white/15 text-white'
              }`}
              onClick={toggleAudio}
              title={isPlaying ? 'Pause music' : 'Play music'}
              aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
            >
              {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>
            <button
              type="button"
              className="w-8 h-8 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer transition"
              onClick={toggleTheme}
              title="Toggle theme"
              aria-label={theme === 'light' ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
            >
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
            </button>
          </div>
          <div className="text-xs text-white/65 text-center pt-1">Aditya Beckham © 2026</div>
        </div>
      </aside>
    </>
  );
}
