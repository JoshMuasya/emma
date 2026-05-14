"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const slides = [
  { src: "/emma.jpeg", caption: "Soft moments with you 🌸" },
  { src: "/emma2.jpeg", caption: "Every smile, forever mine 💜" },
  { src: "/emma3.jpeg", caption: "My favorite person 🌸" },
  { src: "/emma4.jpeg", caption: "The one I choose, always 💜" },
  { src: "/emma5.jpeg", caption: "Just me admiring you again 💫" },
  { src: "/emma6.jpeg", caption: "POV: me trying not to smile the whole call 😭💜" },
  { src: "/emma7.jpeg", caption: "Every call with you feels like home ✨" },
  { src: "/emma8.jpeg", caption: "Falling for you through a screen 💜" },
  { src: "/emma9.jpeg", caption: "Soft moments with you 🌸" },
  { src: "/emma10.jpeg", caption: "Every smile, forever mine 💜" },
  { src: "/emma11.jpeg", caption: "My favorite person 🌸" },
];

const INTERVAL = 10000;

const variants = {
  enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0 }),
};

export default function SlideShow() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [direction, setDirection] = useState(1);
  const audioRef = useRef<HTMLAudioElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((index: number, dir: number) => {
    setDirection(dir);
    setCurrent(index);
  }, []);

  const next = useCallback(() => {
    goTo((current + 1) % slides.length, 1);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length, -1);
  }, [current, goTo]);

  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => {
      setDirection(1);
      setCurrent((c) => (c + 1) % slides.length);
    }, INTERVAL);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isPaused]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMuted) {
      audio.pause();
    } else {
      audio.play().catch(() => { });
    }
  }, [isMuted]);

  return (
    <div className="min-h-screen bg-romantic flex flex-col items-center justify-center px-4 relative overflow-hidden">
      <audio ref={audioRef} src="/love.mp3" loop />


      {/* Header */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-5 z-20">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1 text-muted-foreground hover:text-lilac transition-colors text-sm font-medium"
        >
          ← Back
        </button>

        <h1 className="text-base font-semibold text-lilac tracking-wide">
          One Month Through My Eyes 💜
        </h1>

        <button
          onClick={() => setIsMuted((m) => !m)}
          className="text-muted-foreground hover:text-lilac transition-colors text-lg leading-none"
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? "🔇" : "🔊"}
        </button>
      </div>

      {/* Image card */}
      <div className="relative w-full max-w-[560px]">
        {/* Flower on top-right corner of card */}
        <img
          src="/lilac.png"
          alt=""
          className="absolute -top-7 -right-5 w-20 opacity-70 pointer-events-none select-none z-10"
        />
        {/* Flower on bottom-left corner of card */}
        <img
          src="/lilac.png"
          alt=""
          className="absolute -bottom-7 -left-5 w-16 opacity-50 pointer-events-none select-none z-10"
        />

        <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl glow-lilac"
          style={{ aspectRatio: "4/3" }}>
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <img
                src={slides[current].src}
                alt={slides[current].caption}
                className="w-full h-full object-contain"
              />

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 px-6 py-5"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 100%)" }}>
                <p className="text-white text-base font-medium text-center drop-shadow-sm">
                  {slides[current].caption}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Prev arrow */}
          <button
            onClick={prev}
            aria-label="Previous"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white text-2xl font-light z-10 transition-colors"
            style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(4px)" }}
          >
            ‹
          </button>

          {/* Next arrow */}
          <button
            onClick={next}
            aria-label="Next"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white text-2xl font-light z-10 transition-colors"
            style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(4px)" }}
          >
            ›
          </button>
        </div>
      </div>

      {/* Controls row */}
      <div className="flex items-center gap-4 mt-5">
        <button
          onClick={() => setIsPaused((p) => !p)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:scale-105 active:scale-95"
          style={{
            background: "oklch(0.7 0.2 300 / 0.85)",
            color: "oklch(0.15 0.02 300)",
          }}
        >
          {isPaused ? "▶ Play" : "⏸ Pause"}
        </button>

        {/* Dot indicators */}
        <div className="flex items-center gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i >= current ? 1 : -1)}
              aria-label={`Slide ${i + 1}`}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? "24px" : "8px",
                height: "8px",
                background: i === current
                  ? "oklch(0.7 0.2 300)"
                  : "rgba(255,255,255,0.3)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Music hint */}
      <p className="mt-4 text-xs" style={{ color: "oklch(0.6 0.02 300 / 0.8)" }}>
        Tap the speaker icon to play music 🎵
      </p>
    </div>
  );
}
