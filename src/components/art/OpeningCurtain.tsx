import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { STUDIO_PROFILE } from '../../config/profile';
import { useApp } from '../../context/AppContext';
import { CinnabarSeal } from '../ui/CinnabarSeal';

const CURTAIN_SESSION_KEY = 'qinglan_curtain_seen_v1';

/**
 * 1.1 秒极简开卷入场仪式
 * 每次会话仅展示一次，支持点击立即跳过，尊重 prefers-reduced-motion
 */
export const OpeningCurtain: React.FC = () => {
  const { t, prefersReducedMotion } = useApp();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return window.sessionStorage.getItem(CURTAIN_SESSION_KEY) !== '1';
  });

  useEffect(() => {
    if (!visible || prefersReducedMotion) {
      setVisible(false);
      return;
    }
    window.sessionStorage.setItem(CURTAIN_SESSION_KEY, '1');
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [visible, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Opening Scroll"
          onClick={() => setVisible(false)}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden"
          style={{ backgroundColor: 'var(--bg-paper)' }}
        >
          {/* Left & Right gently parting scroll panels */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: '0%' }}
            exit={{ x: '-100%', transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r"
            style={{
              backgroundColor: 'var(--bg-paper)',
              borderColor: 'var(--border-subtle)',
            }}
          />
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%', transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
            className="pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l"
            style={{
              backgroundColor: 'var(--bg-paper)',
              borderColor: 'var(--border-subtle)',
            }}
          />

          {/* Center seal & studio title */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.35 } }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-4 text-center"
          >
            <CinnabarSeal text={STUDIO_PROFILE.studio.sealText} size="lg" variant="solid" />
            <div className="space-y-1">
              <div
                className="font-serif-cn text-2xl tracking-[0.28em]"
                style={{ color: 'var(--ink-primary)' }}
              >
                {STUDIO_PROFILE.studio.nameZh}
              </div>
              <div
                className="font-serif-en text-xs tracking-[0.34em] uppercase"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {t.curtain.subtitle}
              </div>
            </div>
            <span
              className="mt-4 text-[11px] tracking-[0.22em] opacity-55"
              style={{ color: 'var(--ink-muted)' }}
            >
              {t.curtain.skip}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
