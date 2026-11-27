import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ChevronLeft, ChevronRight, FileCheck2, Users } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../ui/SectionHeader';

const STAGE_BLUEPRINTS = [
  {
    durationZh: '第 1 周',
    durationEn: 'Week 1',
    touchpointZh: '60 分钟深度共创会 + 架构白板评审',
    touchpointEn: '60-min discovery workshop + architecture whiteboard',
    checklistZh: ['核心业务指标与转化漏斗定义', '数据库 E-R 模型与 API 契约草案', '分周里程碑排期与固定总价确认'],
    checklistEn: ['Business KPI & funnel specification', 'Relational schema & API contract draft', 'Fixed milestone calendar & quote sign-off'],
  },
  {
    durationZh: '第 2 周',
    durationEn: 'Week 2',
    touchpointZh: '高定视觉样稿走查 + 实时动效原型确认',
    touchpointEn: 'Art direction critique + interactive motion prototype',
    checklistZh: ['品牌专属色彩/字体与装裱设计系统', '关键核心页面可点击交互原型', '桌面端与移动端响应式视觉定稿'],
    checklistEn: ['Bespoke color, typography & design tokens', 'Clickable prototype of hero & core flows', 'Desktop & mobile responsive visual lock'],
  },
  {
    durationZh: '第 3–6 周',
    durationEn: 'Weeks 3–6',
    touchpointZh: '每周五可访问预览环境 + 进度演示',
    touchpointEn: 'Every-Friday live staging URL + walkthrough',
    checklistZh: ['前后端 TypeScript / Python 严格类型工程', 'RBAC 鉴权、表单校验与边界容错', '60fps 交互性能与 Lighthouse 调优'],
    checklistEn: ['Strict TypeScript / Python production code', 'RBAC auth, validation & resilient fallbacks', '60fps motion tuning & Lighthouse audits'],
  },
  {
    durationZh: '上线 & 护航',
    durationEn: 'Launch+',
    touchpointZh: '生产上线陪跑 + 1v1 源码交接培训',
    touchpointEn: 'Production launch pairing + 1-on-1 handover',
    checklistZh: ['域名、SSL、Docker / Vercel 自动化发布', '完整 README、环境变量与运维手册', '上线后 30 天免费缺陷响应与演进咨询'],
    checklistEn: ['Domain, SSL, Docker / Vercel CI launch', 'Complete README, env & ops handover guide', '30-day post-launch warranty & roadmap advice'],
  },
] as const;

/**
 * 第四幕 · 匠造四境 2.0（Interactive Craft Process Blueprint）
 * 滚动驱动青绿脉络线 + 点击任意阶段展开周度交付验收清单
 */
