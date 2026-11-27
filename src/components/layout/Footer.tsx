import React from 'react';
import { ArrowUp, Command, Sparkles } from 'lucide-react';
import { STUDIO_PROFILE } from '../../config/profile';
import { useApp } from '../../context/AppContext';
import { CinnabarSeal } from '../ui/CinnabarSeal';

export const Footer: React.FC = () => {
  const { lang, t, ripplesEnabled, toggleRipples, setCommandOpen } = useApp();

  return (
    <footer
      className="relative z-10 border-t py-10"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-scroll)',
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-10">
        {/* Left: Colophon */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-center sm:justify-start">
          <CinnabarSeal text={STUDIO_PROFILE.studio.sealText} size="xs" variant="solid" />
          <span
            className="font-serif-cn text-sm font-semibold tracking-[0.2em]"
            style={{ color: 'var(--ink-primary)' }}
          >
            {STUDIO_PROFILE.studio.nameZh}
          </span>
          <span className="opacity-30">·</span>
          <span className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
            {t.footer.tagline}
          </span>
          <span className="hidden opacity-30 md:inline">·</span>
          <span className="font-mono-tech text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            © {new Date().getFullYear()} {STUDIO_PROFILE.studio.fullNameEn}. {t.footer.rights}.
          </span>
        </div>

        {/* Right: Quick Controls + Back to Top */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border px-3 py-1.5 font-mono-tech text-[11px] transition-colors"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-secondary)',
              backgroundColor: 'var(--bg-scroll)',
            }}
          >
            <Command className="h-3 w-3" />
            <span>{lang === 'zh' ? '快捷指令 ⌘K' : 'Commands ⌘K'}</span>
          </button>

          <button
            type="button"
            onClick={toggleRipples}
            className="hidden cursor-pointer items-center gap-1.5 rounded-[3px] border px-3 py-1.5 text-[11px] transition-colors md:inline-flex"
            style={{
              borderColor: ripplesEnabled ? 'var(--border-strong)' : 'var(--border-subtle)',
              color: ripplesEnabled ? 'var(--malachite)' : 'var(--ink-muted)',
              backgroundColor: 'var(--bg-scroll)',
            }}
          >
            <Sparkles className="h-3 w-3" />
            <span>
              {t.footer.rippleToggleLabel}: {ripplesEnabled ? 'ON' : 'OFF'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border px-3.5 py-1.5 text-xs font-medium transition-all duration-300 hover:-translate-y-0.5"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-scroll)',
              color: 'var(--ink-primary)',
            }}
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" style={{ color: 'var(--cinnabar)' }} />
          </button>
        </div>
      </div>
    </footer>
  );
};
