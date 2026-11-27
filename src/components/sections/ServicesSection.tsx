import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Clock, Wallet } from 'lucide-react';
import { STUDIO_PROFILE } from '../../config/profile';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../ui/SectionHeader';
import { ScopeEstimator } from './ScopeEstimator';

/**
 * 第三幕 · 造物服务与交付标准 2.0（Service Matrix + Interactive Quote Estimator）
 */
export const ServicesSection: React.FC = () => {
  const { lang, t, selectServiceAndScroll } = useApp();

  return (
    <section id="services" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          numeral={t.services.sectionNumeral}
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          subtitle={t.services.subtitle}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
          {STUDIO_PROFILE.services.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.34, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="group mount-frame flex flex-col justify-between overflow-hidden p-6 sm:p-7"
            >
              {/* Hanging Scroll Top Mineral Trim */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-75 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, var(--malachite) 50%, transparent 100%)',
                }}
              />

              <div>
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-[2px] border font-serif-cn text-base font-semibold"
                      style={{
                        borderColor: 'var(--border-gold)',
                        backgroundColor: 'var(--bg-paper)',
                        color: 'var(--azurite)',
                      }}
                    >
                      {service.numeral}
                    </span>
                    <span
                      className="font-mono-tech text-[10px] tracking-[0.22em]"
                      style={{ color: 'var(--ochre-gold)' }}
                    >
                      SCOPE {service.index}
                    </span>
                  </div>

                  <span
                    className="rounded-[2px] px-2 py-0.5 text-[10px]"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--malachite)',
                    }}
                  >
                    {service.accentNote[lang]}
                  </span>
                </div>

                <h3
                  className={`${
                    lang === 'zh'
                      ? 'font-serif-cn text-xl font-semibold sm:text-2xl'
                      : 'font-serif-en text-2xl font-semibold sm:text-[1.7rem]'
                  } leading-snug`}
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {service.title[lang]}
                </h3>
                <p
                  className="mt-2 text-xs leading-relaxed sm:text-sm"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {service.subtitle[lang]}
                </p>

                <div
                  className="mt-4 rounded-[2px] border px-3.5 py-2.5 text-xs leading-relaxed"
                  style={{
                    backgroundColor: 'var(--bg-paper)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {service.idealFor[lang]}
                </div>

                <div className="mt-6">
                  <div
                    className="mb-3 font-mono-tech text-[10px] tracking-[0.2em] uppercase"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {t.services.deliverablesLabel}
                  </div>
                  <ul className="space-y-2.5">
                    {service.deliverables[lang].map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: 'var(--malachite)' }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div
                className="mt-7 border-t pt-5"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="mb-4 grid grid-cols-[0.82fr_1.18fr] gap-3">
                  <div>
                    <div
                      className="flex items-center gap-1 text-[10px]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <Clock className="h-3 w-3" />
                      <span>{t.services.timelineLabel}</span>
                    </div>
                    <div
                      className="mt-1 whitespace-nowrap font-mono-tech text-xs font-medium"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {service.timeline[lang]}
                    </div>
                  </div>

                  <div>
                    <div
                      className="flex items-center gap-1 text-[10px]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <Wallet className="h-3 w-3" />
                      <span>{t.services.budgetLabel}</span>
                    </div>
                    <div
                      className="mt-1 whitespace-nowrap font-mono-tech text-xs font-semibold"
                      style={{ color: 'var(--azurite)' }}
                    >
                      {service.budget[lang]}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => selectServiceAndScroll(service.id)}
                  className="group/btn flex w-full cursor-pointer items-center justify-center gap-2 rounded-[3px] border py-2.5 text-xs font-medium tracking-wider transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--bg-paper)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <span>{t.services.ctaBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Interactive Project Scope & Budget Calculator */}
        <ScopeEstimator />
      </div>
    </section>
  );
};
