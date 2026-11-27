import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Copy,
  Database,
  FileText,
  Github,
  KeyRound,
  Layers,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import type { ArchNodeDetail, ProjectItem } from '../../data/projects';
import { useApp } from '../../context/AppContext';
import { CinnabarSeal } from '../ui/CinnabarSeal';
import { ProjectPreviewStage } from './ProjectPreviewStage';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

type MonographTab = 'overview' | 'architecture' | 'code' | 'demo';
const TAB_ORDER: MonographTab[] = ['overview', 'architecture', 'code', 'demo'];

const CODE_KEYWORDS = new Set([
  'export',
  'async',
  'function',
  'const',
  'let',
  'return',
  'if',
  'await',
  'throw',
  'new',
  'def',
  'for',
  'in',
  'yield',
  'zip',
  'true',
  'false',
]);

/** Lightweight zero-dependency mineral-palette code highlighter */
function renderHighlightedLine(line: string): React.ReactNode {
  const commentIdx = line.indexOf('//') >= 0 ? line.indexOf('//') : line.indexOf('#');
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const tokens = codePart.split(/(\s+|[()[\]{}.,:;?]+|'[^']*'|"[^"]*")/g);

  return (
    <>
      {tokens.map((tok, idx) => {
        if (!tok) return null;
        if (
          (tok.startsWith("'") && tok.endsWith("'")) ||
          (tok.startsWith('"') && tok.endsWith('"'))
        ) {
          return (
            <span key={idx} className="text-[#D5B16E]">
              {tok}
            </span>
          );
        }
        if (CODE_KEYWORDS.has(tok)) {
          return (
            <span key={idx} className="font-medium text-[#4BB5A4]">
              {tok}
            </span>
          );
        }
        if (/^\d+$/.test(tok)) {
          return (
            <span key={idx} className="text-[#E07A5F]">
              {tok}
            </span>
          );
        }
        return <React.Fragment key={idx}>{tok}</React.Fragment>;
      })}
      {commentPart && <span className="italic text-[#6F828E]">{commentPart}</span>}
    </>
  );
}

function renderInlineBackticks(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="mx-0.5 rounded-[2px] border px-1.5 py-0.5 font-mono-tech text-[0.88em]"
          style={{
            backgroundColor: 'var(--bg-paper)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--azurite)',
          }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

/**
 * 深度架构复盘工作台 3.0（Interactive Technical Monograph）
 * - 4 页签支持键盘 ←/→ 切换
 * - 架构节点点击检查器 + 矿物配色语法高亮代码器 + 体验指引清单
 */
export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  const { lang, t, showToast } = useApp();
  const [activeTab, setActiveTab] = useState<MonographTab>('overview');
  const [selectedNode, setSelectedNode] = useState<ArchNodeDetail | null>(null);

  useEffect(() => {
    if (!project) return;
    setActiveTab('overview');
    setSelectedNode(project.caseStudy.architectureDiagram[0]?.nodes[0] ?? null);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setActiveTab((curr) => TAB_ORDER[(TAB_ORDER.indexOf(curr) + 1) % TAB_ORDER.length]);
      } else if (e.key === 'ArrowLeft') {
        setActiveTab((curr) => TAB_ORDER[(TAB_ORDER.indexOf(curr) - 1 + TAB_ORDER.length) % TAB_ORDER.length]);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t.toasts.copiedGeneric, '复');
    } catch {
      showToast(text, '复');
    }
  };

  const tabs: Array<{ id: MonographTab; icon: React.ReactNode; zh: string; en: string }> = [
    { id: 'overview', icon: <FileText className="h-3.5 w-3.5" />, zh: '商业与洞察', en: 'Overview' },
    { id: 'architecture', icon: <Layers className="h-3.5 w-3.5" />, zh: '交互架构图', en: 'Architecture' },
    { id: 'code', icon: <Code2 className="h-3.5 w-3.5" />, zh: '核心代码摘录', en: 'Code Excerpt' },
    { id: 'demo', icon: <KeyRound className="h-3.5 w-3.5" />, zh: '体验账号与访问', en: 'Demo & Access' },
  ];

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} Technical Monograph`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto p-3 sm:p-6 md:p-10"
          style={{ backgroundColor: 'rgba(9, 16, 21, 0.78)' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="mount-frame relative my-auto flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden will-change-transform"
            style={{
              backgroundColor: 'var(--bg-scroll)',
              borderColor: 'var(--border-strong)',
            }}
          >
            {/* Top Sticky Header */}
            <div
              className="flex items-center justify-between border-b px-5 py-4 sm:px-8"
              style={{
                backgroundColor: 'var(--bg-scroll-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-center gap-3.5">
                <CinnabarSeal text={project.numeral} size="sm" variant="solid" />
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3
                      className="font-serif-en text-2xl font-semibold tracking-wide"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {project.name}
                    </h3>
                    <span
                      className="font-mono-tech text-[11px]"
                      style={{ color: 'var(--ochre-gold)' }}
                    >
                      {project.indexLabel} · {project.year}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {project.category[lang]}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border px-3 py-1.5 text-xs transition-opacity hover:opacity-75"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-secondary)',
                  backgroundColor: 'var(--bg-scroll)',
                }}
              >
                <span className="hidden sm:inline">{t.exhibition.modal.close}</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Interactive Monograph Tab Bar */}
            <div
              className="flex items-center justify-between gap-2 overflow-x-auto border-b px-5 py-2 sm:px-8"
              style={{
                backgroundColor: 'var(--bg-paper)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-center gap-1">
                {tabs.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[3px] border px-3 py-1.5 text-xs font-medium transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--bg-scroll-elevated)' : 'transparent',
                        borderColor: active ? 'var(--azurite)' : 'transparent',
                        color: active ? 'var(--azurite)' : 'var(--ink-secondary)',
                      }}
                    >
                      {tab.icon}
                      <span>{tab[lang]}</span>
                    </button>
                  );
                })}
              </div>
              <span
                className="hidden shrink-0 font-mono-tech text-[10px] md:inline"
                style={{ color: 'var(--ink-muted)' }}
              >
                ← → {lang === 'zh' ? '切页' : 'Tabs'} · ESC
              </span>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
              {activeTab === 'overview' && (
                <div className="space-y-7">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                    <div className="md:col-span-7">
                      <ProjectPreviewStage project={project} />
                    </div>
                    <div className="flex flex-col justify-between gap-4 md:col-span-5">
                      <div className="grid grid-cols-1 gap-2">
                        {project.metrics.map((m) => (
                          <div
                            key={m.value}
                            className="flex items-baseline justify-between rounded-[3px] border px-4 py-2.5"
                            style={{
                              backgroundColor: 'var(--bg-paper)',
                              borderColor: 'var(--border-subtle)',
                            }}
                          >
                            <span
                              className="font-mono-tech text-base font-semibold"
                              style={{ color: 'var(--malachite)' }}
                            >
                              {m.value}
                            </span>
                            <span className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                              {m.label[lang]}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-[2px] border px-2 py-0.5 font-mono-tech text-[11px]"
                            style={{
                              borderColor: 'var(--border-subtle)',
                              backgroundColor: 'var(--bg-paper)',
                              color: 'var(--ink-secondary)',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <section className="space-y-2">
                    <h4
                      className="flex items-center gap-2 font-serif-cn text-base font-semibold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--cinnabar)' }} />
                      {t.exhibition.modal.businessTitle}
                    </h4>
                    <p className="text-sm leading-[1.9]" style={{ color: 'var(--ink-secondary)' }}>
                      {project.caseStudy.businessContext[lang]}
                    </p>
                  </section>

                  <section className="space-y-2.5">
                    <h4
                      className="flex items-center gap-2 font-serif-cn text-base font-semibold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      <Sparkles className="h-4 w-4" style={{ color: 'var(--malachite)' }} />
                      {t.exhibition.modal.highlightsTitle}
                    </h4>
                    <ul className="space-y-2">
                      {project.caseStudy.architectureHighlights[lang].map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm leading-[1.85]"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: 'var(--malachite)' }}
                          />
                          <span>{renderInlineBackticks(point)}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div
                      className="rounded-[3px] border p-4"
                      style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-subtle)' }}
                    >
                      <h4
                        className="mb-1.5 flex items-center gap-2 font-serif-cn text-sm font-semibold"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        <Database className="h-4 w-4" style={{ color: 'var(--azurite)' }} />
                        {t.exhibition.modal.securityTitle}
                      </h4>
                      <p className="text-xs leading-[1.85] sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                        {project.caseStudy.databaseAndSecurity[lang]}
                      </p>
                    </div>
                    <div
                      className="rounded-[3px] border p-4"
                      style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-subtle)' }}
                    >
                      <h4
                        className="mb-1.5 flex items-center gap-2 font-serif-cn text-sm font-semibold"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        <Shield className="h-4 w-4" style={{ color: 'var(--ochre-gold)' }} />
                        {t.exhibition.modal.breakthroughTitle}
                      </h4>
                      <p className="text-xs leading-[1.85] sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                        {project.caseStudy.breakthrough[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'architecture' && (
                <div className="space-y-5">
                  <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    {lang === 'zh'
                      ? '点击下方分层架构中的任意模块节点，即可实时检视其通信协议、性能 SLA 与核心职责：'
                      : 'Click any module node below to inspect its protocol, latency SLA & engineering responsibility:'}
                  </p>

                  <div className="space-y-2">
                    {project.caseStudy.architectureDiagram.map((tier, idx) => (
                      <React.Fragment key={tier.layer.en}>
                        <div
                          className="rounded-[3px] border p-4"
                          style={{
                            backgroundColor: 'var(--bg-paper)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className="font-serif-cn text-xs font-semibold tracking-wider"
                              style={{ color: 'var(--azurite)' }}
                            >
                              0{idx + 1} · {tier.layer[lang]}
                            </span>
                            <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                              {tier.note[lang]}
                            </span>
                          </div>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {tier.nodes.map((node) => {
                              const isSelected = selectedNode?.name === node.name;
                              return (
                                <button
                                  key={node.name}
                                  type="button"
                                  onClick={() => setSelectedNode(node)}
                                  className="cursor-pointer rounded-[3px] border px-3 py-1.5 font-mono-tech text-xs font-medium transition-colors"
                                  style={{
                                    backgroundColor: isSelected
                                      ? 'var(--azurite)'
                                      : 'var(--bg-scroll-elevated)',
                                    borderColor: isSelected
                                      ? 'var(--azurite)'
                                      : 'var(--border-strong)',
                                    color: isSelected ? '#FAF6EE' : 'var(--ink-primary)',
                                  }}
                                >
                                  {node.name}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        {idx < project.caseStudy.architectureDiagram.length - 1 && (
                          <div className="flex justify-center">
                            <ArrowDown className="h-4 w-4 opacity-55" style={{ color: 'var(--ochre-gold)' }} />
                          </div>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Active Node Inspector Card */}
                  {selectedNode && (
                    <div
                      className="rounded-[3px] border p-5"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'var(--border-strong)',
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="font-mono-tech text-sm font-semibold"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          {selectedNode.name}
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="rounded-[2px] border px-2 py-0.5 font-mono-tech text-[10px]"
                            style={{
                              borderColor: 'var(--border-subtle)',
                              backgroundColor: 'var(--bg-scroll)',
                              color: 'var(--azurite)',
                            }}
                          >
                            {selectedNode.protocol}
                          </span>
                          <span
                            className="rounded-[2px] border px-2 py-0.5 font-mono-tech text-[10px]"
                            style={{
                              borderColor: 'var(--border-gold)',
                              backgroundColor: 'var(--bg-scroll)',
                              color: 'var(--ochre-gold)',
                            }}
                          >
                            SLA: {selectedNode.sla}
                          </span>
                        </div>
                      </div>
                      <p
                        className="mt-3 text-sm leading-relaxed"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {renderInlineBackticks(selectedNode.responsibility[lang])}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'code' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div
                        className="font-mono-tech text-xs font-semibold"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {project.caseStudy.codeExcerpt.filename}
                      </div>
                      <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                        {project.caseStudy.codeExcerpt.caption[lang]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(project.caseStudy.codeExcerpt.code)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border px-3 py-1.5 text-xs"
                      style={{
                        borderColor: 'var(--border-strong)',
                        color: 'var(--azurite)',
                        backgroundColor: 'var(--bg-paper)',
                      }}
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{t.exhibition.modal.copy}</span>
                    </button>
                  </div>

                  {/* Syntax-Highlighted Code Block with Line Numbers */}
                  <div className="overflow-hidden rounded-[3px] border border-white/10 bg-[#0B1217]">
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 font-mono-tech text-[10px] text-[#8E9BA3]">
                      <span>{project.caseStudy.codeExcerpt.language}</span>
                      <span className="text-[#4BB5A4]">PRODUCTION PATTERN</span>
                    </div>
                    <div className="overflow-x-auto p-4 font-mono-tech text-xs leading-[1.8] text-[#DCE6E8]">
                      {project.caseStudy.codeExcerpt.code.split('\n').map((line, i) => (
                        <div key={i} className="flex">
                          <span className="mr-4 inline-block w-5 shrink-0 select-none text-right text-[#4E616C]">
                            {i + 1}
                          </span>
                          <span className="whitespace-pre">{renderHighlightedLine(line)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'demo' && (
                <div className="space-y-5">
                  <div
                    className="rounded-[3px] border p-5"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      borderColor: 'var(--border-strong)',
                    }}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <KeyRound className="h-4 w-4" style={{ color: 'var(--malachite)' }} />
                      <h4
                        className="font-serif-cn text-base font-semibold"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {t.exhibition.modal.demoTitle}
                      </h4>
                    </div>
                    <p className="mb-4 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                      {project.demoCredentials.role[lang]} — {project.demoCredentials.hint[lang]}
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div
                        className="flex items-center justify-between rounded-[3px] border px-3.5 py-2.5"
                        style={{ backgroundColor: 'var(--bg-scroll)', borderColor: 'var(--border-subtle)' }}
                      >
                        <div className="min-w-0">
                          <div className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                            {t.exhibition.modal.accountLabel}
                          </div>
                          <div className="truncate font-mono-tech text-xs" style={{ color: 'var(--ink-primary)' }}>
                            {project.demoCredentials.account}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(project.demoCredentials.account)}
                          className="ml-2 inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs"
                          style={{ color: 'var(--azurite)' }}
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t.exhibition.modal.copy}</span>
                        </button>
                      </div>

                      <div
                        className="flex items-center justify-between rounded-[3px] border px-3.5 py-2.5"
                        style={{ backgroundColor: 'var(--bg-scroll)', borderColor: 'var(--border-subtle)' }}
                      >
                        <div className="min-w-0">
                          <div className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                            {t.exhibition.modal.passwordLabel}
                          </div>
                          <div className="truncate font-mono-tech text-xs" style={{ color: 'var(--ink-primary)' }}>
                            {project.demoCredentials.password}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(project.demoCredentials.password)}
                          className="ml-2 inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs"
                          style={{ color: 'var(--azurite)' }}
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t.exhibition.modal.copy}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Quick Delivery Standards Checklist */}
                  <div
                    className="grid grid-cols-1 gap-2.5 rounded-[3px] border p-4 sm:grid-cols-3"
                    style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-subtle)' }}
                  >
                    {(lang === 'zh'
                      ? [
                          '前后端完全分离，附完整源码与部署文档',
                          '生产级鉴权、表单校验与边界容错设计',
                          '支持按客户品牌视觉与业务逻辑定制二开',
                        ]
                      : [
                          'Full-stack decoupled source & deploy guide',
                          'Production auth, validation & graceful fallbacks',
                          'Ready to customize for your brand & business',
                        ]
                    ).map((line, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--malachite)' }} />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Footer */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4 sm:px-8"
              style={{
                backgroundColor: 'var(--bg-scroll-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-[3px] border px-4 py-2 text-xs font-medium transition-opacity hover:opacity-80 sm:text-sm"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <Github className="h-4 w-4" />
                <span>{t.exhibition.modal.viewSource}</span>
              </a>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-[3px] px-5 py-2.5 text-xs font-medium tracking-wider transition-transform hover:-translate-y-0.5 sm:text-sm"
                style={{
                  backgroundColor: 'var(--cinnabar)',
                  color: 'var(--cinnabar-ink)',
                }}
              >
                <span>{t.exhibition.modal.launchLive}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
