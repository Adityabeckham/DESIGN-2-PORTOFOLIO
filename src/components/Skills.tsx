'use client';

import React from 'react';
import Image from 'next/image';
import JelloTitle from '@/components/JelloTitle';
import { skillsData } from '@/data/skills';

export default function Skills() {
  return (
    <section id="skills" className="sky-section py-20 md:py-24 px-5 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-12 text-center max-w-2xl mx-auto reveal-on-scroll">
          <span className="wingly-pill-badge mb-3">my skills &amp; toolbox</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white drop-shadow-sm">
            <JelloTitle text="</Skills>" />
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 reveal-on-scroll">
          {skillsData.map((skill) => (
            <div
              key={skill.name}
              className="wingly-card px-4 py-3.5 flex items-center gap-3 hover:-translate-y-1 transition-all"
            >
              <div className="relative w-7 h-7 shrink-0 rounded-lg bg-[#3576b8]/10 dark:bg-white/10 p-1 flex items-center justify-center">
                <Image
                  src={skill.icon}
                  alt={skill.name}
                  fill
                  sizes="28px"
                  className="object-contain p-0.5"
                />
              </div>
              <span className="text-sm font-semibold tracking-tight truncate">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
