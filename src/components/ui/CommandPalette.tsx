import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Compass,
  Copy,
  Globe,
  Moon,
  Paintbrush,
  Palette,
  Search,
  Sun,
  Volume2,
  X,
} from 'lucide-react';
import { STUDIO_PROFILE } from '../../config/profile';
import { useApp } from '../../context/AppContext';

interface CommandAction {
  id: string;
  groupZh: string;
  groupEn: string;
  labelZh: string;
  labelEn: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

/**
 * 全局快捷命令面板（Ctrl+K / ⌘K）
 * 一键跳转任意章节、直达作品架构复盘、切换昼夜/画境/双语/音效/挥毫留墨或复制联系方式
 */
export const CommandPalette: React.FC = () => {
  const {
    commandOpen,
    setCommandOpen,
    theme,
    lang,
    toggleTheme,
    toggleLang,
    cyclePaintingMood,
    toggleBrushMode,
    toggleSound,
    openCaseStudy,
    showToast,
  } = useApp();

  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const scrollTo = (id: string) => {
    setCommandOpen(false);
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const actions = useMemo<CommandAction[]>(
    () => [
      {
        id: 'nav-exhibition',
        groupZh: '长卷导航',
        groupEn: 'Navigation',
        labelZh: '前往：典藏作品展陈',
        labelEn: 'Jump to: Curated Works',
        keywords: 'works exhibition aura pulseops synthflow 作品 展陈',
        icon: <Compass className="h-4 w-4" />,
        run: () => scrollTo('exhibition'),
      },
      {
        id: 'nav-services',
        groupZh: '长卷导航',
        groupEn: 'Navigation',
        labelZh: '前往：造物服务与交互式估价台',
        labelEn: 'Jump to: Services & Quote Estimator',
        keywords: 'services pricing quote estimator 服务 报价 估价',
        icon: <Compass className="h-4 w-4" />,
        run: () => scrollTo('services'),
      },
      {
        id: 'nav-commission',
        groupZh: '长卷导航',
        groupEn: 'Navigation',
        labelZh: '前往：垂询约稿单',
        labelEn: 'Jump to: Commission Inquiry',
        keywords: 'commission contact hire 约稿 联系 表单',
        icon: <Compass className="h-4 w-4" />,
        run: () => scrollTo('commission'),
      },
      {
        id: 'case-aura',
        groupZh: '架构复盘',
        groupEn: 'Monographs',
        labelZh: '打开复盘：AURA（3D 声学旗舰定制站）',
        labelEn: 'Inspect Monograph: AURA (3D Flagship)',
        keywords: 'aura 3d threejs webgl fastify prisma 声学',
        icon: <BookOpen className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          openCaseStudy('aura');
        },
      },
      {
        id: 'case-pulseops',
        groupZh: '架构复盘',
        groupEn: 'Monographs',
        labelZh: '打开复盘：PulseOps（企业级商业 SaaS）',
        labelEn: 'Inspect Monograph: PulseOps (Growth SaaS)',
        keywords: 'pulseops saas rbac recharts postgresql 企业',
        icon: <BookOpen className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          openCaseStudy('pulseops');
        },
      },
      {
        id: 'case-synthflow',
        groupZh: '架构复盘',
        groupEn: 'Monographs',
        labelZh: '打开复盘：SynthFlow（AI 可视化工作流引擎）',
        labelEn: 'Inspect Monograph: SynthFlow (AI DAG Engine)',
        keywords: 'synthflow ai llm rag fastapi sse react flow 智能体',
        icon: <BookOpen className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          openCaseStudy('synthflow');
        },
      },
      {
        id: 'art-theme',
        groupZh: '艺术交互',
        groupEn: 'Atmosphere',
        labelZh: theme === 'day' ? '切换昼夜：化境至「夜墨青岚」' : '切换昼夜：化境至「宣纸青绿」',
        labelEn: theme === 'day' ? 'Switch Realm: Night Ink-Mist' : 'Switch Realm: Xuan-Paper Day',
        keywords: 'theme dark light day night 昼 夜 主题 切换',
        icon: theme === 'day' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          toggleTheme();
        },
      },
      {
        id: 'art-mood',
        groupZh: '艺术交互',
        groupEn: 'Atmosphere',
        labelZh: '切换山水画境调色（青绿 / 烟雨 / 赭金）',
        labelEn: 'Cycle Landscape Mood (Qinglv / Mist / Gold)',
        keywords: 'mood palette color mineral mist golden 画境 调色',
        icon: <Palette className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          cyclePaintingMood();
        },
      },
      {
        id: 'art-brush',
        groupZh: '艺术交互',
        groupEn: 'Atmosphere',
        labelZh: '开启/关闭「挥毫留墨」交互画笔',
        labelEn: 'Toggle Interactive Brush Painting Mode',
        keywords: 'brush paint draw calligraphy 挥毫 画笔 作画',
        icon: <Paintbrush className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          toggleBrushMode();
        },
      },
      {
        id: 'art-sound',
        groupZh: '艺术交互',
        groupEn: 'Atmosphere',
        labelZh: '开启/静音「山岚五声古韵」声景',
        labelEn: 'Toggle Pentatonic Mountain Soundscape',
        keywords: 'sound audio music ambient 声音 音效 古琴',
        icon: <Volume2 className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          toggleSound();
        },
      },
      {
        id: 'sys-lang',
        groupZh: '快捷操作',
        groupEn: 'Utilities',
        labelZh: '切换语言：中文 ↔ English',
        labelEn: 'Switch Language: 中文 ↔ English',
        keywords: 'lang language chinese english 语言 中英',
        icon: <Globe className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          toggleLang();
        },
      },
      {
        id: 'copy-email',
        groupZh: '快捷操作',
        groupEn: 'Utilities',
        labelZh: `复制工作室邮箱：${STUDIO_PROFILE.contact.email}`,
        labelEn: `Copy Studio Email: ${STUDIO_PROFILE.contact.email}`,
        keywords: 'copy email mail 邮箱 复制',
        icon: <Copy className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          navigator.clipboard?.writeText(STUDIO_PROFILE.contact.email).catch(() => {});
          showToast(lang === 'zh' ? '邮箱已复制至剪贴板' : 'Email copied to clipboard', '邮');
        },
      },
      {
        id: 'copy-wechat',
        groupZh: '快捷操作',
        groupEn: 'Utilities',
        labelZh: `复制微信号：${STUDIO_PROFILE.contact.wechat}`,
        labelEn: `Copy WeChat ID: ${STUDIO_PROFILE.contact.wechat}`,
        keywords: 'copy wechat 微信 复制',
        icon: <Copy className="h-4 w-4" />,
        run: () => {
          setCommandOpen(false);
          navigator.clipboard?.writeText(STUDIO_PROFILE.contact.wechat).catch(() => {});
          showToast(lang === 'zh' ? '微信号已复制至剪贴板' : 'WeChat ID copied to clipboard', '微');
        },
      },
    ],
    [
      theme,
      lang,
      setCommandOpen,
      openCaseStudy,
      toggleTheme,
      cyclePaintingMood,
      toggleBrushMode,
      toggleSound,
      toggleLang,
      showToast,
    ]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.labelZh.toLowerCase().includes(q) ||
        a.labelEn.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!commandOpen) return;
    setQuery('');
    setCursor(0);
    window.setTimeout(() => inputRef.current?.focus(), 40);
  }, [commandOpen]);

  useEffect(() => {
    if (!commandOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCommandOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setCursor((c) => (filtered.length ? (c + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setCursor((c) => (filtered.length ? (c - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[cursor]) {
        e.preventDefault();
        filtered[cursor].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandOpen, filtered, cursor, setCommandOpen]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Scroll Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setCommandOpen(false)}
          className="fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[12vh]"
          style={{ backgroundColor: 'rgba(9, 16, 21, 0.74)' }}
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="mount-frame w-full max-w-xl overflow-hidden will-change-transform"
            style={{ backgroundColor: 'var(--bg-scroll-elevated)' }}
          >
            {/* Search Input */}
            <div
              className="flex items-center gap-3 border-b px-4 py-3.5"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--ochre-gold)' }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCursor(0);
                }}
                placeholder={
                  lang === 'zh'
                    ? '搜索章节、作品复盘、画境切换或快捷指令…'
                    : 'Search sections, monographs, atmosphere or actions…'
                }
                className="w-full bg-transparent text-sm outline-none"
                style={{ color: 'var(--ink-primary)' }}
              />
              <button
                type="button"
                onClick={() => setCommandOpen(false)}
                className="cursor-pointer rounded-[2px] border p-1"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Action List */}
            <div className="max-h-[54vh] overflow-y-auto p-2" data-lenis-prevent>
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {lang === 'zh' ? '未匹配到指令' : 'No matching commands'}
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === cursor;
                  const prevGroup = idx > 0 ? filtered[idx - 1].groupEn : '';
                  const showGroupHeader = item.groupEn !== prevGroup;
                  return (
                    <React.Fragment key={item.id}>
                      {showGroupHeader && (
                        <div
                          className="px-3 pb-1 pt-2.5 font-mono-tech text-[10px] tracking-[0.18em] uppercase"
                          style={{ color: 'var(--ochre-gold)' }}
                        >
                          {lang === 'zh' ? item.groupZh : item.groupEn}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setCursor(idx)}
                        onClick={item.run}
                        className="flex w-full cursor-pointer items-center justify-between rounded-[3px] px-3 py-2 text-left transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                          color: active ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                        }}
                      >
                        <span className="flex items-center gap-3 text-xs sm:text-sm">
                          <span style={{ color: active ? 'var(--malachite)' : 'var(--ink-muted)' }}>
                            {item.icon}
                          </span>
                          <span>{lang === 'zh' ? item.labelZh : item.labelEn}</span>
                        </span>
                        {active && (
                          <span
                            className="font-mono-tech text-[10px]"
                            style={{ color: 'var(--malachite)' }}
                          >
                            ↵
                          </span>
                        )}
                      </button>
                    </React.Fragment>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div
              className="flex items-center justify-between border-t px-4 py-2 font-mono-tech text-[10px]"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
            >
              <span>↑↓ {lang === 'zh' ? '选择' : 'Navigate'} · ↵ {lang === 'zh' ? '执行' : 'Run'}</span>
              <span>ESC {lang === 'zh' ? '合卷' : 'Close'}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
