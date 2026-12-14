'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollObserver() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    // 1. Scroll Reveal across all sections & cards
    const revealElements = document.querySelectorAll<HTMLElement>('.reveal-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    revealElements.forEach((el) => observer.observe(el));

    // 2. Scroll Progress Bar + Cloud Scroll Parallax + Back-to-top
    const progressEl = document.getElementById('scroll-progress');
    const cloudLayers = document.querySelectorAll<HTMLElement>('[data-scroll-cloud]');

    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(Math.max((scrollTop / docHeight) * 100, 0), 100) : 0;

      if (progressEl) {
        progressEl.style.width = `${pct}%`;
      }

      setShowTop(scrollTop > 380);

      cloudLayers.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-scroll-cloud') || '0.08');
        el.style.transform = `translate3d(0, ${-scrollTop * speed}px, 0)`;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div id="scroll-progress" aria-hidden="true" />
      <button
        id="back-to-top"
        type="button"
        onClick={scrollToTop}
        className={showTop ? 'visible' : ''}
        aria-label="Back to Top"
        title="Back to Top"
      >
        <ArrowUp size={18} strokeWidth={2.5} />
      </button>
    </>
  );
}