export const ProcessSection: React.FC = () => {
  const { lang, t } = useApp();
  const [activeIdx, setActiveIdx] = useState(0);

  const activeStep = t.process.steps[activeIdx];
  const blueprint = STAGE_BLUEPRINTS[activeIdx];

  return (
    <section id="process" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          numeral={t.process.sectionNumeral}
          eyebrow={t.process.eyebrow}
          title={t.process.title}
          subtitle={t.process.subtitle}
        />

        <div className="relative">
          {/* Desktop Horizontal Mineral Vein (GPU scaleX driven by active stage — zero JS scroll overhead) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 right-6 top-6 hidden h-[2px] lg:block"
            style={{ backgroundColor: 'var(--border-subtle)' }}
          >
            <div
              className="h-full w-full origin-left transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
              style={{
                transform: `scaleX(${(activeIdx + 1) / 4})`,
                background: 'linear-gradient(90deg, var(--azurite), var(--malachite), var(--ochre-gold))',
              }}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map((step, idx) => {
              const selected = activeIdx === idx;
              return (
                <motion.button
                  key={step.code}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.32, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex cursor-pointer flex-col text-left focus:outline-none"
                >
                  {/* Node Emblem */}
                  <div className="mb-4 flex items-center gap-3 lg:flex-col lg:items-start lg:gap-3">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-[3px] border-2 transition-all duration-300"
                      style={{
                        backgroundColor: selected ? 'var(--azurite)' : 'var(--bg-scroll-elevated)',
                        borderColor: selected
                          ? 'var(--azurite)'
                          : idx === 3
                          ? 'var(--cinnabar)'
                          : 'var(--malachite)',
                        color: selected
                          ? '#FAF6EE'
                          : idx === 3
                          ? 'var(--cinnabar)'
                          : 'var(--azurite)',
                        boxShadow: 'var(--shadow-mount)',
                      }}
                    >
                      <span className="font-serif-cn text-base font-semibold">{step.numeral}</span>
                    </span>

                    <div className="flex items-center gap-2">
                      <span
                        className="font-mono-tech text-[10px] tracking-[0.22em]"
                        style={{ color: 'var(--ochre-gold)' }}
                      >
                        {step.code}
                      </span>
                      <span className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                        · {lang === 'zh' ? STAGE_BLUEPRINTS[idx].durationZh : STAGE_BLUEPRINTS[idx].durationEn}
                      </span>
                    </div>
                  </div>

                  {/* Step Card */}
                  <div
                    className="mount-frame relative flex h-full w-full flex-col justify-between p-5 transition-colors"
                    style={{
                      borderColor: selected ? 'var(--malachite)' : undefined,
                      backgroundColor: selected ? 'var(--bg-scroll-elevated)' : undefined,
                    }}
                  >
                    {selected && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px]"
                        style={{ backgroundColor: 'var(--malachite)' }}
                      />
                    )}
                    <div>
                      <h3
                        className={`${
                          lang === 'zh'
                            ? 'font-serif-cn text-lg font-semibold'
                            : 'font-serif-en text-2xl font-semibold'
                        }`}
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {step.title}
                      </h3>
                      <p
                        className="mt-2.5 text-xs leading-[1.85] sm:text-sm"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {step.summary}
                      </p>
                    </div>

                    <div
                      className="mt-4 flex items-center justify-between border-t pt-3 text-[11px] font-medium"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        color: selected ? 'var(--cinnabar)' : 'var(--malachite)',
                      }}
                    >
                      <span>{step.artifact}</span>
                      {selected && (
                        <span className="ml-2 shrink-0 font-mono-tech text-[10px]">●</span>
                      )}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Interactive Stage Blueprint Inspection Panel */}
        <motion.div
          key={activeIdx}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mount-frame mt-6 p-6 sm:p-7"
          style={{ borderColor: 'var(--border-strong)' }}
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b pb-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.22em] uppercase" style={{ color: 'var(--ochre-gold)' }}>
              <FileCheck2 className="h-3.5 w-3.5" />
              <span>
                {activeStep.code} · {lang === 'zh' ? '阶段交付蓝图' : 'STAGE DELIVERABLE BLUEPRINT'}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous stage"
                onClick={() => setActiveIdx((i) => (i - 1 + 4) % 4)}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[2px] border transition-colors hover:border-[var(--azurite)]"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-paper)', color: 'var(--ink-primary)' }}
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <span className="px-1 font-mono-tech text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                0{activeIdx + 1} / 04
              </span>
              <button
                type="button"
                aria-label="Next stage"
                onClick={() => setActiveIdx((i) => (i + 1) % 4)}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[2px] border transition-colors hover:border-[var(--azurite)]"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-paper)', color: 'var(--ink-primary)' }}
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <h4
                className="font-serif-cn text-xl font-semibold"
                style={{ color: 'var(--ink-primary)' }}
              >
                {activeStep.title}
              </h4>
              <div
                className="mt-3 flex items-start gap-2 rounded-[2px] border px-3.5 py-2.5 text-xs"
                style={{
                  backgroundColor: 'var(--bg-paper)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <Users className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--azurite)' }} />
                <span>
                  <strong style={{ color: 'var(--ink-primary)' }}>
                    {lang === 'zh' ? '客户协同节点：' : 'Collaboration: '}
                  </strong>
                  {lang === 'zh' ? blueprint.touchpointZh : blueprint.touchpointEn}
                </span>
              </div>
            </div>

            <div className="md:col-span-7">
              <div
                className="mb-3 font-mono-tech text-[10px] tracking-[0.2em] uppercase"
                style={{ color: 'var(--ink-muted)' }}
              >
                {lang === 'zh' ? '本阶段硬性验收清单' : 'ACCEPTANCE CHECKLIST'}
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {(lang === 'zh' ? blueprint.checklistZh : blueprint.checklistEn).map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 rounded-[2px] border p-3 text-xs leading-relaxed"
                    style={{
                      backgroundColor: 'var(--bg-paper)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--malachite)' }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
