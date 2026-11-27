import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { UI_COPY, type Lang } from '../data/i18n';
import type { ServiceOffering } from '../config/profile';
import type { ProjectPreviewKind } from '../data/projects';

export type ThemeMode = 'day' | 'night';
export type PaintingMood = 'mineral' | 'mist' | 'golden';

interface ToastState {
  id: number;
  message: string;
  seal?: string;
}

interface ThemeWave {
  id: number;
  x: number;
  y: number;
  targetTheme: ThemeMode;
}

export interface EstimatorDraft {
  services: ServiceOffering['id'][];
  addons: string[];
  budgetId: string;
  timelineId: string;
  summaryText: string;
}

interface ToastContextValue {
  toast: ToastState | null;
  themeWave: ThemeWave | null;
}

interface AppContextValue {
  theme: ThemeMode;
  lang: Lang;
  t: (typeof UI_COPY)[Lang];
  paintingMood: PaintingMood;
  setPaintingMood: (mood: PaintingMood) => void;
  cyclePaintingMood: () => void;
  ripplesEnabled: boolean;
  brushMode: boolean;
  setBrushMode: (v: boolean) => void;
  toggleBrushMode: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  commandOpen: boolean;
  setCommandOpen: (v: boolean) => void;
  activeCaseStudyId: ProjectPreviewKind | null;
  openCaseStudy: (id: ProjectPreviewKind | null) => void;
  prefersReducedMotion: boolean;
  toggleTheme: (origin?: { x: number; y: number }) => void;
  toggleLang: () => void;
  toggleRipples: () => void;
  showToast: (message: string, seal?: string) => void;
  preselectedService: ServiceOffering['id'] | null;
  selectServiceAndScroll: (serviceId: ServiceOffering['id']) => void;
  clearPreselectedService: () => void;
  estimatorDraft: EstimatorDraft | null;
  applyEstimatorToCommission: (draft: EstimatorDraft) => void;
  clearEstimatorDraft: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);
const ToastContext = createContext<ToastContextValue>({ toast: null, themeWave: null });

const STORAGE_KEYS = {
  theme: 'qinglan_theme_v2',
  lang: 'qinglan_lang_v2',
  ripples: 'qinglan_ripples_v3',
  mood: 'qinglan_mood_v2',
};

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'day';
  return window.localStorage.getItem(STORAGE_KEYS.theme) === 'night' ? 'night' : 'day';
}

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'zh';
  return window.localStorage.getItem(STORAGE_KEYS.lang) === 'en' ? 'en' : 'zh';
}

