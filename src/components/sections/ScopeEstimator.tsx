import React, { useMemo, useState } from 'react';
import { ArrowRight, Calculator, Check, Clock, Layers, RotateCcw, Sparkles } from 'lucide-react';
import { STUDIO_PROFILE, type ServiceOffering } from '../../config/profile';
import { useApp } from '../../context/AppContext';

interface AddonModule {
  id: string;
  zh: string;
  en: string;
  cny: number;
  usd: number;
  weeks: number;
  stack: string;
}

const BASE_TRACKS: Record<
  ServiceOffering['id'],
  { cny: number; usd: number; weeks: number; baseStack: string[] }
> = {
  'brand-flagship': {
    cny: 36000,
    usd: 5200,
    weeks: 3,
    baseStack: ['React 19', 'TypeScript', 'Framer Motion'],
  },
  'commercial-saas': {
    cny: 62000,
    usd: 8800,
    weeks: 5,
    baseStack: ['React 19', 'Node.js / Fastify', 'PostgreSQL + Prisma'],
  },
  'ai-workflow': {
    cny: 54000,
    usd: 7600,
    weeks: 4,
    baseStack: ['React Flow', 'Python FastAPI', 'SSE Streaming'],
  },
};

const ADDON_MODULES: AddonModule[] = [
  { id: 'webgl3d', zh: 'WebGL / 3D 交互定制器', en: 'WebGL / 3D Configurator', cny: 18000, usd: 2600, weeks: 1.5, stack: 'Three.js PBR' },
  { id: 'rbac', zh: '多租户隔离 & RBAC 权限', en: 'Multi-Tenant RBAC', cny: 16000, usd: 2300, weeks: 1.5, stack: 'RBAC + Audit' },
  { id: 'rag', zh: 'AI RAG 检索 & 多模型路由', en: 'AI RAG & Multi-LLM Router', cny: 19000, usd: 2700, weeks: 1.5, stack: 'Vector RAG' },
  { id: 'i18n', zh: '中英双语 & 昼夜双境设计', en: 'Bilingual i18n & Dual Theme', cny: 7000, usd: 1000, weeks: 0.5, stack: 'i18n Engine' },
  { id: 'cms', zh: '内容管理后台 / 数据看板', en: 'Admin CMS & Analytics', cny: 12000, usd: 1700, weeks: 1, stack: 'Admin Studio' },
  { id: 'devops', zh: 'Docker 容器化 & 生产部署', en: 'Docker & Cloud Deployment', cny: 6000, usd: 900, weeks: 0.5, stack: 'Docker / CI' },
];

/**
 * 交互式造物估价与工期测算台
 * 访客自由勾选赛道、功能模块与交付节奏，实时测算参考预算、研发周数与技术栈，并一键带入约稿单
 */
