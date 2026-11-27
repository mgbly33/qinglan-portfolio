import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';

interface SectionHeaderProps {
  numeral: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  numeral,
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) => {
  const { lang } = useApp();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      className={`relative mb-12 md:mb-16 ${
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'
      }`}
    >
      {/* Monumental Architectural Background Watermark Calligraphy */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-10 select-none font-serif-cn text-[5.5rem] font-bold leading-none sm:text-[7rem] ${
          align === 'center' ? 'left-1/2 -translate-x-1/2' : '-left-3'
        }`}
        style={{ color: 'var(--watermark-ink)' }}
      >
        {numeral}
      </span>

      <div
        className={`relative z-10 mb-4 flex items-center gap-3 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span
          className="inline-flex items-center justify-center rounded-[2px] border px-2 py-0.5 font-serif-cn text-xs font-semibold tracking-widest"
          style={{
            borderColor: 'var(--cinnabar)',
            color: 'var(--cinnabar)',
            backgroundColor: 'var(--cinnabar-soft)',
          }}
        >
          {numeral}
        </span>
        <span className="h-px w-10" style={{ backgroundColor: 'var(--border-gold)' }} />
        <span
          className="font-mono-tech text-[11px] tracking-[0.26em] uppercase"
          style={{ color: 'var(--ochre-gold)' }}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={`relative z-10 ${
          lang === 'zh'
            ? 'font-serif-cn text-3xl font-semibold tracking-[0.05em] sm:text-4xl lg:text-[2.75rem]'
            : 'font-serif-en text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.25rem]'
        } leading-[1.15]`}
        style={{ color: 'var(--ink-primary)' }}
      >
        {title}
      </h2>

      <p
        className="relative z-10 mt-4 text-sm leading-[1.9] sm:text-base"
        style={{ color: 'var(--ink-secondary)' }}
      >
        {subtitle}
      </p>
    </motion.div>
  );
};
