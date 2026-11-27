import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Menu, Paintbrush, Volume2, VolumeX, X } from 'lucide-react';
import { STUDIO_PROFILE } from '../../config/profile';
import { useApp } from '../../context/AppContext';
import { CinnabarSeal } from '../ui/CinnabarSeal';

const NAV_IDS = ['exhibition', 'services', 'process', 'about', 'commission'] as const;

export const ScrollHeader: React.FC = () => {
  const {
    theme,
    lang,
    t,
    brushMode,
    soundEnabled,
    toggleTheme,
    toggleLang,
    toggleBrushMode,
    toggleSound,
    setCommandOpen,
  } = useApp();

  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let prevScrolled = window.scrollY > 30;
    setScrolled(prevScrolled);

    const onScroll = () => {
      const next = window.scrollY > 30;
      if (next !== prevScrolled) {
        prevScrolled = next;
        setScrolled(next);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id === 'top' ? '' : entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -58% 0px', threshold: 0 }
    );

    ['top', ...NAV_IDS].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const navItems = [
    { id: 'exhibition', label: t.nav.works },
    { id: 'services', label: t.nav.services },
    { id: 'process', label: t.nav.process },
    { id: 'about', label: t.nav.about },
    { id: 'commission', label: t.nav.commission },
  ];

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSealThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-3.5 md:py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div
          className={`flex items-center justify-between rounded-[4px] px-3.5 py-2 transition-all duration-500 sm:px-5 ${
            scrolled ? 'border' : 'border border-transparent'
          }`}
          style={{
            backgroundColor: scrolled ? 'var(--bg-glass-strong)' : 'transparent',
            borderColor: scrolled ? 'var(--border-subtle)' : 'transparent',
            boxShadow: scrolled ? 'var(--shadow-mount)' : 'none',
          }}
        >
          {/* Left: Studio Seal + Architectural Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <CinnabarSeal
              text={STUDIO_PROFILE.studio.sealText}
              size="xs"
              variant="solid"
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex items-baseline gap-2 whitespace-nowrap">
              <span
                className="font-serif-cn text-sm font-semibold tracking-[0.16em] sm:text-base sm:tracking-[0.2em]"
                style={{ color: 'var(--ink-primary)' }}
              >
                {STUDIO_PROFILE.studio.nameZh}
              </span>
              <span
                className="hidden font-serif-en text-[11px] tracking-[0.26em] uppercase xl:inline"
                style={{ color: 'var(--ochre-gold)' }}
              >
                {STUDIO_PROFILE.studio.nameEn}
              </span>
            </div>
          </a>

          {/* Center: Editorial Chapter Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="relative cursor-pointer whitespace-nowrap px-2.5 py-1.5 text-[13px] tracking-wide transition-colors duration-300 xl:px-3.5 xl:text-sm"
                  style={{
                    color: isActive ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                    fontWeight: isActive ? 500 : 400,
                  }}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-3.5 -bottom-0.5 h-[1.5px] origin-center transition-transform duration-250 ease-out"
                    style={{
                      backgroundColor: 'var(--cinnabar)',
                      transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                    }}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right: Brush Mode + Soundscape + Cmd+K + Lang + Day/Night Seal */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Interactive Brush Painting Mode */}
            <button
              type="button"
              onClick={toggleBrushMode}
              title={lang === 'zh' ? '挥毫留墨（在长卷上作画）' : 'Brush Mode (Paint on Scroll)'}
              aria-label={lang === 'zh' ? '挥毫留墨' : 'Brush Mode'}
              aria-pressed={brushMode}
              className="hidden h-8 cursor-pointer items-center gap-1.5 rounded-[3px] border px-2.5 text-xs transition-all duration-300 md:inline-flex"
              style={{
                borderColor: brushMode ? 'var(--cinnabar)' : 'var(--border-subtle)',
                color: brushMode ? 'var(--cinnabar)' : 'var(--ink-secondary)',
                backgroundColor: brushMode ? 'var(--cinnabar-soft)' : 'var(--bg-scroll)',
              }}
            >
              <Paintbrush className="h-3.5 w-3.5" />
              <span className="hidden font-serif-cn xl:inline">
                {lang === 'zh' ? '挥毫' : 'Brush'}
              </span>
            </button>

            {/* Ambient Pentatonic Soundscape Toggle */}
            <button
              type="button"
              onClick={toggleSound}
              title={
                soundEnabled
                  ? lang === 'zh'
                    ? '关闭山岚古韵声景'
                    : 'Mute Ambient Soundscape'
                  : lang === 'zh'
                  ? '开启山岚古韵声景'
                  : 'Play Ambient Pentatonic Soundscape'
              }
              aria-label="Toggle ambient sound"
              aria-pressed={soundEnabled}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[3px] border transition-all duration-300"
              style={{
                borderColor: soundEnabled ? 'var(--malachite)' : 'var(--border-subtle)',
                color: soundEnabled ? 'var(--malachite)' : 'var(--ink-muted)',
                backgroundColor: soundEnabled ? 'var(--accent-soft)' : 'var(--bg-scroll)',
              }}
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>

            {/* Command Palette Shortcut Button */}
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              title={lang === 'zh' ? '快捷命令面板 (Ctrl+K / ⌘K)' : 'Command Palette (Ctrl+K / ⌘K)'}
              aria-label="Open command palette"
              className="hidden h-8 cursor-pointer items-center gap-1 rounded-[3px] border px-2 font-mono-tech text-[10px] transition-colors sm:inline-flex"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-secondary)',
                backgroundColor: 'var(--bg-scroll)',
              }}
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            {/* ZH / EN Sliding Switch (Pure GPU CSS transform) */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Switch language"
              className="relative grid h-8 w-[62px] cursor-pointer grid-cols-2 items-center rounded-[3px] border p-0.5 font-mono-tech text-[11px] tracking-wider"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-scroll)',
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-[2px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{
                  transform: lang === 'zh' ? 'translate3d(0%, 0, 0)' : 'translate3d(100%, 0, 0)',
                  backgroundColor: 'var(--azurite-soft)',
                  border: '1px solid var(--border-strong)',
                }}
              />
              <span
                className="relative z-10 text-center transition-colors duration-200"
                style={{
                  color: lang === 'zh' ? 'var(--ink-primary)' : 'var(--ink-muted)',
                  fontWeight: lang === 'zh' ? 600 : 400,
                }}
              >
                中
              </span>
              <span
                className="relative z-10 text-center transition-colors duration-200"
                style={{
                  color: lang === 'en' ? 'var(--ink-primary)' : 'var(--ink-muted)',
                  fontWeight: lang === 'en' ? 600 : 400,
                }}
              >
                EN
              </span>
            </button>

            {/* Sliding Engraved Cinnabar Seal Switcher: 昼 ⇄ 夜 (Pure GPU CSS transform) */}
            <button
              type="button"
              role="switch"
              aria-checked={theme === 'night'}
              onClick={handleSealThemeClick}
              title={theme === 'day' ? t.nav.dayTitle : t.nav.nightTitle}
              aria-label={theme === 'day' ? t.nav.dayTitle : t.nav.nightTitle}
              className="group relative grid h-8 w-[64px] cursor-pointer grid-cols-2 items-center rounded-[3px] border p-0.5"
              style={{
                borderColor: 'var(--border-gold)',
                backgroundColor: 'var(--bg-scroll)',
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-[2px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{
                  transform: theme === 'day' ? 'translate3d(0%, 0, 0)' : 'translate3d(100%, 0, 0)',
                  backgroundColor: 'var(--cinnabar)',
                  boxShadow: 'inset 0 0 0 1px rgba(250, 246, 238, 0.34)',
                }}
              />
              <span
                className="relative z-10 flex items-center justify-center font-serif-cn text-xs font-semibold transition-colors duration-200"
                style={{
                  color: theme === 'day' ? 'var(--cinnabar-ink)' : 'var(--ink-muted)',
                }}
              >
                昼
              </span>
              <span
                className="relative z-10 flex items-center justify-center font-serif-cn text-xs font-semibold transition-colors duration-200"
                style={{
                  color: theme === 'night' ? 'var(--cinnabar-ink)' : 'var(--ink-muted)',
                }}
              >
                夜
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[3px] border lg:hidden"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
                backgroundColor: 'var(--bg-scroll)',
              }}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile navigation"
              className="mt-2 overflow-hidden rounded-[4px] border p-3 backdrop-blur-xl lg:hidden"
              style={{
                backgroundColor: 'var(--bg-glass-strong)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-mount)',
              }}
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className="flex items-center justify-between rounded-[3px] px-4 py-2.5 text-left text-sm transition-colors"
                    style={{
                      color: activeId === item.id ? 'var(--cinnabar)' : 'var(--ink-primary)',
                      backgroundColor: activeId === item.id ? 'var(--cinnabar-soft)' : 'transparent',
                    }}
                  >
                    <span>{item.label}</span>
                    {activeId === item.id && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: 'var(--cinnabar)' }}
                      />
                    )}
                  </button>
                ))}
                <div
                  className="mt-2 flex items-center gap-2 border-t pt-2.5"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      toggleBrushMode();
                    }}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-[3px] border py-2 text-xs"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <Paintbrush className="h-3.5 w-3.5" style={{ color: 'var(--cinnabar)' }} />
                    <span>{lang === 'zh' ? '挥毫留墨' : 'Brush Mode'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setCommandOpen(true);
                    }}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-[3px] border py-2 text-xs"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <Command className="h-3.5 w-3.5" style={{ color: 'var(--ochre-gold)' }} />
                    <span>{lang === 'zh' ? '快捷命令' : 'Commands'}</span>
                  </button>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
