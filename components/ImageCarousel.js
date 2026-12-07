'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';

const slides = [
  { src: '/carousel/c01.jpg', alt: 'Jorden Albright speaking at NephCure Gala podium' },
  { src: '/carousel/c02.jpg', alt: 'Jorden Albright at NephCure podium in red blazer' },
  { src: '/carousel/c03.jpg', alt: 'Jorden Albright speaking at CBC Foundation event' },
  { src: '/carousel/c04.jpg', alt: 'Albright brothers on stage at NephCure Summit' },
  { src: '/carousel/c05.jpg', alt: 'Jorden Albright speaking at conference panel' },
  { src: '/carousel/c06.jpg', alt: 'NephCure Summit panel discussion' },
  { src: '/carousel/c07.jpg', alt: 'Joshua Albright speaking at NephCure panel' },
  { src: '/carousel/c08.jpg', alt: 'Panel discussion at NephCure Summit' },
  { src: '/carousel/c09.jpg', alt: 'Panel at Maze Therapeutics conference' },
  { src: '/carousel/c10.jpg', alt: 'Albright at NephCure Gala podium' },
  { src: '/carousel/c11.jpg', alt: 'NephCure Health Equity group photo' },
  { src: '/carousel/c12.png', alt: 'Advocacy group at Capitol building' },
  { src: '/carousel/c13.jpg', alt: 'Large NephCure conference group' },
  { src: '/carousel/c14.jpg', alt: 'NephCure Summit group photo on stage' },
  { src: '/carousel/c15.jpg', alt: 'NephCure step-and-repeat group photo' },
  { src: '/carousel/c16.png', alt: 'NephCure Gala ballroom scene' },
  { src: '/carousel/c17.jpg', alt: 'Receiving award at ceremony' },
  { src: '/carousel/c18.jpg', alt: 'Celebrating on stage at NephCure Gala' },
  { src: '/carousel/c19.jpg', alt: 'NKF advocacy at Capitol building' },
  { src: '/carousel/c20.jpg', alt: 'Speaking about kidney disease awareness' },
];

const INTERVAL = 5000;

export default function ImageCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [fading, setFading] = useState(false);
  const touchStartX = useRef(null);
  const timeoutRef = useRef(null);

  const goTo = useCallback((index) => {
    setFading(true);
    timeoutRef.current = setTimeout(() => {
      setCurrent(index);
      setFading(false);
    }, 300);
  }, []);

  const next = useCallback(() => {
    goTo((current + 1) % slides.length);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length);
  }, [current, goTo]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, INTERVAL);
    return () => clearInterval(id);
  }, [paused, next]);

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  return (
    <div
      className="relative w-full bg-black select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (touchStartX.current ?? 0);
        if (dx < -50) next();
        else if (dx > 50) prev();
      }}
    >
      {/* Main image */}
      <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
        <Image
          key={current}
          src={slides[current].src}
          alt={slides[current].alt}
          fill
          sizes="100vw"
          className={`object-cover transition-opacity duration-300 ${fading ? 'opacity-0' : 'opacity-100'}`}
          priority={current === 0}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Prev button */}
      <button
        onClick={prev}
        aria-label="Previous photo"
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white rounded-full w-10 h-10 flex items-center justify-center transition-colors z-10"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Next button */}
      <button
        onClick={next}
        aria-label="Next photo"
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white rounded-full w-10 h-10 flex items-center justify-center transition-colors z-10"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to photo ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? 'bg-white w-5 h-2'
                : 'bg-white/50 hover:bg-white/80 w-2 h-2'
            }`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute top-3 right-3 bg-black/50 text-white text-xs font-medium px-2.5 py-1 rounded-full z-10">
        {current + 1} / {slides.length}
      </div>
    </div>
  );
}
