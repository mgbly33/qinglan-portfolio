import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Copy,
  Download,
  Github,
  Mail,
  MapPin,
  MessageSquare,
  Plus,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { STUDIO_PROFILE, type BilingualText, type ServiceOffering } from '../../config/profile';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../ui/SectionHeader';
import { CinnabarSeal } from '../ui/CinnabarSeal';

const textField = 'min-w-0 w-full rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-3 py-2.5 text-sm text-[var(--ink-primary)] outline-none focus:border-[var(--malachite)]';
const choice = 'inline-flex items-center justify-center gap-1.5 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-paper)] px-3 py-2 text-xs text-[var(--ink-secondary)] hover:border-[var(--malachite)] aria-pressed:border-[var(--malachite)] aria-pressed:bg-[var(--accent-soft)] aria-pressed:text-[var(--malachite)]';

interface BriefChoiceProps {
  label: string;
  options: readonly (BilingualText & { id: string })[];
  selected: string;
  onSelect: (id: string) => void;
  customLabel: string;
  placeholder: string;
  text: string;
  onText: (text: string) => void;
}

function BriefChoice({ label, options, selected, onSelect, customLabel, placeholder, text, onText }: BriefChoiceProps) {
  const { lang } = useApp();
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2.5 text-xs font-medium text-[var(--ink-secondary)]">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button key={opt.id} type="button" className={choice} aria-pressed={selected === opt.id}
            onClick={() => onSelect(selected === opt.id ? '' : opt.id)}>{opt[lang]}</button>
        ))}
        <button type="button" className={choice} aria-pressed={selected === 'custom'}
          onClick={() => onSelect(selected === 'custom' ? '' : 'custom')}>
          <Plus size={13} />{customLabel}
        </button>
      </div>
      {selected === 'custom' && (
        <input className={`${textField} mt-2`} aria-label={customLabel} placeholder={placeholder}
          required pattern=".*\S.*" value={text} onChange={(e) => onText(e.target.value)} />
      )}
    </fieldset>
  );
}

function deriveClientSeal(name: string): string {
  const cleaned = name.trim();
  if (!cleaned) return '约稿';
  // If Chinese characters present, take up to 2 characters (or surname + 印)
  const cnMatch = cleaned.match(/[\u4e00-\u9fa5]/g);
  if (cnMatch && cnMatch.length > 0) {
    return cnMatch.length === 1 ? `${cnMatch[0]}印` : cnMatch.slice(0, 2).join('');
  }
  const letters = cleaned.replace(/[^a-zA-Z]/g, '').toUpperCase();
  return letters.slice(0, 2) || '印';
}

/**
 * 第六幕 · 约稿与落款 2.0（Commission, Live Custom Seal & Downloadable Brief）
 */
