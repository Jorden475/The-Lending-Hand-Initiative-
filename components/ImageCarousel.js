'use client';
import { useState } from 'react';

const slides = [
  { src: '/carousel/c29.jpg', alt: 'Jorden Albright speaking at NephCure gala' },
  { src: '/carousel/c39.jpg', alt: 'ALCF group photo on stage' },
  { src: '/carousel/c40.jpg', alt: 'Panel discussion at conference' },
  { src: '/carousel/c41.jpg', alt: 'Community health event audience' },
  { src: '/carousel/c42.jpg', alt: 'Advocacy meeting at the Capitol' },
  { src: '/carousel/c43.jpg', alt: 'NephCure gala networking' },
];

// Duration for one full loop (6 slides × ~18 s each = 108 s)
const DURATION = 108;

export default function ImageCarousel() {
  const [paused, setPaused] = useState(false);

  return (
    <>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(calc(-${slides.length} * 100vw)); }
        }
        .marquee-track {
          animation: marquee ${DURATION}s linear infinite;
          will-change: transform;
        }
        .marquee-track.paused {
          animation-play-state: paused;
        }
      `}</style>

      <div
        className="relative overflow-hidden bg-black select-none"
        style={{ width: '100%', height: '480px' }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Scrolling track — original slides + clone set for seamless loop */}
        <div
          className={`absolute inset-y-0 left-0 flex marquee-track${paused ? ' paused' : ''}`}
          style={{ width: `${[...slides, ...slides].length * 100}vw` }}
        >
          {[...slides, ...slides].map((slide, i) => (
            <div
              key={i}
              style={{ width: '100vw', flexShrink: 0, height: '480px', position: 'relative', overflow: 'hidden' }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.src}
                alt={slide.alt}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
              />
            </div>
          ))}
        </div>

        {/* Bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />

        {/* Hover hint */}
        {paused && (
          <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full z-10">
            Paused
          </div>
        )}
      </div>
    </>
  );
}
