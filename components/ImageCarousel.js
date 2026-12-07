'use client';
import { useState } from 'react';
import Image from 'next/image';

const slides = [
  { src: '/carousel/c09.jpg', alt: 'Panel at Maze Therapeutics conference' },
  { src: '/carousel/c25.jpg', alt: 'Maze Therapeutics panel discussion' },
  { src: '/carousel/c29.jpg', alt: 'Jorden Albright speaking at NephCure Countdown to a Cure NYC gala' },
  { src: '/carousel/c30.jpg', alt: 'NephCure Countdown to a Cure NYC gala stage moment' },
  { src: '/carousel/c32.jpg', alt: 'NephCure Summit panel speaker' },
  { src: '/carousel/c33.jpg', alt: 'Jorden Albright speaking at conference panel' },
];

// Duration for one full loop (6 slides × 8 s each = 48 s)
const DURATION = 48;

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
        style={{ width: '100%', aspectRatio: '16/9' }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Scrolling track — original slides + clone set for seamless loop */}
        <div
          className={`absolute inset-y-0 left-0 flex marquee-track${paused ? ' paused' : ''}`}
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
