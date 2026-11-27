import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Quote } from 'lucide-react';
import { STUDIO_PROFILE } from '../../config/profile';
import type { ProjectPreviewKind } from '../../data/projects';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../ui/SectionHeader';
import { CinnabarSeal } from '../ui/CinnabarSeal';

const CAPABILITY_DEEP_DIVE: Record<
  string,
  {
    projectId: ProjectPreviewKind;
    projectLabel: string;
    standardsZh: string[];
    standardsEn: string[];
    metricZh: string;
    metricEn: string;
  }
> = {
  'frontend-art': {
    projectId: 'aura',
    projectLabel: 'AURA',
    metricZh: '60fps 硬件合成 · 95+ Lighthouse 基准',
    metricEn: '60fps GPU-composited · 95+ Lighthouse baseline',
    standardsZh: [
      '宋式装裱级排版网格、响应式断点与中英双语零错位控制',
      'WebGL / Three.js 材质压缩与低端设备无感降级策略',
      '组件状态隔离、按需懒加载与零 Layout Thrashing 性能纪律',
    ],
    standardsEn: [
      'Editorial grid discipline with zero bilingual/mobile wrapping drift',
      'Compressed WebGL / Three.js PBR assets with graceful GPU fallbacks',
      'Isolated state contexts, lazy hydration & zero layout thrashing',
    ],
  },
  'backend-arch': {
    projectId: 'pulseops',
    projectLabel: 'PulseOps',
    metricZh: 'P95 < 50ms · 多租户 RBAC 强隔离',
    metricEn: 'P95 < 50ms · Strict multi-tenant RBAC isolation',
    standardsZh: [
      '全路由 Zod / Pydantic 强类型入参校验与幂等订单/写操作锁',
      '租户上下文中间件强制注入，杜绝跨工作空间越权读写',
      '不可变审计日志与 PostgreSQL 复合索引支撑十万级聚合查询',
    ],
    standardsEn: [
      'Strict Zod / Pydantic validation with idempotent write locks',
      'Tenant-scoped query guards eliminating cross-workspace data leaks',
      'Immutable audit trails & composite indexes for sub-50ms rollups',
    ],
  },
  'ai-cloud': {
    projectId: 'synthflow',
    projectLabel: 'SynthFlow',
    metricZh: 'TTFT < 180ms · 拓扑并行异步 DAG',
    metricEn: 'TTFT < 180ms · Layer-parallel async DAG runtime',
    standardsZh: [
      '多模型统一适配与自动故障降级（Gemini / OpenAI / DeepSeek）',
      'SSE 实时流式推送与高频 Token 渲染解耦，画布永不掉帧',
      'Docker Compose 一键编排与 Vercel / Cloudflare 零停机上线',
    ],
    standardsEn: [
      'Unified multi-LLM adapter with failover across Gemini, OpenAI & DeepSeek',
      'Decoupled SSE token streaming keeping visual DAG canvases at 60fps',
      'One-command Docker Compose & zero-downtime edge deployments',
    ],
  },
};

const PROJECT_TAG_MAP: Record<string, ProjectPreviewKind> = {
  AURA: 'aura',
  PulseOps: 'pulseops',
  SynthFlow: 'synthflow',
};

/**
 * 第五幕 · 创作者自述与技艺图谱 3.0（Balanced Atelier & Deep-Dive Craft Atlas）
 */
