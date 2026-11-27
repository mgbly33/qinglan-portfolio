import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';

const CHAPTERS = [
  { id: 'top', zh: '序', en: '00', tipZh: '开卷序章', tipEn: 'Opening' },
  { id: 'exhibition', zh: '壹', en: '01', tipZh: '典藏作品展陈', tipEn: 'Curated Works' },
  { id: 'services', zh: '贰', en: '02', tipZh: '造物服务与估价', tipEn: 'Services & Quote' },
  { id: 'process', zh: '叁', en: '03', tipZh: '匠造四境', tipEn: 'Craft Process' },
  { id: 'about', zh: '肆', en: '04', tipZh: '关于青岚', tipEn: 'Atelier' },
  { id: 'commission', zh: '伍', en: '05', tipZh: '垂询约稿', tipEn: 'Commission' },
] as const;

/**
 * 零重渲染「宋式长卷目录尺」
 * - 进度条与百分比通过直接 DOM ref + RAF 更新（滚动时 0 React 重渲染、0 layout thrashing）
 * - 当前章节通过 IntersectionObserver 精准触发
 */
export const ScrollCompass: React.FC = () => {
  const { lang } = useApp();
  const [activeId, setActiveId] = useState<string>('top');
  const pctTextRef = useRef<HTMLSpanElement | null>(null);
  const barFillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // 1. IntersectionObserver for active chapter (zero offsetTop reads during scroll)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -58% 0px', threshold: 0 }
    );

    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    // 2. RAF-coalesced direct DOM update for scroll gauge (zero React setState during scroll)
    let rafPending = false;
    const updateGauge = () => {
      rafPending = false;
      const docHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)));
      if (pctTextRef.current) {
        pctTextRef.current.textContent = `${String(pct).padStart(2, '0')}%`;
      }
      if (barFillRef.current) {
        barFillRef.current.style.transform = `scaleY(${pct / 100})`;
      }
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(updateGauge);
      }
    };

    updateGauge();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const jumpTo = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside
      aria-label="Scroll chapter compass"
      className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 2xl:flex"
    >
      <div className="silk-panel flex flex-col items-center gap-2 rounded-sm px-2 py-3">
        <span
          ref={pctTextRef}
          className="font-mono-tech text-[9px] tracking-widest"
          style={{ color: 'var(--ochre-gold)' }}
        >
          00%
        </span>

        {/* GPU-composited scaleY progress gauge */}
        <div
          className="relative h-14 w-[2px] overflow-hidden"
          style={{ backgroundColor: 'var(--border-subtle)' }}
        >
          <div
            ref={barFillRef}
            className="h-full w-full origin-top will-change-transform"
            style={{
              transform: 'scaleY(0)',
              background: 'linear-gradient(180deg, var(--azurite), var(--malachite), var(--cinnabar))',
            }}
          />
        </div>

        {/* Chapter markers */}
        <div className="flex flex-col items-center gap-1.5 pt-1">
          {CHAPTERS.map((ch) => {
            const isActive = activeId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                title={lang === 'zh' ? ch.tipZh : ch.tipEn}
                aria-label={lang === 'zh' ? ch.tipZh : ch.tipEn}
                onClick={() => jumpTo(ch.id)}
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-[2px] border text-[10px] transition-colors duration-200"
                style={{
                  borderColor: isActive ? 'var(--cinnabar)' : 'transparent',
                  backgroundColor: isActive ? 'var(--cinnabar-soft)' : 'transparent',
                  color: isActive ? 'var(--cinnabar)' : 'var(--ink-muted)',
                  fontWeight: isActive ? 600 : 400,
                }}
              >
                <span className={lang === 'zh' ? 'font-serif-cn' : 'font-mono-tech'}>
                  {ch[lang]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
