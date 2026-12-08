'use client';
import { useState } from 'react';
import Image from 'next/image';

const slides = [
  { src: '/carousel/c25.jpg', alt: 'Maze Therapeutics panel discussion' },
  { src: '/carousel/c29.jpg', alt: 'Jorden Albright speaking at NephCure Countdown to a Cure NYC gala' },
  { src: '/carousel/c40.jpg', alt: 'Panel discussion at conference' },
  { src: '/carousel/c41.jpg', alt: 'Community health event audience' },
  { src: '/carousel/c42.jpg', alt: 'Advocacy meeting at the Capitol' },
  { src: '/carousel/c43.jpg', alt: 'NephCure gala networking' },
];

// Duration for one full loop (6 slides × ~17 s each = 100 s)
const DURATION = 100;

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
        style={{ width: '100%', height: '420px' }}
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
              style={{ width: '100vw', flexShrink: 0, position: 'relative' }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="100vw"
                className="object-cover"
                priority={i === 0}
              />
            </div>
          ))}
        </div>

        {/* Bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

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
