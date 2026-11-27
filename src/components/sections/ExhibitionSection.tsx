import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GalleryHorizontalEnd,
  Github,
  Info,
  LayoutGrid,
} from 'lucide-react';
import { CURATED_PROJECTS } from '../../data/projects';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../ui/SectionHeader';
import { CinnabarSeal } from '../ui/CinnabarSeal';
import { ProjectPreviewStage } from './ProjectPreviewStage';
import { CaseStudyModal } from './CaseStudyModal';

type FilterType = 'all' | 'brand' | 'saas' | 'ai';

const FILTERS: Array<{ id: FilterType; zh: string; en: string }> = [
  { id: 'all', zh: '全部展品', en: 'All Works' },
  { id: 'brand', zh: '3D 品牌', en: '3D Brand' },
  { id: 'saas', zh: '商业 SaaS', en: 'SaaS' },
  { id: 'ai', zh: 'AI 工作流', en: 'AI Flow' },
];

/**
 * 第二幕 · 典藏作品展陈 3.0（Museum Paged Pedestal + Archive Grid）
 * - 彻底移除原生丑陋横向滚动条与右侧半截卡片裁切
 * - 精赏模式：100% 居中画廊主展台 + 丝滑切卷过渡 + 展品索引切换条 + 键盘 ←/→ 切换
 * - 全览模式：三列宋式装裱并排画册
 */
