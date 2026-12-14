'use client';

import React from 'react';
import JelloTitle from '@/components/JelloTitle';

const experiences = [
  {
    num: '01',
    role: 'Web Development Intern',
    company: 'Mahreen Indonesia | Internship',
    date: 'Jun 2026 - Aug 2026 • 3 mos | Remote',
    desc: [
      'Designed UI/UX deliverables including Sitemap, User Flow, Wireframe, Design System.',
      'Contributed to the design of Mahreen Indonesia’s company profile and digital ecosystem websites.',
      'Contributed to frontend implementation and UI development for Mahreen Studio.',
      'Designed Admin Portal, Client Portal, Login, Pricing, Consultation, and Payment flows.',
      'Collaborated with founders and the frontend team on design handoff, implementation, and UI improvements.'
    ],
    tags: ['React.js', 'Tailwind CSS', 'Figma', 'Git', 'Github']
  },
  {
    num: '02',
    role: 'Cohort Full-Stack Web Developer',
    company: 'Coding Camp powered by DBS Foundation | Apprenticeship',
    date: 'Feb 2026 - Jun 2026 • 5 mos | Remote',
    summary: 'Completed full-stack web developer program building scalable web apps with Node.js, Express, PostgreSQL, Supabase, and Agile Scrum teamwork.',
    desc: [
      'Backend Development: Designed relational DB schemas using PostgreSQL & Supabase, developed RESTful APIs with Node.js & Express.',
      'Frontend Integration & Git Workflow: Defined API contracts and streamlined integration using GitHub branch workflows.',
      'Agile Collaboration: Worked closely with AI Engineers & Data Scientists in Agile Scrum sprints.'
    ],
    tags: ['Node.js', 'Express.js', 'PostgreSQL', 'Supabase', 'Git', 'Github', 'Postman', 'Railway', 'Agile Scrum']
  },
  {
    num: '03',
    role: 'AI Back-end Developer',
    company: 'IDCamp Indosat Ooredoo Hutchison | Internship',
    date: 'Sep 2025 - Jan 2026 • 5 mos | Remote',
    summary: 'IDCamp 2025 Scholarship recipient in Artificial Intelligence and Backend Development path.',
    desc: [
      'Built foundational backend development skills using JavaScript, server programming, and RESTful API fundamentals.',
      'Gained practical knowledge of AWS Cloud services through the AWS Cloud Practitioner learning path.',
      'Applied AI concepts and AI-assisted dev tools to accelerate productivity.'
    ],
    tags: ['JavaScript', 'AWS Cloud', 'RESTful API', 'AI Tools']
  },
  {
    num: '04',
    role: 'Junior Web Developer Program',
    company: 'Digital Talent Scholarship KOMDIGI | Internship',
    date: 'Jul 2025 - Sep 2025 • 3 mos | Remote',
    summary: 'Participated in Junior Web Developer program by KOMDIGI, completing curriculum through Intermediate level.',
    desc: [
      'Built responsive web interfaces using HTML, CSS, and JavaScript following modern web practices.',
      'Applied clean coding principles, structured programming, and client-side web architecture.'
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript']
  }
];

export default function Experience() {
  return (
    <section id="experience" className="sky-section py-20 md:py-24 px-5 md:px-10">
      <div className="max-w-[1000px] mx-auto">
        <div className="mb-14 text-center max-w-2xl mx-auto reveal-on-scroll">
          <span className="wingly-pill-badge mb-3">career &amp; learning path</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white drop-shadow-sm">
            <JelloTitle text="</Experience>" />
          </h2>
        </div>

        <div className="relative">
          {/* Vertical Timeline Spine */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[3px] -translate-x-1/2 rounded-full"
            style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.65) 0%, #e4fa6e 50%, rgba(255,255,255,0.65) 100%)' }}
            aria-hidden="true"
          />
          <div
            className="md:hidden absolute left-5 top-0 bottom-0 w-[3px] rounded-full"
            style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.65) 0%, #e4fa6e 50%, rgba(255,255,255,0.65) 100%)' }}
            aria-hidden="true"
          />

          <div className="flex flex-col gap-10">
            {experiences.map((exp, index) => {
              const isRight = index % 2 !== 0;
              return (
                <div
                  key={exp.num}
                  className={`relative flex items-start reveal-on-scroll ${isRight ? 'md:justify-end' : 'md:justify-start'}`}
                >
                  {/* Number Marker */}
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-4 w-10 h-10 rounded-full bg-[#1d221c] text-[#e4fa6e] border-4 border-white/80 flex items-center justify-center font-bold text-xs shadow-lg z-10">
                    {exp.num}
                  </div>

                  {/* Card */}
                  <div className="w-full pl-14 md:pl-0 md:w-[calc(50%-36px)]">
                    <div className="wingly-card p-6 hover:-translate-y-1">
                      <div className="mb-3">
                        <h3 className="text-lg font-bold mb-1">{exp.role}</h3>
                        <p className="text-sm font-medium opacity-75">{exp.company}</p>
                        <p className="text-xs font-semibold text-[#2b6bb0] dark:text-[#e4fa6e] mt-1" style={{ fontFamily: 'var(--font-mono)' }}>
                          {exp.date}
                        </p>
                      </div>

                      {exp.summary && (
                        <p className="text-sm opacity-80 leading-relaxed mb-3">
                          {exp.summary}
                        </p>
                      )}

                      <ul className="space-y-1.5 text-sm opacity-80 mb-4">
                        {exp.desc.map((d, i) => (
                          <li key={i} className="relative pl-4 leading-relaxed">
                            <span className="absolute left-0 text-[#2b8378] dark:text-[#e4fa6e] font-bold">▸</span>
                            {d}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5">
                        {exp.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#1d221c] text-[#e4fa6e]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
