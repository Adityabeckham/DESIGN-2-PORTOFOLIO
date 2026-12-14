'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollObserver() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    // 1. Scroll reveal across all sections & cards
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

    // 2. Progress bar, back-to-top, and cloud parallax driven by scroll
    const progressEl = document.getElementById('scroll-progress');
    const cloudLayers = Array.from(
      document.querySelectorAll<HTMLElement>('[data-cloud-parallax]')
    ).map((el) => ({
      el,
      speed: parseFloat(el.getAttribute('data-cloud-parallax') || '0.05'),
    }));

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lastScrollY = window.scrollY || 0;
    let framed = false;

    const paint = () => {
      framed = false;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(Math.max((scrollTop / docHeight) * 100, 0), 100) : 0;

      if (progressEl) {
        progressEl.style.width = `${pct}%`;
      }

      const velocity = scrollTop - lastScrollY;
      lastScrollY = scrollTop;

      // Cloud drift: slow layers lag behind, plus a gentle tilt with scroll speed
      if (!reduceMotion) {
        const tilt = Math.max(Math.min(velocity * 0.05, 3.2), -3.2);
        cloudLayers.forEach(({ el, speed }) => {
          el.style.transform = `translate3d(0, ${scrollTop * speed}px, 0) rotate(${tilt}deg)`;
        });
      }
    };

    const onScroll = () => {
      setShowTop((window.scrollY || 0) > 380);
      if (!framed) {
        framed = true;
        window.requestAnimationFrame(paint);
      }
    };

    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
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
