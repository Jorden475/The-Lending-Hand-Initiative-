'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';

const slides = [
  { src: '/carousel/c06.jpg', alt: 'NephCure Summit panel discussion' },
  { src: '/carousel/c09.jpg', alt: 'Panel at Maze Therapeutics conference' },
  { src: '/carousel/c14.jpg', alt: 'NephCure Summit group photo on stage' },
  { src: '/carousel/c24.jpg', alt: 'NephCure Summit panel session' },
  { src: '/carousel/c25.jpg', alt: 'Maze Therapeutics panel discussion' },
  { src: '/carousel/c28.jpg', alt: 'NephCure Summit four-person panel on stage' },
  { src: '/carousel/c29.jpg', alt: 'Jorden Albright speaking at NephCure Countdown to a Cure NYC gala' },
  { src: '/carousel/c30.jpg', alt: 'NephCure Countdown to a Cure NYC gala stage moment' },
  { src: '/carousel/c32.jpg', alt: 'NephCure Summit panel speaker close shot' },
  { src: '/carousel/c33.jpg', alt: 'Jorden Albright speaking at conference panel' },
];

const INTERVAL = 7000;
const FADE_MS = 700;

export default function ImageCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [fading, setFading] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const touchStartX = useRef(null);
  const timeoutRef = useRef(null);

  const goTo = useCallback((index) => {
    if (fading) return;
    clearTimeout(timeoutRef.current);
    setFading(true);
    timeoutRef.current = setTimeout(() => {
      setCurrent(index);
      setAnimKey((k) => k + 1);
      setFading(false);
    }, FADE_MS);
  }, [fading]);

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, INTERVAL);
    return () => clearInterval(id);
  }, [paused, next]);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  return (
    <>
      <style>{`
        @keyframes kenBurns {
          0%   { transform: scale(1)    translate(0, 0); }
          100% { transform: scale(1.07) translate(-1.5%, -0.8%); }
        }
        @keyframes progressAnim {
          from { width: 0%; }
          to   { width: 100%; }
        }
        .kb { animation: kenBurns ${INTERVAL}ms linear forwards; animation-play-state: running; }
        .kb-paused { animation: kenBurns ${INTERVAL}ms linear forwards; animation-play-state: paused; }
        .pb { animation: progressAnim ${INTERVAL}ms linear forwards; animation-play-state: running; }
        .pb-paused { animation: progressAnim ${INTERVAL}ms linear forwards; animation-play-state: paused; }
      `}</style>

      <div
        className="relative w-full bg-black select-none overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - (touchStartX.current ?? 0);
          if (dx < -50) next();
          else if (dx > 50) prev();
        }}
      >
        {/* Image with Ken Burns motion */}
        <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
          <Image
            key={`img-${current}-${animKey}`}
            src={slides[current].src}
            alt={slides[current].alt}
            fill
            sizes="100vw"
            className={`object-cover ${paused ? 'kb-paused' : 'kb'}`}
            style={{
              opacity: fading ? 0 : 1,
              transition: `opacity ${FADE_MS}ms ease-in-out`,
            }}
            priority={current === 0}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/20 z-20">
          <div
            key={`pb-${current}-${animKey}`}
            className={`h-full bg-white/80 ${paused ? 'pb-paused' : 'pb'}`}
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
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to photo ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === current ? 'bg-white w-5 h-2' : 'bg-white/50 hover:bg-white/80 w-2 h-2'
              }`}
            />
          ))}
        </div>

        {/* Counter */}
        <div className="absolute top-3 right-3 bg-black/50 text-white text-xs font-medium px-2.5 py-1 rounded-full z-10">
          {current + 1} / {slides.length}
        </div>
      </div>
    </>
  );
}
