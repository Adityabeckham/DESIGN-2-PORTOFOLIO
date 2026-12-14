'use client';

import React from 'react';

type Depth = 'far' | 'mid' | 'near';
type Side = 'left' | 'right' | 'center';

type Band = {
  top: number;
  side: Side;
  scale: number;
  depth: Depth;
  speed: number;
  drift: number;
  delay: number;
  flip?: boolean;
};

/**
 * Awan tersebar sepanjang tinggi dokumen, jadi setiap section punya awan.
 * `speed` dipakai untuk parallax saat scroll, `drift` untuk hayunan lembut.
 */
const BANDS: Band[] = [
  { top: 13, side: 'right', scale: 0.85, depth: 'far', speed: 0.035, drift: 9, delay: 0 },
  { top: 17, side: 'left', scale: 1.05, depth: 'mid', speed: 0.06, drift: 7, delay: 1.2 },
  { top: 24, side: 'right', scale: 1.15, depth: 'mid', speed: 0.075, drift: 8, delay: 2.4, flip: true },
  { top: 31, side: 'left', scale: 0.9, depth: 'far', speed: 0.04, drift: 10, delay: 0.6 },
  { top: 38, side: 'center', scale: 1.35, depth: 'near', speed: 0.09, drift: 6, delay: 1.8 },
  { top: 47, side: 'right', scale: 1.1, depth: 'near', speed: 0.085, drift: 7, delay: 3, flip: true },
  { top: 55, side: 'left', scale: 1.2, depth: 'mid', speed: 0.07, drift: 8, delay: 0.9 },
  { top: 63, side: 'right', scale: 0.8, depth: 'far', speed: 0.038, drift: 11, delay: 2.1 },
  { top: 70, side: 'left', scale: 1.3, depth: 'near', speed: 0.095, drift: 6, delay: 1.5, flip: true },
  { top: 78, side: 'right', scale: 1.05, depth: 'mid', speed: 0.065, drift: 9, delay: 3.4 },
  { top: 86, side: 'left', scale: 0.9, depth: 'far', speed: 0.042, drift: 10, delay: 2.7 },
  { top: 93, side: 'right', scale: 1.25, depth: 'near', speed: 0.08, drift: 7, delay: 0.3 },
];

export default function CloudField() {
  return (
    <div className="cloud-field" aria-hidden="true">
      {BANDS.map((band, index) => (
        <div
          key={`${band.top}-${index}`}
          className={`cloud-band cloud-band--${band.side} cloud-band--${band.depth}${
            band.flip ? ' cloud-band--flip' : ''
          }`}
          style={
            {
              top: `${band.top}%`,
              '--cloud-scale': band.scale,
              '--drift-duration': `${band.drift}s`,
              '--drift-delay': `${band.delay}s`,
            } as React.CSSProperties
          }
          data-cloud-parallax={band.speed}
        >
          <div className="cloud-band-inner">
            <span className="cloud-puff cp1" />
            <span className="cloud-puff cp2" />
            <span className="cloud-puff cp3" />
            <span className="cloud-puff cp4" />
            <span className="cloud-belly" />
          </div>
        </div>
      ))}
    </div>
  );
}