export const CommissionSection: React.FC = () => {
  const {
    lang,
    t,
    showToast,
    preselectedService,
    clearPreselectedService,
    estimatorDraft,
    clearEstimatorDraft,
  } = useApp();

  const [selectedServices, setSelectedServices] = useState<ServiceOffering['id'][]>([]);
  const [budgetId, setBudgetId] = useState('');
  const [timelineId, setTimelineId] = useState('');
  const [scopeOpen, setScopeOpen] = useState(false);
  const [customScope, setCustomScope] = useState('');
  const [customBudget, setCustomBudget] = useState('');
  const [customTimeline, setCustomTimeline] = useState('');
  const [details, setDetails] = useState<{ id: number; label: string; value: string }[]>([]);
  const nextDetailId = useRef(0);
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [brief, setBrief] = useState('');

  const [fieldErrors, setFieldErrors] = useState<{ name?: boolean; contact?: boolean }>({});
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedMode, setSubmittedMode] = useState<'none' | 'webhook' | 'brief'>('none');

  // Preselect from ServicesSection
  useEffect(() => {
    if (!preselectedService) return;
    setSelectedServices((prev) =>
      prev.includes(preselectedService) ? prev : [preselectedService, ...prev]
    );
    setSubmittedMode('none');
    clearPreselectedService();
  }, [preselectedService, clearPreselectedService]);

  // Pre-populate full scope from Interactive Quote Estimator
  useEffect(() => {
    if (!estimatorDraft) return;
    setSelectedServices(estimatorDraft.services);
    setBudgetId(estimatorDraft.budgetId);
    setTimelineId(estimatorDraft.timelineId);
    setBrief(estimatorDraft.summaryText);
    setSubmittedMode('none');
    clearEstimatorDraft();
  }, [estimatorDraft, clearEstimatorDraft]);

  const toggleService = (id: ServiceOffering['id']) => {
    setSelectedServices((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const copyToClipboard = async (value: string, toastMessage: string, seal = '复') => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(toastMessage, seal);
    } catch {
      showToast(value, seal);
    }
  };

  const extraScope = scopeOpen ? customScope.trim() : '';
  const filledDetails = details.map(({ label, value }) => ({ label: label.trim(), value: value.trim() }))
    .filter(({ label, value }) => label && value);

  const buildStructuredBrief = () => {
    const scopeNames = STUDIO_PROFILE.services
      .filter((s) => selectedServices.includes(s.id))
      .map((s) => s.title[lang]);
    if (extraScope) scopeNames.push(extraScope);
    const scope = scopeNames.join(' / ') || t.commission.openQuestion;

    const budgetObj = STUDIO_PROFILE.budgetOptions.find((b) => b.id === budgetId);
    const timelineObj = STUDIO_PROFILE.timelineOptions.find((tl) => tl.id === timelineId);
    const budget = budgetId === 'custom' ? customBudget.trim() : budgetObj?.[lang] || t.commission.openQuestion;
    const timeline = timelineId === 'custom' ? customTimeline.trim() : timelineObj?.[lang] || t.commission.openQuestion;

    const lines =
      lang === 'zh'
        ? [
            t.commission.briefHeader,
            `意向方向：${scope}`,
            `预计预算：${budget}`,
            `期望节奏：${timeline}`,
            `称呼：${clientName.trim()}`,
            `联系方式：${clientContact.trim()}`,
            `项目简述：${brief.trim() || '（待微信/邮件进一步沟通详情）'}`,
          ]
        : [
            t.commission.briefHeader,
            `Scope: ${scope}`,
            `Budget: ${budget}`,
            `Timeline: ${timeline}`,
            `Name: ${clientName.trim()}`,
            `Contact: ${clientContact.trim()}`,
            `Overview: ${brief.trim() || '(To be discussed directly)'}`,
          ];

    return [...lines, ...filledDetails.map(({ label, value }) =>
      `${label}${lang === 'zh' ? '：' : ': '}${value}`)].join('\n');
  };

  const generatedBrief = submittedMode !== 'none' ? buildStructuredBrief() : '';
  const liveClientSeal = deriveClientSeal(clientName);

  const downloadBriefMarkdown = () => {
    const blob = new Blob([generatedBrief], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `qinglan-project-brief-${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(lang === 'zh' ? '需求单已下载为 Markdown 文件' : 'Project brief downloaded as .md', '档');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const missingName = !clientName.trim();
    const missingContact = !clientContact.trim();
    if (missingName || missingContact) {
      setFieldErrors({ name: missingName, contact: missingContact });
      setErrorMsg(t.commission.validationMissing);
      return;
    }
    setFieldErrors({});
    setErrorMsg('');

    const formatted = buildStructuredBrief();
    const webhook = STUDIO_PROFILE.contact.formWebhookUrl.trim();
    if (webhook.length > 0) {
      setSubmitting(true);
      try {
        const res = await fetch(webhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            services: selectedServices,
            budget: budgetId,
            timeline: timelineId,
            customScope: extraScope,
            customBudget: budgetId === 'custom' ? customBudget.trim() : '',
            customTimeline: timelineId === 'custom' ? customTimeline.trim() : '',
            details: filledDetails,
            name: clientName.trim(),
            contact: clientContact.trim(),
            brief: brief.trim(),
            formattedBrief: formatted,
          }),
        });
        if (res.ok) {
          setSubmittedMode('webhook');
          showToast(t.commission.webhookSuccessTitle, '呈');
        } else {
          setSubmittedMode('brief');
        }
      } catch {
        setSubmittedMode('brief');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setSubmittedMode('brief');
    showToast(t.commission.briefReadyTitle, '笺');
  };

  const mailtoHref = `mailto:${STUDIO_PROFILE.contact.email}?subject=${encodeURIComponent(
    lang === 'zh' ? '青岚造物 · 项目约稿垂询' : 'QINGLAN Studio · Project Inquiry'
  )}&body=${encodeURIComponent(generatedBrief)}`;

  return (
    <section id="commission" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          numeral={t.commission.sectionNumeral}
          eyebrow={t.commission.eyebrow}
          title={t.commission.title}
          subtitle={t.commission.subtitle}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Direct Colophon & Copy Channels */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="mount-frame p-6 sm:p-7">
              <div
                className="mb-6 flex items-center justify-between border-b pb-5"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2.5 w-2.5">
                      {STUDIO_PROFILE.availability.open && (
                        <span
                          className="jade-pulse absolute inline-flex h-full w-full rounded-full"
                          style={{ backgroundColor: 'var(--malachite)' }}
                        />
                      )}
                      <span
                        className="relative inline-flex h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: 'var(--malachite)' }}
                      />
                    </span>
                    <span
                      className="font-serif-cn text-sm font-semibold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {STUDIO_PROFILE.availability.badge[lang]}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    {STUDIO_PROFILE.availability.responseTime[lang]}
                  </p>
                </div>

                <CinnabarSeal text={STUDIO_PROFILE.studio.sealText} size="sm" variant="solid" />
              </div>

              <div className="space-y-3">
                <div
                  className="font-mono-tech text-[10px] tracking-[0.22em] uppercase"
                  style={{ color: 'var(--ochre-gold)' }}
                >
                  {t.commission.directContactTitle}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(STUDIO_PROFILE.contact.email, t.toasts.copiedEmail, '邮')
                  }
                  className="group flex w-full cursor-pointer items-center justify-between rounded-[3px] border p-4 text-left transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--bg-paper)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px]"
                      style={{ backgroundColor: 'var(--azurite-soft)', color: 'var(--azurite)' }}
                    >
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {t.commission.emailLabel}
                      </div>
                      <div
                        className="truncate font-mono-tech text-xs font-medium sm:text-sm"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {STUDIO_PROFILE.contact.email}
                      </div>
                    </div>
                  </div>
                  <span
                    className="ml-2 inline-flex shrink-0 items-center gap-1 rounded-[2px] border p-2 text-[10px] transition-colors group-hover:border-current sm:px-2.5 sm:py-1"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--azurite)' }}
                  >
                    <Copy className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
                    <span className="hidden sm:inline">{t.commission.clickToCopy}</span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(STUDIO_PROFILE.contact.wechat, t.toasts.copiedWechat, '微')
                  }
                  className="group flex w-full cursor-pointer items-center justify-between rounded-[3px] border p-4 text-left transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--bg-paper)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px]"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--malachite)' }}
                    >
                      <MessageSquare className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {t.commission.wechatLabel}
                      </div>
                      <div
                        className="truncate font-mono-tech text-xs font-medium sm:text-sm"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {STUDIO_PROFILE.contact.wechat}
                      </div>
                    </div>
                  </div>
                  <span
                    className="ml-2 inline-flex shrink-0 items-center gap-1 rounded-[2px] border p-2 text-[10px] transition-colors group-hover:border-current sm:px-2.5 sm:py-1"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--malachite)' }}
                  >
                    <Copy className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
                    <span className="hidden sm:inline">{t.commission.clickToCopy}</span>
                  </span>
                </button>

                <a
                  href={STUDIO_PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-[3px] border p-4 transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--bg-paper)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px]"
                      style={{
                        backgroundColor: 'var(--bg-scroll-elevated)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      <Github className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {t.commission.githubLabel}
                      </div>
                      <div
                        className="truncate font-mono-tech text-xs sm:text-sm"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {STUDIO_PROFILE.contact.githubHandle}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
                    ↗
                  </span>
                </a>
              </div>

              <div
                className="mt-6 flex items-center gap-2 border-t pt-4 text-xs"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--ochre-gold)' }} />
                <span>
                  {STUDIO_PROFILE.studio.location[lang]} · {STUDIO_PROFILE.studio.timezone}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Inquiry Form with Live Custom Seal Preview */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mount-frame p-6 sm:p-8">
              {submittedMode === 'none' ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3
                        className="font-serif-cn text-lg font-semibold sm:text-xl"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {t.commission.formTitle}
                      </h3>
                      <p className="mt-0.5 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {lang === 'zh'
                          ? '填写称呼后，右侧将自动为您刻制专属约稿落款印章'
                          : 'Enter your name to engrave a live bespoke cinnabar seal on your brief'}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-center gap-1">
                      <CinnabarSeal
                        text={liveClientSeal}
                        size="sm"
                        variant={clientName.trim() ? 'solid' : 'outline'}
                        title={lang === 'zh' ? '您的专属约稿印章' : 'Your custom brief seal'}
                      />
                      <span
                        className="font-mono-tech text-[9px] tracking-wider"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {lang === 'zh' ? '专属落款印' : 'LIVE SEAL'}
                      </span>
                    </div>
                  </div>

                  {/* Scope Multi-Select Chips */}
                  <div>
                    <label
                      className="mb-2.5 block text-xs font-medium"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {t.commission.serviceLabel}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {STUDIO_PROFILE.services.map((service) => {
                        const active = selectedServices.includes(service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleService(service.id)}
                            className="cursor-pointer rounded-[3px] border px-3.5 py-2 text-xs font-medium transition-all duration-300"
                            style={{
                              backgroundColor: active ? 'var(--azurite)' : 'var(--bg-paper)',
                              borderColor: active ? 'var(--azurite)' : 'var(--border-subtle)',
                              color: active ? '#FAF6EE' : 'var(--ink-primary)',
                            }}
                          >
                            {service.numeral} · {service.title[lang]}
                          </button>
                        );
                      })}
                      <button type="button" className={choice} aria-pressed={scopeOpen}
                        onClick={() => setScopeOpen(!scopeOpen)}><Plus size={13} />{t.commission.customScope}</button>
                    </div>
                    {scopeOpen && (
                      <input className={`${textField} mt-2`} aria-label={t.commission.customScope}
                        required pattern=".*\S.*" placeholder={t.commission.scopeExample}
                        value={customScope} onChange={(e) => setCustomScope(e.target.value)} />
                    )}
                  </div>

                  {/* Budget & Timeline */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <BriefChoice label={t.commission.budgetLabel} options={STUDIO_PROFILE.budgetOptions}
                      selected={budgetId} onSelect={setBudgetId} customLabel={t.commission.customBudget}
                      placeholder={t.commission.budgetExample} text={customBudget} onText={setCustomBudget} />
                    <BriefChoice label={t.commission.timelineLabel} options={STUDIO_PROFILE.timelineOptions}
                      selected={timelineId} onSelect={setTimelineId} customLabel={t.commission.customTimeline}
                      placeholder={t.commission.timelineExample} text={customTimeline} onText={setCustomTimeline} />
                  </div>

                  {/* Name & Contact */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="commission-name"
                        className="mb-1.5 block text-xs font-medium"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {t.commission.nameLabel} *
                      </label>
                      <input
                        id="commission-name"
                        type="text"
                        value={clientName}
                        onChange={(e) => {
                          setClientName(e.target.value);
                          if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: false }));
                        }}
                        aria-invalid={Boolean(fieldErrors.name)}
                        placeholder={t.commission.namePlaceholder}
                        className="w-full rounded-[3px] border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--malachite)]"
                        style={{
                          backgroundColor: 'var(--bg-paper)',
                          borderColor: fieldErrors.name ? 'var(--cinnabar)' : 'var(--border-subtle)',
                          color: 'var(--ink-primary)',
                        }}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="commission-contact"
                        className="mb-1.5 block text-xs font-medium"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {t.commission.contactLabel} *
                      </label>
                      <input
                        id="commission-contact"
                        type="text"
                        value={clientContact}
                        onChange={(e) => {
                          setClientContact(e.target.value);
                          if (fieldErrors.contact) setFieldErrors((p) => ({ ...p, contact: false }));
                        }}
                        aria-invalid={Boolean(fieldErrors.contact)}
                        placeholder={t.commission.contactPlaceholder}
                        className="w-full rounded-[3px] border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--malachite)]"
                        style={{
                          backgroundColor: 'var(--bg-paper)',
                          borderColor: fieldErrors.contact ? 'var(--cinnabar)' : 'var(--border-subtle)',
                          color: 'var(--ink-primary)',
                        }}
                      />
                    </div>
                  </div>

                  {/* Project Brief */}
                  <div>
                    <label
                      htmlFor="commission-brief"
                      className="mb-1.5 block text-xs font-medium"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {t.commission.briefLabel}
                    </label>
                    <textarea
                      id="commission-brief"
                      rows={4}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder={t.commission.briefPlaceholder}
                      className="w-full resize-none rounded-[3px] border px-3.5 py-2.5 text-sm leading-relaxed outline-none transition-colors focus:border-[var(--malachite)]"
                      style={{
                        backgroundColor: 'var(--bg-paper)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-primary)',
                      }}
                    />
                  </div>

                  <div className="space-y-3">
                    {details.map((detail, i) => (
                      <div key={detail.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto]">
                        {(['label', 'value'] as const).map((key) => (
                          <input key={key} className={`${textField} ${key === 'value' ? 'col-start-1 row-start-2 sm:col-start-2 sm:row-start-1' : ''}`}
                            aria-label={`${key === 'label' ? t.commission.detailName : t.commission.detailValue} ${i + 1}`}
                            placeholder={key === 'label' ? t.commission.detailNameExample : t.commission.detailValueExample}
                            required={Boolean(detail.label || detail.value)} pattern=".*\S.*" value={detail[key]}
                            onChange={(e) => setDetails(details.map((d) => d.id === detail.id ? { ...d, [key]: e.target.value } : d))} />
                        ))}
                        <button type="button" className="col-start-2 row-start-1 grid h-10 w-9 place-items-center text-[var(--ink-muted)] hover:text-[var(--cinnabar)] sm:col-start-3"
                          aria-label={`${t.commission.removeDetail} ${i + 1}`} title={t.commission.removeDetail}
                          onClick={() => setDetails(details.filter((d) => d.id !== detail.id))}><X size={16} /></button>
                      </div>
                    ))}
                    <button type="button" className={choice}
                      onClick={() => setDetails([...details, { id: nextDetailId.current++, label: '', value: '' }])}>
                      <Plus size={14} />{t.commission.addDetail}
                    </button>
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-medium" style={{ color: 'var(--cinnabar)' }}>
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex items-center gap-3">
                      <span className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {STUDIO_PROFILE.availability.responseTime[lang]}
                      </span>
                      {(clientName || clientContact || brief || selectedServices.length > 0 || budgetId || timelineId || scopeOpen || details.length > 0 || customScope || customBudget || customTimeline) && (
                        <button
                          type="button"
                          onClick={() => {
                            setClientName('');
                            setClientContact('');
                            setBrief('');
                            setSelectedServices([]);
                            setBudgetId('');
                            setTimelineId('');
                            setScopeOpen(false);
                            setCustomScope('');
                            setCustomBudget('');
                            setCustomTimeline('');
                            setDetails([]);
                            setFieldErrors({});
                            setErrorMsg('');
                          }}
                          className="cursor-pointer text-[11px] underline-offset-2 hover:underline"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          {lang === 'zh' ? '清空重填' : 'Clear'}
                        </button>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-[3px] px-6 py-3 text-sm font-medium tracking-wider transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60"
                      style={{
                        backgroundColor: 'var(--cinnabar)',
                        color: 'var(--cinnabar-ink)',
                        boxShadow: '0 14px 28px -14px rgba(181, 53, 36, 0.65)',
                      }}
                    >
                      <Send className="h-4 w-4" />
                      <span>
                        {submitting
                          ? t.commission.submitting
                          : STUDIO_PROFILE.contact.formWebhookUrl
                          ? t.commission.submitWebhook
                          : t.commission.submitBrief}
                      </span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Receipt with Bespoke Engraved Seal + Copy + Download .md */
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0"
                        style={{ color: 'var(--malachite)' }}
                      />
                      <div>
                        <h3
                          className="font-serif-cn text-xl font-semibold"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          {submittedMode === 'webhook'
                            ? t.commission.webhookSuccessTitle
                            : t.commission.briefReadyTitle}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                          {submittedMode === 'webhook'
                            ? t.commission.webhookSuccessDesc
                            : t.commission.briefReadyDesc}
                        </p>
                      </div>
                    </div>
                    <CinnabarSeal text={liveClientSeal} size="md" variant="solid" />
                  </div>

                  <pre
                    className="overflow-x-auto whitespace-pre-wrap rounded-[3px] border p-4 font-mono-tech text-xs leading-[1.9]"
                    style={{
                      backgroundColor: 'var(--bg-paper)',
                      borderColor: 'var(--border-gold)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {generatedBrief}
                  </pre>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => copyToClipboard(generatedBrief, t.toasts.copiedBrief, '笺')}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-[3px] px-4 py-2.5 text-xs font-medium tracking-wider transition-transform hover:-translate-y-0.5 sm:text-sm"
                      style={{ backgroundColor: 'var(--azurite)', color: '#FAF6EE' }}
                    >
                      <Copy className="h-4 w-4" />
                      <span>{t.commission.copyBriefBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={downloadBriefMarkdown}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-[3px] border px-4 py-2.5 text-xs font-medium transition-opacity hover:opacity-80 sm:text-sm"
                      style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-primary)' }}
                    >
                      <Download className="h-4 w-4" />
                      <span>{lang === 'zh' ? '下载 .md 需求单' : 'Download .md'}</span>
                    </button>

                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-[3px] border px-4 py-2.5 text-xs font-medium transition-opacity hover:opacity-80 sm:text-sm"
                      style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}
                    >
                      <Mail className="h-4 w-4" />
                      <span>{t.commission.openMailBtn}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedMode('none')}
                      className="ml-auto inline-flex cursor-pointer items-center gap-1.5 text-xs transition-opacity hover:opacity-75"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{t.commission.resetBtn}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
