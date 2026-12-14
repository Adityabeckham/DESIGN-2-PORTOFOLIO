'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Lock } from 'lucide-react';
import JelloTitle from '@/components/JelloTitle';
import TiltCard from '@/components/TiltCard';
import { projectsData } from '@/data/projects';

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'internship-work' | 'my-learning-projects' | 'academic-project' | 'freelance'>('all');

  const filteredProjects = filter === 'all' ? projectsData : projectsData.filter((p) => p.category === filter);

  const filterTabs = [
    { key: 'all' as const, label: `All Projects (${projectsData.length})` },
    { key: 'internship-work' as const, label: 'Internship & Work Projects' },
    { key: 'my-learning-projects' as const, label: 'My Learning Projects' },
    { key: 'academic-project' as const, label: 'Academic Projects' },
    { key: 'freelance' as const, label: 'Freelance Projects' },
  ];

  return (
    <section id="projects" className="sky-section py-20 md:py-24 px-5 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5 reveal-on-scroll">
          <div>
            <span className="wingly-pill-badge mb-3">featured portfolio work</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white drop-shadow-sm">
              <JelloTitle text="</Projects>" />
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  className={`px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#e4fa6e] text-[#141a14] shadow-md'
                      : 'bg-white/15 backdrop-blur-md text-white border border-white/25 hover:bg-white/25'
                  }`}
                  onClick={() => setFilter(tab.key)}
                  suppressHydrationWarning
                  type="button"
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 reveal-on-scroll">
          {filteredProjects.map((proj) => (
            <TiltCard
              key={proj.id}
              className="wingly-card p-5 flex flex-col hover:shadow-xl transition-all"
              data-category={proj.category}
            >
              <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-5 bg-[#1d221c]">
                <Image
                  src={proj.image}
                  alt={proj.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col flex-grow">
                <span className="inline-block self-start text-[11px] font-bold px-3 py-1 rounded-full bg-[#1d221c] text-[#e4fa6e] mb-3">
                  {proj.meta}
                </span>
                <h3 className="text-xl font-bold mb-2">{proj.title}</h3>
                <p className="text-sm opacity-80 leading-relaxed mb-5 flex-grow whitespace-pre-line">
                  {proj.desc}
                </p>

                <div className="flex flex-wrap gap-2.5 mt-auto pt-2">
                  {proj.link && (
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#e4fa6e] text-[#141a14] font-bold text-xs hover:scale-105 transition"
                    >
                      Live View →
                    </a>
                  )}
                  {proj.github && !proj.isPrivateRepo && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1d221c] text-white hover:text-[#e4fa6e] font-semibold text-xs transition"
                    >
                      View GitHub
                    </a>
                  )}
                  {proj.isPrivateRepo && (
                    <span
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-current/20 text-xs font-semibold opacity-70 cursor-not-allowed"
                      style={{ pointerEvents: 'none' }}
                    >
                      <Lock size={12} />
                      <span>Private Repo</span>
                    </span>
                  )}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