export const ExhibitionSection: React.FC = () => {
  const { lang, t, activeCaseStudyId, openCaseStudy, prefersReducedMotion } = useApp();
  const [filter, setFilter] = useState<FilterType>('all');
  const [viewMode, setViewMode] = useState<'stage' | 'grid'>('stage');
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);

  const visibleProjects = useMemo(
    () => (filter === 'all' ? CURATED_PROJECTS : CURATED_PROJECTS.filter((p) => p.filterKey === filter)),
    [filter]
  );

  // Keep activeIdx within bounds when filter changes
  const safeIdx = Math.min(activeIdx, Math.max(visibleProjects.length - 1, 0));
  const currentProject = visibleProjects[safeIdx];

  const activeModalProject = useMemo(
    () => CURATED_PROJECTS.find((p) => p.id === activeCaseStudyId) ?? null,
    [activeCaseStudyId]
  );

  const goToExhibit = (nextIdx: number) => {
    if (visibleProjects.length <= 1) return;
    const wrapped = (nextIdx + visibleProjects.length) % visibleProjects.length;
    setDirection(nextIdx >= safeIdx ? 1 : -1);
    setActiveIdx(wrapped);
  };

  // Optional keyboard ← / → navigation when exhibition is in view and no modal/input is focused
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== 'stage' || activeCaseStudyId || visibleProjects.length <= 1) return;
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      const section = document.getElementById('exhibition');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.65 && rect.bottom > window.innerHeight * 0.35;
      if (!inView) return;

      if (e.key === 'ArrowRight') {
        goToExhibit(safeIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        goToExhibit(safeIdx - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section id="exhibition" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header + Unified Single-Row Toolbar */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <div className="[&>div]:mb-0">
            <SectionHeader
              numeral={t.exhibition.sectionNumeral}
              eyebrow={t.exhibition.eyebrow}
              title={t.exhibition.title}
              subtitle={t.exhibition.subtitle}
            />
          </div>

          {/* Single-Row Aligned Filter + View Switcher Bar */}
          <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
            <div
              className="inline-flex items-center gap-0.5 rounded-[3px] border p-1"
              style={{ backgroundColor: 'var(--bg-scroll)', borderColor: 'var(--border-subtle)' }}
            >
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setFilter(f.id);
                      setActiveIdx(0);
                    }}
                    className="cursor-pointer whitespace-nowrap rounded-[2px] px-2.5 py-1 text-xs transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--azurite)' : 'transparent',
                      color: active ? '#FAF6EE' : 'var(--ink-secondary)',
                      fontWeight: active ? 500 : 400,
                    }}
                  >
                    {f[lang]}
                  </button>
                );
              })}
            </div>

            <div
              className="hidden items-center gap-0.5 rounded-[3px] border p-1 lg:inline-flex"
              style={{ backgroundColor: 'var(--bg-scroll)', borderColor: 'var(--border-subtle)' }}
            >
              <button
                type="button"
                onClick={() => setViewMode('stage')}
                title={lang === 'zh' ? '画廊精赏视图' : 'Gallery Pedestal View'}
                aria-label="Gallery pedestal view"
                className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-[2px] px-2 text-xs transition-colors"
                style={{
                  backgroundColor: viewMode === 'stage' ? 'var(--accent-soft)' : 'transparent',
                  color: viewMode === 'stage' ? 'var(--malachite)' : 'var(--ink-muted)',
                }}
              >
                <GalleryHorizontalEnd className="h-3.5 w-3.5" />
                <span>{lang === 'zh' ? '精赏' : 'Stage'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                title={lang === 'zh' ? '三卷全览视图' : 'Archive Grid View'}
                aria-label="Archive grid view"
                className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-[2px] px-2 text-xs transition-colors"
                style={{
                  backgroundColor: viewMode === 'grid' ? 'var(--accent-soft)' : 'transparent',
                  color: viewMode === 'grid' ? 'var(--malachite)' : 'var(--ink-muted)',
                }}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>{lang === 'zh' ? '全览' : 'Grid'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* STAGE VIEW: Full-Width Clean Museum Pedestal + Exhibit Switcher Strip */}
        {viewMode === 'stage' && currentProject ? (
          <div className="space-y-4">
            {/* Exhibit Index Switcher Bar */}
            {visibleProjects.length > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {visibleProjects.map((proj, idx) => {
                    const isSelected = idx === safeIdx;
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => goToExhibit(idx)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-[3px] border px-3.5 py-2 text-xs transition-all duration-200"
                        style={{
                          backgroundColor: isSelected ? 'var(--bg-scroll-elevated)' : 'var(--bg-scroll)',
                          borderColor: isSelected ? 'var(--cinnabar)' : 'var(--border-subtle)',
                          color: isSelected ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                          fontWeight: isSelected ? 600 : 400,
                        }}
                      >
                        <span
                          className="font-serif-cn text-xs"
                          style={{ color: isSelected ? 'var(--cinnabar)' : 'var(--ochre-gold)' }}
                        >
                          {proj.numeral}
                        </span>
                        <span className="font-serif-en text-sm tracking-wide">{proj.name}</span>
                        <span
                          className="hidden text-[11px] sm:inline"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          · {proj.category[lang].split('&')[0].trim()}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Prev / Counter / Next */}
                <div className="flex items-center gap-2">
                  <span
                    className="font-mono-tech text-xs"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    0{safeIdx + 1} / 0{visibleProjects.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Previous exhibit"
                    onClick={() => goToExhibit(safeIdx - 1)}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[3px] border transition-colors hover:border-[var(--azurite)]"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-scroll)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next exhibit"
                    onClick={() => goToExhibit(safeIdx + 1)}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[3px] border transition-colors hover:border-[var(--azurite)]"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-scroll)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Main Pedestal Frame */}
            <AnimatePresence initial={false}>
              <motion.article
                key={currentProject.id}
                initial={prefersReducedMotion ? false : { opacity: 0.65, x: direction * 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="group mount-frame overflow-hidden p-5 sm:p-8"
              >
                {/* Top Exhibit Header */}
                <div
                  className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b pb-4"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-center gap-3">
                    <CinnabarSeal text={currentProject.numeral} size="sm" variant="outline" />
                    <div>
                      <div
                        className="font-mono-tech text-[10px] tracking-[0.22em]"
                        style={{ color: 'var(--ochre-gold)' }}
                      >
                        {t.exhibition.exhibitPrefix}
                        {currentProject.numeral} · {currentProject.indexLabel}
                      </div>
                      <div className="text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                        {currentProject.category[lang]}
                      </div>
                    </div>
                  </div>
                  <span
                    className="rounded-[2px] border px-2.5 py-0.5 font-mono-tech text-[11px]"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
                  >
                    {currentProject.year}
                  </span>
                </div>

                {/* Inner Split: Playable Sandbox (Left) + Commercial Narrative & Actions (Right) */}
                <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-9">
                  <div className="lg:col-span-7">
                    <ProjectPreviewStage project={currentProject} />
                  </div>

                  <div className="flex h-full flex-col justify-between gap-5 lg:col-span-5">
                    <div>
                      <h3
                        className="font-serif-en text-3xl font-semibold tracking-wide sm:text-4xl"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {currentProject.name}
                      </h3>
                      <p
                        className="mt-2 font-serif-cn text-sm font-medium leading-relaxed sm:text-base"
                        style={{ color: 'var(--azurite)' }}
                      >
                        {currentProject.tagline[lang]}
                      </p>
                      <p
                        className="mt-3 text-xs leading-[1.85] sm:text-sm"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {currentProject.summary[lang]}
                      </p>
                    </div>

                    {/* 3 KPI Strip */}
                    <div
                      className="grid grid-cols-3 gap-2 rounded-[2px] border p-3"
                      style={{
                        backgroundColor: 'var(--bg-paper)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      {currentProject.metrics.map((metric) => (
                        <div key={metric.value} className="text-center">
                          <div
                            className="font-mono-tech text-xs font-semibold sm:text-sm"
                            style={{ color: 'var(--malachite)' }}
                          >
                            {metric.value}
                          </div>
                          <div
                            className="mt-0.5 text-[10px] leading-tight"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            {metric.label[lang]}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5">
                      {currentProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[2px] border px-2 py-0.5 font-mono-tech text-[10px]"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => openCaseStudy(currentProject.id)}
                        className="inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[3px] border px-4 py-2.5 text-xs font-medium tracking-wider transition-all duration-200 hover:-translate-y-0.5"
                        style={{
                          borderColor: 'var(--azurite)',
                          backgroundColor: 'var(--azurite-soft)',
                          color: 'var(--azurite)',
                        }}
                      >
                        <BookOpen className="h-3.5 w-3.5 shrink-0" />
                        <span>{t.exhibition.caseStudyBtn}</span>
                      </button>

                      <a
                        href={currentProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[3px] px-4 py-2.5 text-xs font-medium tracking-wider transition-all duration-200 hover:-translate-y-0.5"
                        style={{
                          backgroundColor: 'var(--cinnabar)',
                          color: 'var(--cinnabar-ink)',
                        }}
                      >
                        <span>{t.exhibition.liveAppBtn}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </a>

                      <a
                        href={currentProject.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        title={t.exhibition.repoBtn}
                        aria-label={`${currentProject.name} GitHub`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] border transition-opacity hover:opacity-75"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* High-Contrast Integrated Interactive Hint Footer */}
                <div
                  className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5 text-xs"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Info className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--ochre-gold)' }} />
                    <span>
                      {lang === 'zh'
                        ? '左侧展品内窗支持直接操作（3D 材质与激光刻字 / RBAC 权限切换 / AI DAG 实时推演），也可按键盘 ← → 切换展品。'
                        : 'Live interactive preview on the left (3D engraving / RBAC roles / AI DAG run). Use ← → keys to switch exhibits.'}
                    </span>
                  </span>
                  <span
                    className="font-mono-tech text-[10px] tracking-[0.18em]"
                    style={{ color: 'var(--ochre-gold)' }}
                  >
                    {t.exhibition.scrollTip}
                  </span>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        ) : (
          /* GRID VIEW: Balanced 3-Column Archive Gallery */
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="group mount-frame flex flex-col justify-between overflow-hidden p-5"
              >
                <div>
                  <div
                    className="mb-4 flex items-center justify-between border-b pb-3"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="flex items-center gap-2.5">
                      <CinnabarSeal text={project.numeral} size="xs" variant="outline" />
                      <span
                        className="font-mono-tech text-[10px] tracking-[0.18em]"
                        style={{ color: 'var(--ochre-gold)' }}
                      >
                        {project.indexLabel}
                      </span>
                    </div>
                    <span className="font-mono-tech text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                      {project.year}
                    </span>
                  </div>

                  <ProjectPreviewStage project={project} compact />

                  <h3
                    className="mt-4 font-serif-en text-2xl font-semibold"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {project.name}
                  </h3>
                  <p className="mt-1 text-xs" style={{ color: 'var(--azurite)' }}>
                    {project.category[lang]}
                  </p>
                  <p
                    className="mt-2 line-clamp-3 text-xs leading-relaxed"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {project.summary[lang]}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 pt-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                  <button
                    type="button"
                    onClick={() => openCaseStudy(project.id)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[3px] border px-3 py-2 text-xs font-medium"
                    style={{
                      borderColor: 'var(--azurite)',
                      backgroundColor: 'var(--azurite-soft)',
                      color: 'var(--azurite)',
                    }}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{t.exhibition.caseStudyBtn}</span>
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-[3px] px-3 py-2 text-xs font-medium"
                    style={{ backgroundColor: 'var(--cinnabar)', color: 'var(--cinnabar-ink)' }}
                  >
                    <span>{t.exhibition.liveAppBtn}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Technical Monograph Modal */}
      <CaseStudyModal project={activeModalProject} onClose={() => openCaseStudy(null)} />
    </section>
  );
};