function getInitialMood(): PaintingMood {
  if (typeof window === 'undefined') return 'mineral';
  const saved = window.localStorage.getItem(STORAGE_KEYS.mood);
  if (saved === 'mist' || saved === 'golden') return saved;
  return 'mineral';
}

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [paintingMood, setPaintingMoodState] = useState<PaintingMood>(getInitialMood);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(getInitialReducedMotion);
  // Default ripples OFF for zero extra fullscreen overlay canvas; user can toggle ON anytime in Footer
  const [ripplesEnabled, setRipplesEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(STORAGE_KEYS.ripples) === 'true';
  });
  const [brushMode, setBrushMode] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<ProjectPreviewKind | null>(null);

  // Isolated Toast & Wave state (never re-renders main page sections!)
  const [toast, setToast] = useState<ToastState | null>(null);
  const [themeWave, setThemeWave] = useState<ThemeWave | null>(null);
  const [preselectedService, setPreselectedService] = useState<ServiceOffering['id'] | null>(null);
  const [estimatorDraft, setEstimatorDraft] = useState<EstimatorDraft | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const waveTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) setRipplesEnabled(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(STORAGE_KEYS.theme, theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'day' ? '#F2ECE1' : '#091015');
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title =
      lang === 'zh'
        ? '青岚造物 · QINGLAN — 东方意境数字艺术与全栈造物工坊'
        : 'QINGLAN STUDIO · 青岚造物 — Crafting Digital Artifacts for Ambitious Brands';
    window.localStorage.setItem(STORAGE_KEYS.lang, lang);
  }, [lang]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.ripples, String(ripplesEnabled));
  }, [ripplesEnabled]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.mood, paintingMood);
  }, [paintingMood]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (waveTimerRef.current) window.clearTimeout(waveTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message: string, seal?: string) => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message, seal });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      setTheme((prev) => {
        const next: ThemeMode = prev === 'day' ? 'night' : 'day';
        if (!prefersReducedMotion) {
          if (waveTimerRef.current) window.clearTimeout(waveTimerRef.current);
          setThemeWave({
            id: Date.now(),
            x: origin?.x ?? window.innerWidth - 72,
            y: origin?.y ?? 36,
            targetTheme: next,
          });
          waveTimerRef.current = window.setTimeout(() => setThemeWave(null), 540);
        }
        const msg = next === 'day' ? UI_COPY[lang].toasts.themeDay : UI_COPY[lang].toasts.themeNight;
        showToast(msg, next === 'day' ? '昼' : '夜');
        return next;
      });
    },
    [lang, prefersReducedMotion, showToast]
  );

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'zh' ? 'en' : 'zh'));
  }, []);

  const toggleRipples = useCallback(() => {
    setRipplesEnabled((prev) => !prev);
  }, []);

  const setPaintingMood = useCallback(
    (mood: PaintingMood) => {
      setPaintingMoodState(mood);
      const label =
        mood === 'mineral'
          ? lang === 'zh'
            ? '画境切换：青绿千里'
            : 'Atmosphere: Mineral Qinglv'
          : mood === 'mist'
          ? lang === 'zh'
            ? '画境切换：烟雨淡墨'
            : 'Atmosphere: Ink Rain Mist'
          : lang === 'zh'
          ? '画境切换：赭金秋岚'
          : 'Atmosphere: Ochre Gold Dusk';
      const seal = mood === 'mineral' ? '青' : mood === 'mist' ? '岚' : '金';
      showToast(label, seal);
    },
    [lang, showToast]
  );

  const cyclePaintingMood = useCallback(() => {
    const order: PaintingMood[] = ['mineral', 'mist', 'golden'];
    const next = order[(order.indexOf(paintingMood) + 1) % order.length];
    setPaintingMood(next);
  }, [paintingMood, setPaintingMood]);

  const toggleBrushMode = useCallback(() => {
    setBrushMode((prev) => {
      const next = !prev;
      showToast(
        next
          ? lang === 'zh'
            ? '已开启「挥毫留墨」：可在长卷任意处运笔作画'
            : 'Brush Mode ON: Paint directly across the landscape'
          : lang === 'zh'
          ? '已收笔退出「挥毫留墨」'
          : 'Brush Mode closed',
        next ? '毫' : '收'
      );
      return next;
    });
  }, [lang, showToast]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      showToast(
        next
          ? lang === 'zh'
            ? '山岚古韵声景：已开启'
            : 'Mountain Pentatonic Soundscape: On'
          : lang === 'zh'
          ? '山岚古韵声景：已静音'
          : 'Ambient Soundscape: Muted',
        next ? '音' : '静'
      );
      return next;
    });
  }, [lang, showToast]);

  const selectServiceAndScroll = useCallback(
    (serviceId: ServiceOffering['id']) => {
      setPreselectedService(serviceId);
      const target = document.getElementById('commission');
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
      showToast(UI_COPY[lang].toasts.serviceSelected, '约');
    },
    [lang, prefersReducedMotion, showToast]
  );

  const clearPreselectedService = useCallback(() => {
    setPreselectedService(null);
  }, []);

  const applyEstimatorToCommission = useCallback(
    (draft: EstimatorDraft) => {
      setEstimatorDraft(draft);
      const target = document.getElementById('commission');
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
      showToast(
        lang === 'zh'
          ? '已将估价配置清单同步至约稿单'
          : 'Scoped estimate synced into your project brief',
        '算'
      );
    },
    [lang, prefersReducedMotion, showToast]
  );

  const clearEstimatorDraft = useCallback(() => {
    setEstimatorDraft(null);
  }, []);

  const appValue = useMemo<AppContextValue>(
    () => ({
      theme,
      lang,
      t: UI_COPY[lang],
      paintingMood,
      setPaintingMood,
      cyclePaintingMood,
      ripplesEnabled,
      brushMode,
      setBrushMode,
      toggleBrushMode,
      soundEnabled,
      toggleSound,
      commandOpen,
      setCommandOpen,
      activeCaseStudyId,
      openCaseStudy: setActiveCaseStudyId,
      prefersReducedMotion,
      toggleTheme,
      toggleLang,
      toggleRipples,
      showToast,
      preselectedService,
      selectServiceAndScroll,
      clearPreselectedService,
      estimatorDraft,
      applyEstimatorToCommission,
      clearEstimatorDraft,
    }),
    [
      theme,
      lang,
      paintingMood,
      setPaintingMood,
      cyclePaintingMood,
      ripplesEnabled,
      brushMode,
      toggleBrushMode,
      soundEnabled,
      toggleSound,
      commandOpen,
      activeCaseStudyId,
      prefersReducedMotion,
      toggleTheme,
      toggleLang,
      toggleRipples,
      showToast,
      preselectedService,
      selectServiceAndScroll,
      clearPreselectedService,
      estimatorDraft,
      applyEstimatorToCommission,
      clearEstimatorDraft,
    ]
  );

  const toastValue = useMemo<ToastContextValue>(() => ({ toast, themeWave }), [toast, themeWave]);

  return (
    <AppContext.Provider value={appValue}>
      <ToastContext.Provider value={toastValue}>{children}</ToastContext.Provider>
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export function useToast() {
  return useContext(ToastContext);
}
