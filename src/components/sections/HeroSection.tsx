import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Compass, Paintbrush } from 'lucide-react';
import { STUDIO_PROFILE } from '../../config/profile';
import { useApp, type PaintingMood } from '../../context/AppContext';
import { CinnabarSeal } from '../ui/CinnabarSeal';

const MOOD_OPTIONS: Array<{ id: PaintingMood; zh: string; en: string; swatch: string }> = [
  { id: 'mineral', zh: '青绿千里', en: 'Mineral Qinglv', swatch: '#266D61' },
  { id: 'mist', zh: '烟雨淡墨', en: 'Ink Rain Mist', swatch: '#6F8B91' },
  { id: 'golden', zh: '赭金秋岚', en: 'Ochre Gold', swatch: '#B08952' },
];

function getShanghaiClock(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Shanghai',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '09:00:00';
  }
}

export const HeroSection: React.FC = () => {
  const { lang, t, paintingMood, setPaintingMood, toggleBrushMode } = useApp();
  const clockRef = useRef<HTMLSpanElement | null>(null);

  // Direct DOM clock update — zero React re-renders per second
  useEffect(() => {
    const tick = () => {
      if (clockRef.current) {
        clockRef.current.textContent = `SHANGHAI · ${getShanghaiClock()} UTC+8`;
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      className="relative z-10 flex min-h-[100svh] flex-col justify-between px-4 pb-8 pt-24 sm:px-6 md:pt-28 lg:px-10"
    >
      {/* Top Architectural Telemetry Strip */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 border-b pb-3.5 text-[11px]"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            {STUDIO_PROFILE.availability.open && (
              <span
                className="jade-pulse absolute inline-flex h-full w-full rounded-full"
                style={{ backgroundColor: 'var(--malachite)' }}
              />
            )}
            <span
              className="relative inline-flex h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--malachite)' }}
            />
          </span>
          <span className="font-medium tracking-wide" style={{ color: 'var(--ink-primary)' }}>
            {STUDIO_PROFILE.availability.badge[lang]}
          </span>
        </div>

        <div
          className="hidden items-center gap-4 font-mono-tech tracking-[0.16em] sm:flex"
          style={{ color: 'var(--ink-muted)' }}
        >
          <span ref={clockRef}>SHANGHAI · --:--:-- UTC+8</span>
          <span className="opacity-35">|</span>
          <span style={{ color: 'var(--ochre-gold)' }}>VOL. IV · 2026</span>
        </div>
      </motion.div>

      {/* Main Monumental Spread */}
      <div className="mx-auto my-auto flex w-full max-w-7xl py-10 md:py-14">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-8 xl:col-span-9">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-px w-8" style={{ backgroundColor: 'var(--cinnabar)' }} />
              <span
                className="font-mono-tech text-[11px] tracking-[0.26em] uppercase"
                style={{ color: 'var(--ochre-gold)' }}
              >
                {t.hero.eyebrow}
              </span>
            </motion.div>

            {/* Sculptural Monumental Title + Brush Stroke Underline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1
                className={`${
                  lang === 'zh'
                    ? 'font-serif-cn text-[2.65rem] font-semibold leading-[1.14] tracking-[0.04em] sm:text-6xl lg:text-[4.85rem]'
                    : 'font-serif-en text-[2.85rem] font-semibold leading-[1.03] tracking-tight sm:text-6xl lg:text-[5.25rem]'
                }`}
                style={{ color: 'var(--ink-primary)' }}
              >
                <span className="block">{t.hero.titleLine1}</span>
                <span className="relative mt-1 inline-flex flex-wrap items-center gap-4">
                  <span className="relative" style={{ color: 'var(--azurite)' }}>
                    {t.hero.titleLine2}
                    {/* Hand-drawn Calligraphic Brush Underline SVG */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 320 14"
                      className="pointer-events-none absolute -bottom-2 left-0 w-full opacity-70"
                      preserveAspectRatio="none"
                    >
                      <motion.path
                        d="M 4 9 Q 95 2, 185 8 T 316 5"
                        fill="none"
                        stroke="var(--ochre-gold)"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.2, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </svg>
                  </span>
                  <CinnabarSeal
                    text={STUDIO_PROFILE.studio.sealText}
                    size="md"
                    variant="solid"
                    className="hidden sm:inline-flex"
                  />
                </span>
              </h1>

              <p
                className={`mt-5 ${
                  lang === 'zh'
                    ? 'font-serif-en text-xl italic tracking-[0.05em] sm:text-2xl'
                    : 'font-serif-cn text-base tracking-[0.24em] sm:text-lg'
                }`}
                style={{ color: 'var(--ochre-gold)' }}
              >
                {t.hero.enSubtitle}
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-sm leading-[1.95] sm:text-base"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {t.hero.description}
            </motion.p>

            {/* Primary Actions + Brush Mode Quick-Entry */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => scrollTo('exhibition')}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-[3px] px-6 py-3.5 text-sm font-medium tracking-wider transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--azurite)',
                  color: '#FAF6EE',
                  boxShadow: '0 16px 34px -14px rgba(23, 67, 78, 0.65)',
                }}
              >
                <Compass className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                <span>{t.hero.ctaWorks}</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('commission')}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-[3px] border px-6 py-3.5 text-sm font-medium tracking-wider transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--bg-glass-strong)',
                  borderColor: 'var(--cinnabar)',
                  color: 'var(--cinnabar)',
                }}
              >
                <span>{t.hero.ctaCommission}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={toggleBrushMode}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[3px] border px-4 py-3.5 text-xs font-medium tracking-wider transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--bg-glass-strong)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <Paintbrush className="h-3.5 w-3.5" style={{ color: 'var(--ochre-gold)' }} />
                <span>{lang === 'zh' ? '提笔挥毫体验' : 'Paint on Scroll'}</span>
              </button>
            </motion.div>
          </div>

          {/* Right Mounted Vertical Colophon Plaque */}
          <motion.aside
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.95, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Studio Colophon"
            className="hidden justify-end lg:col-span-4 lg:flex xl:col-span-3"
          >
            <div className="mount-frame flex items-stretch gap-5 px-6 py-7">
              <div className="flex flex-col items-center justify-between gap-5">
                <CinnabarSeal text={STUDIO_PROFILE.studio.sealText} size="sm" variant="outline" />
                <span className="w-px flex-1" style={{ backgroundColor: 'var(--border-gold)' }} />
                <div className="flex flex-col items-center gap-1 font-mono-tech text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                  <span>31°N</span>
                  <span>121°E</span>
                </div>
              </div>

              <div
                className={`writing-vertical select-none py-1 ${
                  lang === 'zh'
                    ? 'font-serif-cn text-base leading-loose tracking-[0.36em]'
                    : 'font-serif-en text-xs tracking-[0.3em] uppercase'
                }`}
                style={{ color: 'var(--ink-primary)' }}
              >
                {lang === 'zh'
                  ? STUDIO_PROFILE.studio.verticalInscriptionZh
                  : STUDIO_PROFILE.studio.verticalInscriptionEn}
              </div>
            </div>
          </motion.aside>
        </div>
      </div>

      {/* Bottom Interactive Canvas Atmosphere Bar + Scroll Guide */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 rounded-[3px] border px-4 py-3"
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'var(--bg-glass-strong)',
        }}
      >
        {/* Live Canvas Atmosphere Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="font-mono-tech text-[10px] tracking-[0.2em] uppercase"
            style={{ color: 'var(--ink-muted)' }}
          >
            {lang === 'zh' ? '画境调色：' : 'Atmosphere:'}
          </span>
          {MOOD_OPTIONS.map((opt) => {
            const active = paintingMood === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPaintingMood(opt.id)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border px-2.5 py-1 text-xs transition-all duration-300"
                style={{
                  backgroundColor: active ? 'var(--bg-scroll-elevated)' : 'var(--bg-glass)',
                  borderColor: active ? 'var(--border-strong)' : 'var(--border-subtle)',
                  color: active ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                  fontWeight: active ? 500 : 400,
                }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: opt.swatch }}
                />
                <span>{opt[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Scroll Down Guide (Pure CSS GPU float, zero Framer Motion RAF loop) */}
        <button
          type="button"
          onClick={() => scrollTo('exhibition')}
          className="inline-flex cursor-pointer items-center gap-2.5 text-xs tracking-[0.22em] transition-opacity hover:opacity-75"
          style={{ color: 'var(--ink-secondary)' }}
        >
          <span className="font-serif-cn">{t.hero.scrollHint}</span>
          <span
            className="ql-float-down inline-flex h-6 w-6 items-center justify-center rounded-full border"
            style={{ borderColor: 'var(--border-gold)', color: 'var(--ochre-gold)' }}
          >
            <ArrowDown className="h-3 w-3" />
          </span>
        </button>
      </motion.div>
    </section>
  );
};