export const AboutSection: React.FC = () => {
  const { lang, t, openCaseStudy } = useApp();
  const [domainFilter, setDomainFilter] = useState<string>('all');

  const visibleGroups =
    domainFilter === 'all'
      ? STUDIO_PROFILE.capabilities
      : STUDIO_PROFILE.capabilities.filter((g) => g.id === domainFilter);

  const singleDeepDive = domainFilter !== 'all' ? CAPABILITY_DEEP_DIVE[domainFilter] : null;

  return (
    <section id="about" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          numeral={t.about.sectionNumeral}
          eyebrow={t.about.eyebrow}
          title={t.about.title}
          subtitle={STUDIO_PROFILE.studio.founderTitle[lang]}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Manifesto & 3 Trust Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 lg:col-span-6"
          >
            <div className="mount-frame relative overflow-hidden p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between">
                <CinnabarSeal text={STUDIO_PROFILE.studio.sealText} size="sm" variant="solid" />
                <span
                  className="font-mono-tech text-[10px] tracking-[0.22em]"
                  style={{ color: 'var(--ochre-gold)' }}
                >
                  {STUDIO_PROFILE.studio.fullNameEn}
                </span>
              </div>

              <blockquote
                className={`${
                  lang === 'zh'
                    ? 'font-serif-cn text-lg font-medium leading-[1.7] sm:text-xl'
                    : 'font-serif-en text-2xl font-medium italic leading-[1.35] sm:text-[1.75rem]'
                }`}
                style={{ color: 'var(--ink-primary)' }}
              >
                {t.about.manifestoTitle}
              </blockquote>

              <div
                className="mt-5 space-y-4 text-sm leading-[1.9]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <p>{t.about.manifestoBody1}</p>
                <p>{t.about.manifestoBody2}</p>
              </div>
            </div>

            {/* 3 Trust Metrics */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {STUDIO_PROFILE.metrics.map((metric) => (
                <div key={metric.label.en} className="mount-frame p-5">
                  <div className="flex items-baseline gap-0.5">
                    <span
                      className="font-serif-en text-3xl font-semibold sm:text-4xl"
                      style={{ color: 'var(--azurite)' }}
                    >
                      {metric.value}
                    </span>
                    {metric.unit && (
                      <span
                        className="font-mono-tech text-base font-semibold"
                        style={{ color: 'var(--cinnabar)' }}
                      >
                        {metric.unit}
                      </span>
                    )}
                  </div>
                  <div
                    className="mt-2 font-serif-cn text-sm font-medium"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {metric.label[lang]}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    {metric.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Interactive Filterable Technical Craft Atlas */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.34, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4 lg:col-span-6"
          >
            <div
              className="flex flex-wrap items-center justify-between gap-2 rounded-[3px] border px-3.5 py-2"
              style={{
                backgroundColor: 'var(--bg-scroll)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <span
                className="font-serif-cn text-sm font-semibold tracking-wider"
                style={{ color: 'var(--ink-primary)' }}
              >
                {t.about.techMapTitle}
              </span>

              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  onClick={() => setDomainFilter('all')}
                  className="cursor-pointer rounded-[2px] border px-2.5 py-0.5 text-[11px] transition-colors"
                  style={{
                    backgroundColor: domainFilter === 'all' ? 'var(--azurite)' : 'var(--bg-paper)',
                    borderColor: domainFilter === 'all' ? 'var(--azurite)' : 'var(--border-subtle)',
                    color: domainFilter === 'all' ? '#FAF6EE' : 'var(--ink-secondary)',
                  }}
                >
                  {lang === 'zh' ? '全部' : 'All'}
                </button>
                {STUDIO_PROFILE.capabilities.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setDomainFilter(g.id)}
                    className="cursor-pointer rounded-[2px] border px-2.5 py-0.5 text-[11px] transition-colors"
                    style={{
                      backgroundColor: domainFilter === g.id ? 'var(--azurite)' : 'var(--bg-paper)',
                      borderColor: domainFilter === g.id ? 'var(--azurite)' : 'var(--border-subtle)',
                      color: domainFilter === g.id ? '#FAF6EE' : 'var(--ink-secondary)',
                    }}
                  >
                    {g.numeral}
                  </button>
                ))}
              </div>
            </div>

            {visibleGroups.map((group) => {
              const linked = CAPABILITY_DEEP_DIVE[group.id];
              return (
                <div key={group.id} className="mount-frame p-5 sm:p-6">
                  <div className="flex items-start gap-3.5">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border font-serif-cn text-sm font-semibold"
                      style={{
                        borderColor: 'var(--border-gold)',
                        backgroundColor: 'var(--bg-paper)',
                        color: 'var(--malachite)',
                      }}
                    >
                      {group.numeral}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3
                          className="font-serif-cn text-base font-semibold"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          {group.title[lang]}
                        </h3>
                        {linked && (
                          <button
                            type="button"
                            onClick={() => openCaseStudy(linked.projectId)}
                            className="inline-flex cursor-pointer items-center gap-1 font-mono-tech text-[10px] transition-opacity hover:opacity-75"
                            style={{ color: 'var(--ochre-gold)' }}
                          >
                            <span>
                              {lang === 'zh' ? `实例：${linked.projectLabel}` : `See ${linked.projectLabel}`}
                            </span>
                            <ArrowUpRight className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        {group.summary[lang]}
                      </p>
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-[2px] border px-2.5 py-1 font-mono-tech text-[11px]"
                            style={{
                              backgroundColor: 'var(--bg-paper)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--ink-primary)',
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Expanded Production Standards Deep-Dive when a single domain is filtered (prevents vertical void) */}
            {singleDeepDive && (
              <div
                className="mount-frame flex flex-1 flex-col justify-between p-5 sm:p-6"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono-tech text-[10px] tracking-[0.2em] uppercase"
                      style={{ color: 'var(--ochre-gold)' }}
                    >
                      {lang === 'zh' ? '生产级交付工程标准' : 'PRODUCTION CRAFT STANDARDS'}
                    </span>
                    <span
                      className="rounded-[2px] px-2 py-0.5 font-mono-tech text-[10px]"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--malachite)' }}
                    >
                      {lang === 'zh' ? singleDeepDive.metricZh : singleDeepDive.metricEn}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {(lang === 'zh' ? singleDeepDive.standardsZh : singleDeepDive.standardsEn).map(
                      (std, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            style={{ color: 'var(--malachite)' }}
                          />
                          <span>{std}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                  <button
                    type="button"
                    onClick={() => setDomainFilter('all')}
                    className="cursor-pointer text-xs transition-opacity hover:opacity-75"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {lang === 'zh' ? '← 返回全部技艺' : '← Show All Capabilities'}
                  </button>
                  <button
                    type="button"
                    onClick={() => openCaseStudy(singleDeepDive.projectId)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] px-3.5 py-2 text-xs font-medium"
                    style={{ backgroundColor: 'var(--azurite)', color: '#FAF6EE' }}
                  >
                    <span>
                      {lang === 'zh'
                        ? `查看 ${singleDeepDive.projectLabel} 架构复盘`
                        : `Inspect ${singleDeepDive.projectLabel} Monograph`}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Client Notes Strip */}
        <div className="mt-14">
          <div className="mb-5 flex items-center gap-3">
            <span
              className="rounded-[2px] border px-3 py-1 font-serif-cn text-xs font-semibold tracking-wider"
              style={{
                backgroundColor: 'var(--bg-scroll)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              {t.about.testimonialsTitle}
            </span>
            <span className="silk-divider flex-1" />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {STUDIO_PROFILE.testimonials.map((item, idx) => {
              const projId = PROJECT_TAG_MAP[item.projectTag];
              return (
                <motion.figure
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.34, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className="mount-frame flex flex-col justify-between p-6"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <Quote className="h-4 w-4 opacity-50" style={{ color: 'var(--ochre-gold)' }} />
                      <button
                        type="button"
                        onClick={() => projId && openCaseStudy(projId)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-[2px] border px-2 py-0.5 font-mono-tech text-[10px] transition-opacity hover:opacity-75"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--malachite)',
                          backgroundColor: 'var(--accent-soft)',
                        }}
                      >
                        <span>{item.projectTag}</span>
                        <ArrowUpRight className="h-2.5 w-2.5" />
                      </button>
                    </div>
                    <p className="text-xs leading-[1.9] sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                      {item.quote[lang]}
                    </p>
                  </div>

                  <figcaption
                    className="mt-5 flex items-center justify-between border-t pt-3.5 text-xs"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <span className="font-serif-cn font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      {item.author[lang]}
                    </span>
                    <span style={{ color: 'var(--ink-muted)' }}>{item.role[lang]}</span>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