export const ScopeEstimator: React.FC = () => {
  const { lang, applyEstimatorToCommission } = useApp();
  const [track, setTrack] = useState<ServiceOffering['id']>('brand-flagship');
  const [addons, setAddons] = useState<string[]>(['webgl3d', 'i18n']);
  const [priority, setPriority] = useState<'standard' | 'expedited'>('standard');

  const toggleAddon = (id: string) => {
    setAddons((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));
  };

  const calculation = useMemo(() => {
    const base = BASE_TRACKS[track];
    const picked = ADDON_MODULES.filter((m) => addons.includes(m.id));
    const speedFactor = priority === 'expedited' ? 1.18 : 1;
    const weekFactor = priority === 'expedited' ? 0.78 : 1;

    const minCny = Math.round((base.cny + picked.reduce((s, m) => s + m.cny, 0)) * speedFactor);
    const maxCny = Math.round(minCny * 1.24);
    const minUsd = Math.round((base.usd + picked.reduce((s, m) => s + m.usd, 0)) * speedFactor);
    const maxUsd = Math.round(minUsd * 1.24);

    const rawWeeks = (base.weeks + picked.reduce((s, m) => s + m.weeks, 0)) * weekFactor;
    const minWeeks = Math.max(2, Math.floor(rawWeeks));
    const maxWeeks = Math.max(minWeeks + 1, Math.ceil(rawWeeks + 1));

    const stack = Array.from(new Set([...base.baseStack, ...picked.map((m) => m.stack)]));

    const budgetId = minCny < 55000 ? 'tier-1' : minCny < 110000 ? 'tier-2' : 'tier-3';
    const timelineId = priority === 'expedited' ? 'asap' : 'quarter';

    return {
      minCny,
      maxCny,
      minUsd,
      maxUsd,
      minWeeks,
      maxWeeks,
      stack,
      picked,
      budgetId,
      timelineId,
    };
  }, [track, addons, priority]);

  const handleSyncToCommission = () => {
    const trackInfo = STUDIO_PROFILE.services.find((s) => s.id === track);
    const addonNames = calculation.picked.map((m) => (lang === 'zh' ? m.zh : m.en));
    const priceStr =
      lang === 'zh'
        ? `¥${calculation.minCny.toLocaleString()} – ¥${calculation.maxCny.toLocaleString()}`
        : `$${calculation.minUsd.toLocaleString()} – $${calculation.maxUsd.toLocaleString()}`;

    const summaryText =
      lang === 'zh'
        ? `【由造物估价台自动生成】主赛道：${trackInfo?.title.zh ?? ''}；选配模块：${
            addonNames.length ? addonNames.join('、') : '基础标准版'
          }；节奏：${priority === 'expedited' ? '加急冲刺' : '标准匠造'}；参考估价 ${priceStr}（约 ${
            calculation.minWeeks
          }–${calculation.maxWeeks} 周）。`
        : `[Generated via Scope Estimator] Track: ${trackInfo?.title.en ?? ''}; Modules: ${
            addonNames.length ? addonNames.join(', ') : 'Core Foundation'
          }; Pace: ${priority === 'expedited' ? 'Priority Sprint' : 'Standard Craft'}; Est. ${priceStr} (${
            calculation.minWeeks
          }–${calculation.maxWeeks} wks).`;

    applyEstimatorToCommission({
      services: [track],
      addons: addonNames,
      budgetId: calculation.budgetId,
      timelineId: calculation.timelineId,
      summaryText,
    });
  };

  return (
    <div className="mount-frame mt-10 p-6 sm:p-8">
      <div
        className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-[3px] border"
            style={{
              borderColor: 'var(--border-gold)',
              backgroundColor: 'var(--gold-soft)',
              color: 'var(--ochre-gold)',
            }}
          >
            <Calculator className="h-4 w-4" />
          </span>
          <div>
            <h3
              className="font-serif-cn text-lg font-semibold"
              style={{ color: 'var(--ink-primary)' }}
            >
              {lang === 'zh' ? '交互式造物估价与工期测算台' : 'Interactive Scope & Quote Estimator'}
            </h3>
            <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
              {lang === 'zh'
                ? '按需组合模块，实时测算投入区间、研发周期与推荐技术栈'
                : 'Combine modules below to calculate estimated investment, timeline & recommended stack'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setTrack('brand-flagship');
              setAddons(['webgl3d', 'i18n']);
              setPriority('standard');
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border px-2.5 py-1 text-[11px] transition-opacity hover:opacity-75"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-paper)',
              color: 'var(--ink-secondary)',
            }}
          >
            <RotateCcw className="h-3 w-3" />
            <span>{lang === 'zh' ? '重置配置' : 'Reset'}</span>
          </button>
          <span
            className="hidden font-mono-tech text-[10px] tracking-[0.22em] uppercase sm:inline"
            style={{ color: 'var(--ochre-gold)' }}
          >
            REAL-TIME SCOPING TOOL
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="space-y-6 lg:col-span-7">
          {/* Step 1: Track */}
          <div>
            <div className="mb-2.5 text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
              {lang === 'zh' ? '01 · 选择核心项目形态' : '01 · Select Primary Project Track'}
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {STUDIO_PROFILE.services.map((s) => {
                const active = track === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setTrack(s.id)}
                    className="cursor-pointer rounded-[3px] border px-3 py-2.5 text-left transition-all"
                    style={{
                      backgroundColor: active ? 'var(--azurite)' : 'var(--bg-paper)',
                      borderColor: active ? 'var(--azurite)' : 'var(--border-subtle)',
                      color: active ? '#FAF6EE' : 'var(--ink-primary)',
                    }}
                  >
                    <div className="font-mono-tech text-[10px] opacity-75">
                      {s.numeral} · 0{s.index.slice(-1)}
                    </div>
                    <div className="mt-0.5 text-xs font-medium leading-snug">{s.title[lang]}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Modules */}
          <div>
            <div className="mb-2.5 text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
              {lang === 'zh' ? '02 · 自由勾选增强能力模块' : '02 · Toggle Optional Capability Modules'}
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {ADDON_MODULES.map((mod) => {
                const active = addons.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => toggleAddon(mod.id)}
                    className="flex cursor-pointer items-center justify-between rounded-[3px] border px-3 py-2.5 text-left transition-all"
                    style={{
                      backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-paper)',
                      borderColor: active ? 'var(--malachite)' : 'var(--border-subtle)',
                      color: active ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                    }}
                  >
                    <span className="flex items-center gap-2 text-xs font-medium">
                      <span
                        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border"
                        style={{
                          borderColor: active ? 'var(--malachite)' : 'var(--border-strong)',
                          backgroundColor: active ? 'var(--malachite)' : 'transparent',
                          color: '#FAF6EE',
                        }}
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                      <span>{lang === 'zh' ? mod.zh : mod.en}</span>
                    </span>
                    <span
                      className="ml-2 shrink-0 font-mono-tech text-[10px]"
                      style={{ color: active ? 'var(--malachite)' : 'var(--ink-muted)' }}
                    >
                      +{lang === 'zh' ? `¥${(mod.cny / 1000).toFixed(0)}k` : `$${(mod.usd / 1000).toFixed(1)}k`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Pace */}
          <div>
            <div className="mb-2.5 text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
              {lang === 'zh' ? '03 · 期望交付节奏' : '03 · Delivery Pace'}
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPriority('standard')}
                className="cursor-pointer rounded-[3px] border px-3.5 py-2.5 text-left text-xs transition-all"
                style={{
                  backgroundColor: priority === 'standard' ? 'var(--bg-scroll-elevated)' : 'var(--bg-paper)',
                  borderColor: priority === 'standard' ? 'var(--border-gold)' : 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <div className="font-semibold">
                  {lang === 'zh' ? '标准匠造（推荐）' : 'Standard Craft (Recommended)'}
                </div>
                <div className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  {lang === 'zh' ? '常规双周评审与精细打磨' : 'Balanced weekly review rhythm'}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPriority('expedited')}
                className="cursor-pointer rounded-[3px] border px-3.5 py-2.5 text-left text-xs transition-all"
                style={{
                  backgroundColor: priority === 'expedited' ? 'var(--cinnabar-soft)' : 'var(--bg-paper)',
                  borderColor: priority === 'expedited' ? 'var(--cinnabar)' : 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <div className="font-semibold" style={{ color: priority === 'expedited' ? 'var(--cinnabar)' : undefined }}>
                  {lang === 'zh' ? '加急冲刺 (+18%)' : 'Priority Sprint (+18%)'}
                </div>
                <div className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  {lang === 'zh' ? '独占档期，工期压缩约 22%' : 'Dedicated slot, ~22% faster launch'}
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Right Live Quote Summary */}
        <div
          className="flex flex-col justify-between rounded-[3px] border p-5 sm:p-6 lg:col-span-5"
          style={{
            backgroundColor: 'var(--bg-paper)',
            borderColor: 'var(--border-gold)',
          }}
        >
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span
                className="font-mono-tech text-[10px] tracking-[0.2em] uppercase"
                style={{ color: 'var(--ochre-gold)' }}
              >
                {lang === 'zh' ? '实时测算参考' : 'ESTIMATED INVESTMENT'}
              </span>
              <Sparkles className="h-4 w-4" style={{ color: 'var(--ochre-gold)' }} />
            </div>

            <div>
              <div
                className="font-serif-en text-3xl font-semibold tracking-tight sm:text-4xl"
                style={{ color: 'var(--azurite)' }}
              >
                {lang === 'zh'
                  ? `¥${calculation.minCny.toLocaleString()} – ¥${calculation.maxCny.toLocaleString()}`
                  : `$${calculation.minUsd.toLocaleString()} – $${calculation.maxUsd.toLocaleString()}`}
              </div>
              <div
                className="mt-2 flex items-center gap-4 text-xs"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" style={{ color: 'var(--malachite)' }} />
                  {lang === 'zh'
                    ? `预计 ${calculation.minWeeks} – ${calculation.maxWeeks} 周交付`
                    : `Est. ${calculation.minWeeks} – ${calculation.maxWeeks} Weeks`}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" style={{ color: 'var(--ochre-gold)' }} />
                  {calculation.picked.length} {lang === 'zh' ? '项选配模块' : 'Add-on Modules'}
                </span>
              </div>
            </div>

            {/* Itemized Transparent Ledger */}
            <div
              className="space-y-1.5 rounded-[2px] border p-3 text-xs"
              style={{
                backgroundColor: 'var(--bg-scroll)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-center justify-between" style={{ color: 'var(--ink-primary)' }}>
                <span>{lang === 'zh' ? '主赛道基础研发' : 'Core Track Foundation'}</span>
                <span className="font-mono-tech">
                  {lang === 'zh'
                    ? `¥${BASE_TRACKS[track].cny.toLocaleString()}`
                    : `$${BASE_TRACKS[track].usd.toLocaleString()}`}
                </span>
              </div>
              {calculation.picked.map((mod) => (
                <div
                  key={mod.id}
                  className="flex items-center justify-between text-[11px]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  <span className="truncate pr-2">+ {lang === 'zh' ? mod.zh : mod.en}</span>
                  <span className="shrink-0 font-mono-tech">
                    {lang === 'zh' ? `¥${mod.cny.toLocaleString()}` : `$${mod.usd.toLocaleString()}`}
                  </span>
                </div>
              ))}
              {priority === 'expedited' && (
                <div
                  className="flex items-center justify-between border-t pt-1.5 text-[11px] font-medium"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--cinnabar)' }}
                >
                  <span>{lang === 'zh' ? '加急冲刺独占档期系数' : 'Priority Sprint Multiplier'}</span>
                  <span className="font-mono-tech">×1.18</span>
                </div>
              )}
            </div>

            <div className="border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
              <div
                className="mb-2 font-mono-tech text-[10px] tracking-[0.18em] uppercase"
                style={{ color: 'var(--ink-muted)' }}
              >
                {lang === 'zh' ? '建议落地技术栈' : 'RECOMMENDED STACK'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {calculation.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[2px] border px-2 py-0.5 font-mono-tech text-[10px]"
                    style={{
                      backgroundColor: 'var(--bg-scroll-elevated)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSyncToCommission}
            className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-[3px] px-5 py-3 text-xs font-medium tracking-wider transition-all duration-300 hover:-translate-y-0.5 sm:text-sm"
            style={{
              backgroundColor: 'var(--cinnabar)',
              color: 'var(--cinnabar-ink)',
            }}
          >
            <span>
              {lang === 'zh' ? '带此配置清单直达约稿单' : 'Sync This Estimate to Inquiry Form'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
