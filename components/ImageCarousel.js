'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';

const BASE_SLIDES = [
  { src: '/carousel/c09.jpg', alt: 'Panel at Maze Therapeutics conference' },
  { src: '/carousel/c14.jpg', alt: 'NephCure Summit large group on stage' },
  { src: '/carousel/c24.jpg', alt: 'NephCure Summit panel session' },
  { src: '/carousel/c25.jpg', alt: 'Maze Therapeutics panel discussion' },
  { src: '/carousel/c29.jpg', alt: 'Jorden Albright speaking at NephCure Countdown to a Cure NYC gala' },
  { src: '/carousel/c30.jpg', alt: 'NephCure Countdown to a Cure NYC gala stage moment' },
  { src: '/carousel/c32.jpg', alt: 'NephCure Summit panel speaker' },
  { src: '/carousel/c33.jpg', alt: 'Jorden Albright speaking at conference panel' },
];

// Clone first slide at end for seamless forward loop
const slides = [...BASE_SLIDES, BASE_SLIDES[0]];

const INTERVAL = 6000;
const SLIDE_MS = 750;

export default function ImageCarousel() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animate, setAnimate] = useState(true);
  const touchStart = useRef(null);
  const timeoutRef = useRef(null);

  // After landing on the clone (last item), snap silently back to index 0
  useEffect(() => {
    if (idx === slides.length - 1) {
      timeoutRef.current = setTimeout(() => {
        setAnimate(false);
        setIdx(0);
      }, SLIDE_MS + 50);
    }
  }, [idx]);

  const goTo = useCallback((i) => {
    setAnimate(true);
    setIdx(i);
  }, []);

  const next = useCallback(() => {
    setAnimate(true);
    setIdx((prev) => (prev >= slides.length - 1 ? 1 : prev + 1));
  }, []);

  const prev = useCallback(() => {
    setAnimate(true);
    setIdx((prev) => (prev <= 0 ? BASE_SLIDES.length - 1 : prev - 1));
  }, []);

  // Auto-advance
  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, INTERVAL);
    return () => clearInterval(id);
  }, [paused, next]);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const displayIdx = idx % BASE_SLIDES.length;

  return (
    <>
      <style>{`
        @keyframes progressFill {
          from { width: 0%; }
          to   { width: 100%; }
        }
        .progress-fill {
          animation: progressFill ${INTERVAL}ms linear forwards;
        }
        .progress-paused {
          animation: progressFill ${INTERVAL}ms linear forwards;
          animation-play-state: paused;
        }
      `}</style>

      <div
        className="relative w-full bg-black select-none overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - (touchStart.current ?? 0);
          if (dx < -50) next();
          else if (dx > 50) prev();
        }}
      >
        {/* Sliding track */}
        <div
          style={{
            display: 'flex',
            transform: `translateX(calc(${-idx} * 100vw))`,
            transition: animate ? `transform ${SLIDE_MS}ms cubic-bezier(0.4,0,0.2,1)` : 'none',
            willChange: 'transform',
          }}
        >
          {slides.map((slide, i) => (
            <div
              key={i}
              style={{ width: '100vw', flexShrink: 0, position: 'relative', aspectRatio: '16/9' }}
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

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/20 z-20">
          <div
            key={`pb-${displayIdx}-${paused}`}
            className={paused ? 'progress-paused h-full bg-white/70' : 'progress-fill h-full bg-white/70'}
          />
        </div>

        {/* Prev */}
        <button
          onClick={prev}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white rounded-full w-10 h-10 flex items-center justify-center transition-colors z-10"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Next */}
        <button
          onClick={next}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white rounded-full w-10 h-10 flex items-center justify-center transition-colors z-10"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {BASE_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to photo ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === displayIdx ? 'bg-white w-5 h-2' : 'bg-white/50 hover:bg-white/80 w-2 h-2'
              }`}
            />
          ))}
        </div>

        {/* Counter */}
        <div className="absolute top-3 right-3 bg-black/50 text-white text-xs font-medium px-2.5 py-1 rounded-full z-10">
          {displayIdx + 1} / {BASE_SLIDES.length}
        </div>
      </div>
    </>
  );
}
