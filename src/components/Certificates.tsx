'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import JelloTitle from '@/components/JelloTitle';
import TiltCard from '@/components/TiltCard';
import { certificatesData } from '@/data/certificates';
import { CertificateItem } from '@/types';

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  return (
    <section id="certificates" className="sky-section py-20 md:py-24 px-5 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-12 text-center max-w-2xl mx-auto reveal-on-scroll">
          <span className="wingly-pill-badge mb-3">credentials &amp; licenses</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white drop-shadow-sm">
            <JelloTitle text="</Certificates>" />
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal-on-scroll">
          {certificatesData.map((cert) => (
            <TiltCard
              key={cert.id}
              className="wingly-card p-4 flex flex-col cursor-pointer hover:shadow-xl transition-all group"
              onClick={() => setSelectedCert(cert)}
            >
              <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-3.5 bg-[#e6eff7] dark:bg-[#252c24]">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="px-1 pb-1">
                <h4 className="text-base font-bold leading-snug mb-1">{cert.title}</h4>
                <p className="text-xs font-semibold text-[#2b6bb0] dark:text-[#e4fa6e]">
                  {cert.issuer}
                </p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-[9999] flex items-center justify-center p-5"
          onClick={() => setSelectedCert(null)}
          aria-hidden="true"
        >
          <div
            className="dark-card relative max-w-[850px] w-full p-6 md:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCert(null)}
              aria-label="Close Lightbox"
              type="button"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-[#e4fa6e] hover:text-[#141a14] text-white flex items-center justify-center text-base cursor-pointer transition"
            >
              ✕
            </button>
            <h3 className="mb-4 pr-10 text-lg md:text-xl font-bold text-white">
              {selectedCert.title}
            </h3>
            <div className="relative w-full h-[58vh] max-h-[520px] rounded-2xl overflow-hidden bg-black/40">
              <Image
                src={selectedCert.image}
                alt={selectedCert.title}
                fill
                sizes="850px"
                className="object-contain"
              />
            </div>
            <p className="mt-3 text-sm text-[#e4fa6e] font-semibold">
              Issued by: {selectedCert.issuer}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
