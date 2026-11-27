import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Lock,
  Play,
  Radio,
  RotateCw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Volume2,
} from 'lucide-react';
import type { ProjectItem } from '../../data/projects';
import { useApp } from '../../context/AppContext';

interface ProjectPreviewStageProps {
  project: ProjectItem;
  /** Compact layout for 3-column Archive Grid mode to prevent narrow-card clipping */
  compact?: boolean;
}

/**
 * 「外艺内商」可玩级微缩商业应用预览窗 3.0
 * - 完整支持全宽精赏模式 & 三列紧凑全览模式（零裁切、零按钮折行）
 */
export const ProjectPreviewStage: React.FC<ProjectPreviewStageProps> = ({
  project,
  compact = false,
}) => {
  if (project.previewImage && project.previewImage.trim().length > 0) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[3px] border border-black/10">
        <img
          src={project.previewImage}
          alt={project.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (project.previewKind === 'aura') return <AuraInteractiveAtelier compact={compact} />;
  if (project.previewKind === 'pulseops') return <PulseOpsInteractiveWorkspace compact={compact} />;
  return <SynthFlowInteractiveDAG compact={compact} />;
};

/* ============================================================================
   1. AURA — 可拖拽倾角 + 4 材质 + 精准铭文圈刻字 + 声学试音沙箱
   ============================================================================ */
const AURA_FINISHES = [
  {
    id: 'titanium',
    nameZh: '原色钛灰',
    nameEn: 'Raw Titanium',
    swatch: '#9FA6AB',
    ringFrom: '#E3E8EB',
    ringTo: '#51585E',
    glow: 'rgba(180, 198, 210, 0.24)',
    basePrice: 9800,
  },
  {
    id: 'obsidian',
    nameZh: '曜石玄黑',
    nameEn: 'Obsidian Matte',
    swatch: '#272B30',
    ringFrom: '#626870',
    ringTo: '#141619',
    glow: 'rgba(140, 160, 175, 0.18)',
    basePrice: 10400,
  },
  {
    id: 'bronze',
    nameZh: '流金古铜',
    nameEn: 'Satin Bronze',
    swatch: '#C5A26B',
    ringFrom: '#F0D7AB',
    ringTo: '#74542B',
    glow: 'rgba(197, 162, 107, 0.34)',
    basePrice: 11200,
  },
  {
    id: 'azurite',
    nameZh: '青岚限定',
    nameEn: 'Qinglan Edition',
    swatch: '#2F7A70',
    ringFrom: '#75C9BB',
    ringTo: '#163D3B',
    glow: 'rgba(75, 181, 164, 0.32)',
    basePrice: 12600,
  },
] as const;

const AuraInteractiveAtelier: React.FC<{ compact: boolean }> = ({ compact }) => {
  const { lang } = useApp();
  const [finishIdx, setFinishIdx] = useState(2);
  const [engraving, setEngraving] = useState('QINGLAN · 01');
  const modelRef = useRef<HTMLDivElement>(null);
  const angleRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const [pulsingAudio, setPulsingAudio] = useState(false);

  const active = AURA_FINISHES[finishIdx];
  const totalPrice = active.basePrice + (engraving.trim().length > 0 ? 480 : 0);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    pointer.current.x = e.clientX;
    pointer.current.y = e.clientY;
    if (frameRef.current) return;
    const stage = e.currentTarget;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      if (!modelRef.current) return;
      const rect = stage.getBoundingClientRect();
      const nx = (pointer.current.x - rect.left) / rect.width - 0.5;
      const ny = (pointer.current.y - rect.top) / rect.height - 0.5;
      const rx = Math.round(-ny * 18);
      const ry = Math.round(nx * 22);
      modelRef.current.style.transform = `perspective(520px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      const label = rx === 0 && ry === 0 ? '3D' : `${ry >= 0 ? '+' : ''}${ry}°`;
      if (angleRef.current && angleRef.current.textContent !== label) angleRef.current.textContent = label;
    });
  };

  const resetTilt = () => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
    modelRef.current?.style.removeProperty('transform');
    if (angleRef.current) angleRef.current.textContent = '3D';
  };
  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  const playAcousticChime = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPulsingAudio(true);
    window.setTimeout(() => setPulsingAudio(false), 1200);
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      [329.63, 493.88, 659.25].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.0001, now + i * 0.08);
        gain.gain.linearRampToValueAtTime(0.07, now + i * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.9);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.95);
      });
      window.setTimeout(() => ctx.close().catch(() => {}), 1400);
    } catch {
      // silent fallback
    }
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      className={`relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[3px] border text-[#ECE7DF] select-none ${
        compact ? 'p-3' : 'p-4 sm:p-5'
      }`}
      style={{
        background: 'radial-gradient(circle at 50% 42%, #20252A 0%, #0F1215 68%, #080A0C 100%)',
        borderColor: 'rgba(197, 162, 107, 0.25)',
      }}
    >
      {/* Top Studio Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 text-[10px]">
        <div className="flex items-center gap-2">
          <span className="font-serif-en text-xs tracking-[0.26em] text-[#E6D3B3]">AURA</span>
          {!compact && (
            <span className="rounded-[2px] border border-white/15 px-1.5 py-0.5 font-mono-tech text-[9px] text-white/65">
              3D PBR SANDBOX
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={playAcousticChime}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-[2px] border border-[#C5A26B]/40 bg-[#C5A26B]/12 px-2 py-0.5 font-mono-tech text-[9px] text-[#E6D3B3] transition-colors hover:bg-[#C5A26B]/25"
        >
          <Volume2 className="h-3 w-3" />
          <span>{lang === 'zh' ? '声学试音' : 'Audio Test'}</span>
        </button>
      </div>

      {/* Center Interactive 3D-Tilt Acoustic Chamber */}
      <div className="relative my-auto flex min-h-0 items-center justify-center gap-5 sm:gap-8">
        <div
          className="pointer-events-none absolute h-36 w-36 rounded-full"
          style={{
            background: `radial-gradient(circle, ${active.glow} 0%, transparent 70%)`,
          }}
        />

        <div
          className="relative transition-transform duration-150 ease-out"
          ref={modelRef}
        >
          <svg
            viewBox="0 0 180 180"
            className={`transition-transform duration-300 ${
              compact ? 'h-24 w-24' : 'h-28 w-28 sm:h-36 sm:w-36'
            } ${pulsingAudio ? 'scale-105' : ''}`}
          >
            <defs>
              <linearGradient id={`auraRing3-${active.id}-${compact ? 'c' : 'f'}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={active.ringFrom} />
                <stop offset="52%" stopColor={active.swatch} />
                <stop offset="100%" stopColor={active.ringTo} />
              </linearGradient>
              <radialGradient id={`auraCone3-${compact ? 'c' : 'f'}`} cx="40%" cy="35%" r="62%">
                <stop offset="0%" stopColor="#3F454C" />
                <stop offset="68%" stopColor="#14171A" />
                <stop offset="100%" stopColor="#080A0C" />
              </radialGradient>
            </defs>
            <circle cx="90" cy="90" r="82" fill={`url(#auraRing3-${active.id}-${compact ? 'c' : 'f'})`} />
            <circle cx="90" cy="90" r="70" fill="#121417" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            <circle
              cx="90"
              cy="90"
              r="55"
              fill={`url(#auraCone3-${compact ? 'c' : 'f'})`}
              stroke={pulsingAudio ? '#E6D3B3' : 'rgba(197,162,107,0.32)'}
              strokeWidth={pulsingAudio ? '1.5' : '0.9'}
              strokeDasharray="3 4"
            />
            <circle cx="90" cy="90" r="39" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            <circle cx="90" cy="90" r="21" fill={`url(#auraRing3-${active.id}-${compact ? 'c' : 'f'})`} />
            <circle cx="90" cy="90" r="9" fill="#0F1114" />
            {/* Precision Bezel Laser Engraving centered safely inside lower black chamfer */}
            <text
              x="90"
              y="153.5"
              textAnchor="middle"
              fill="rgba(246, 234, 210, 0.9)"
              fontSize="5.4"
              letterSpacing="1.3"
              fontFamily="JetBrains Mono, monospace"
            >
              {(engraving || 'AURA ATELIER').slice(0, 14).toUpperCase()}
            </text>
          </svg>
        </div>

        {/* Right Telemetry + Live Engraving Field (full Stage mode) */}
        {!compact && (
          <div className="hidden w-44 flex-col gap-2 sm:flex">
            <div className="flex items-center justify-between font-mono-tech text-[9px] text-white/50">
              <span className="flex items-center gap-1">
                <Radio className="h-2.5 w-2.5 text-[#C5A26B]" /> EQ SPECTRUM
              </span>
              <span className="flex items-center gap-0.5 text-[#C5A26B]">
                <RotateCw className="h-2.5 w-2.5" />
                <span ref={angleRef}>3D</span>
              </span>
            </div>
            <div className="flex h-10 items-end gap-1">
              {[40, 68, 86, 64, 92, 74, 82, 56, 88, 62, 48].map((h, i) => (
                <span
                  key={i}
                  className="w-1.5 rounded-t-sm transition-all duration-300"
                  style={{
                    height: `${
                      pulsingAudio
                        ? Math.min(100, ((h + i * 19) % 75) + 25)
                        : Math.max(20, ((h + finishIdx * 11) % 82) + 14)
                    }%`,
                    backgroundColor: pulsingAudio
                      ? '#E6D3B3'
                      : i % 3 === 0
                      ? '#C5A26B'
                      : 'rgba(236, 231, 223, 0.34)',
                  }}
                />
              ))}
            </div>

            <label className="mt-0.5 block">
              <span className="block font-mono-tech text-[8px] tracking-widest text-white/50 uppercase">
                {lang === 'zh' ? '激光铭文实时预览' : 'LIVE ENGRAVING'}
              </span>
              <input
                type="text"
                maxLength={14}
                value={engraving}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => setEngraving(e.target.value)}
                placeholder="AURA"
                className="mt-1 w-full rounded-[2px] border border-white/15 bg-black/45 px-2 py-1 font-mono-tech text-[10px] text-[#E6D3B3] outline-none focus:border-[#C5A26B]"
              />
            </label>
          </div>
        )}
      </div>

      {/* Bottom Finish Selector + Real-Time Quote */}
      <div className="relative z-10 flex shrink-0 items-center justify-between border-t border-white/10 pt-2">
        <div className="flex items-center gap-1.5 sm:gap-2">
          {!compact && (
            <span className="text-[10px] text-white/55">
              {lang === 'zh' ? '阳极材质：' : 'Finish:'}
            </span>
          )}
          {AURA_FINISHES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFinishIdx(idx);
              }}
              title={lang === 'zh' ? item.nameZh : item.nameEn}
              aria-label={item.nameEn}
              className={`h-3.5 w-3.5 cursor-pointer rounded-full border transition-transform sm:h-4 sm:w-4 ${
                idx === finishIdx
                  ? 'scale-110 ring-2 ring-[#C5A26B] ring-offset-1 ring-offset-[#0F1215]'
                  : 'opacity-70 hover:opacity-100'
              }`}
              style={{ backgroundColor: item.swatch, borderColor: 'rgba(255,255,255,0.4)' }}
            />
          ))}
          {!compact && (
            <span className="hidden text-[10px] text-white/70 md:inline">
              {lang === 'zh' ? active.nameZh : active.nameEn}
            </span>
          )}
        </div>

        <span className="font-mono-tech text-[11px] font-medium text-[#E6D3B3] sm:text-xs">
          ¥{totalPrice.toLocaleString()}
        </span>
      </div>
    </div>
  );
};

/* ============================================================================
   2. PulseOps — 可悬停图表数据点 + RBAC 角色切换 + 实时审计日志沙箱
   ============================================================================ */
interface ChartNode {
  x: number;
  y: number;
  label: string;
  val: string;
}

const PULSE_WINDOWS: Record<
  '7D' | '30D' | '90D',
  { mrr: string; delta: string; nrr: string; nodes: ChartNode[] }
> = {
  '7D': {
    mrr: '$36.4K',
    delta: '+6.2%',
    nrr: '116.8%',
    nodes: [
      { x: 6, y: 58, label: 'Mon', val: '$4.8K' },
      { x: 48, y: 52, label: 'Tue', val: '$5.1K' },
      { x: 90, y: 47, label: 'Wed', val: '$5.3K' },
      { x: 132, y: 49, label: 'Thu', val: '$5.2K' },
      { x: 174, y: 34, label: 'Fri', val: '$5.6K' },
      { x: 216, y: 24, label: 'Sat', val: '$5.1K' },
      { x: 254, y: 14, label: 'Sun', val: '$5.3K' },
    ],
  },
  '30D': {
    mrr: '$142.8K',
    delta: '+18.4%',
    nrr: '118.4%',
    nodes: [
      { x: 6, y: 62, label: 'W1', val: '$118K' },
      { x: 48, y: 50, label: 'W2', val: '$124K' },
      { x: 90, y: 44, label: 'W3', val: '$127K' },
      { x: 132, y: 48, label: 'W4', val: '$126K' },
      { x: 174, y: 31, label: 'W5', val: '$134K' },
      { x: 216, y: 22, label: 'W6', val: '$138K' },
      { x: 254, y: 10, label: 'Now', val: '$142.8K' },
    ],
  },
  '90D': {
    mrr: '$416.2K',
    delta: '+34.2%',
    nrr: '121.0%',
    nodes: [
      { x: 6, y: 66, label: 'M1', val: '$310K' },
      { x: 48, y: 56, label: 'M1.5', val: '$328K' },
      { x: 90, y: 46, label: 'M2', val: '$348K' },
      { x: 132, y: 35, label: 'M2.5', val: '$370K' },
      { x: 174, y: 26, label: 'M3', val: '$392K' },
      { x: 216, y: 17, label: 'M3.5', val: '$404K' },
      { x: 254, y: 8, label: 'Q4', val: '$416.2K' },
    ],
  },
};

type PulseWindow = keyof typeof PULSE_WINDOWS;
type RbacRole = 'OWNER' | 'ANALYST' | 'VIEWER';

const PulseOpsInteractiveWorkspace: React.FC<{ compact: boolean }> = ({ compact }) => {
  const { lang } = useApp();
  const [range, setRange] = useState<PulseWindow>('30D');
  const [role, setRole] = useState<RbacRole>('OWNER');
  const [hoveredIdx, setHoveredIdx] = useState<number>(6);
  const [auditNote, setAuditNote] = useState('audit: workspace.metrics.read [200 OK · 41ms]');

  const current = PULSE_WINDOWS[range];
  const pointsStr = current.nodes.map((n) => `${n.x},${n.y}`).join(' ');
  const activeNode = current.nodes[hoveredIdx] ?? current.nodes[current.nodes.length - 1];
  const canExport = role === 'OWNER' || role === 'ANALYST';

  const switchRole = (next: RbacRole, e: React.MouseEvent) => {
    e.stopPropagation();
    setRole(next);
    setAuditNote(
      next === 'VIEWER'
        ? 'rbac: switched to VIEWER (billing & CSV export locked)'
        : `rbac: switched to ${next} (export & analytics granted)`
    );
  };

  const handleExport = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!canExport) {
      setAuditNote('403 FORBIDDEN · capability "ledger:export" denied for VIEWER');
      return;
    }
    setAuditNote(`200 OK · streamed pulseops_${range.toLowerCase()}.csv (14.2 KB)`);
  };

  return (
    <div
      className={`relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[3px] border text-[#E6EDF1] select-none ${
        compact ? 'p-3' : 'p-4 sm:p-5'
      }`}
      style={{
        background: 'linear-gradient(145deg, #101A21 0%, #091116 100%)',
        borderColor: 'rgba(75, 181, 164, 0.25)',
      }}
    >
      {/* Top SaaS Bar */}
      <div className="flex shrink-0 items-center justify-between gap-1.5">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-[#266D61]/30 text-[#4BB5A4]">
            <TrendingUp className="h-3 w-3" />
          </span>
          <span className="truncate font-mono-tech text-[11px] font-medium tracking-wider text-white/95">
            PulseOps
          </span>

          {/* Interactive RBAC Switcher */}
          {!compact && (
            <div className="flex items-center gap-0.5 rounded-[2px] border border-white/10 bg-black/30 p-0.5">
              {(['OWNER', 'ANALYST', 'VIEWER'] as RbacRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={(e) => switchRole(r, e)}
                  className={`cursor-pointer whitespace-nowrap rounded-[2px] px-1.5 py-0.5 font-mono-tech text-[8px] transition-colors ${
                    role === r ? 'bg-[#266D61] text-white' : 'text-white/45 hover:text-white/80'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <div className="flex items-center gap-0.5 rounded-[2px] border border-white/10 bg-black/30 p-0.5">
            {(Object.keys(PULSE_WINDOWS) as PulseWindow[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setRange(key);
                  setAuditNote(`query: rollup_mrr(${key}) · P95 44ms`);
                }}
                className={`cursor-pointer whitespace-nowrap rounded-[2px] px-1.5 py-0.5 font-mono-tech text-[9px] transition-colors ${
                  range === key ? 'bg-[#4BB5A4] font-semibold text-[#091015]' : 'text-white/55 hover:text-white'
                }`}
              >
                {key}
              </button>
            ))}
          </div>

          {!compact && (
            <button
              type="button"
              onClick={handleExport}
              title={canExport ? 'Simulate CSV Export' : 'Locked for VIEWER'}
              className={`inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-[2px] border px-2 py-0.5 font-mono-tech text-[9px] transition-colors ${
                canExport
                  ? 'border-[#4BB5A4]/40 bg-[#4BB5A4]/15 text-[#4BB5A4] hover:bg-[#4BB5A4]/25'
                  : 'border-[#D94B39]/40 bg-[#D94B39]/12 text-[#D94B39]'
              }`}
            >
              {canExport ? <Download className="h-2.5 w-2.5" /> : <Lock className="h-2.5 w-2.5" />}
              <span className="hidden md:inline">{lang === 'zh' ? '导出 CSV' : 'CSV'}</span>
            </button>
          )}
        </div>
      </div>

      {/* KPI Row */}
      <div className={`grid shrink-0 grid-cols-3 gap-1.5 ${compact ? 'mt-1.5' : 'mt-2 sm:gap-2'}`}>
        <div className="rounded-[2px] border border-white/10 bg-white/[0.03] px-2 py-1">
          <div className="font-mono-tech text-[8px] text-white/45">NET MRR</div>
          <div className={`font-mono-tech font-semibold text-white ${compact ? 'text-xs' : 'text-sm sm:text-base'}`}>
            {current.mrr}
          </div>
        </div>
        <div className="rounded-[2px] border border-white/10 bg-white/[0.03] px-2 py-1">
          <div className="font-mono-tech text-[8px] text-white/45">GROWTH</div>
          <div className={`font-mono-tech font-semibold text-[#4BB5A4] ${compact ? 'text-xs' : 'text-sm sm:text-base'}`}>
            {current.delta}
          </div>
        </div>
        <div className="rounded-[2px] border border-white/10 bg-white/[0.03] px-2 py-1">
          <div className="font-mono-tech text-[8px] text-white/45">NRR</div>
          <div className={`font-mono-tech font-semibold text-[#D5B16E] ${compact ? 'text-xs' : 'text-sm sm:text-base'}`}>
            {current.nrr}
          </div>
        </div>
      </div>

      {/* Interactive Hoverable Spline Chart */}
      <div className="relative mt-1.5 min-h-0 flex-1 rounded-[2px] border border-white/10 bg-black/25 px-2.5 pt-2 pb-1">
        {!compact && (
          <div className="pointer-events-none absolute right-2.5 top-1.5 rounded-[2px] border border-[#4BB5A4]/35 bg-[#091015]/90 px-2 py-0.5 font-mono-tech text-[9px] text-[#E6EDF1]">
            <span className="text-white/55">{activeNode.label}:</span>{' '}
            <span className="font-semibold text-[#4BB5A4]">{activeNode.val}</span>
          </div>
        )}
        <svg viewBox="0 0 260 76" className="h-full w-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`pulseArea3-${compact ? 'c' : 'f'}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4BB5A4" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#4BB5A4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="0" y1="18" x2="260" y2="18" stroke="rgba(255,255,255,0.06)" strokeDasharray="2 3" />
          <line x1="0" y1="42" x2="260" y2="42" stroke="rgba(255,255,255,0.06)" strokeDasharray="2 3" />
          <line x1="0" y1="68" x2="260" y2="68" stroke="rgba(255,255,255,0.08)" />
          <polygon points={`6,74 ${pointsStr} 254,74`} fill={`url(#pulseArea3-${compact ? 'c' : 'f'})`} />
          <polyline
            fill="none"
            stroke="#4BB5A4"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={pointsStr}
          />
          {current.nodes.map((node, i) => (
            <g key={node.label}>
              <circle
                cx={node.x}
                cy={node.y}
                r={i === hoveredIdx ? 4.2 : 2.5}
                fill={i === hoveredIdx ? '#D5B16E' : '#4BB5A4'}
                className="cursor-pointer transition-all"
                onMouseEnter={() => setHoveredIdx(i)}
                onClick={(e) => {
                  e.stopPropagation();
                  setHoveredIdx(i);
                }}
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Live RBAC Audit Footer */}
      {!compact && (
        <div className="mt-1.5 flex shrink-0 items-center justify-between gap-2 border-t border-white/10 pt-1.5 font-mono-tech text-[9px]">
          <span className="flex min-w-0 items-center gap-1.5 truncate text-white/65">
            <ShieldCheck className="h-3 w-3 shrink-0 text-[#4BB5A4]" />
            <span className="truncate">{auditNote}</span>
          </span>
          <span className="shrink-0 text-[#D5B16E]">{role}</span>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   3. SynthFlow — 实时分步执行 DAG + 完整双行 SSE 流式输出终端沙箱
   ============================================================================ */
const PRESET_RUNS = [
  {
    id: 'finance',
    labelZh: '财报对比',
    labelEn: 'Q4 Audit',
    outputZh: '▶ 召回 4 份财报段落 · Q4 订阅毛利率升至 81.4%，建议优先扩充企业版席位。',
    outputEn: '▶ Recalled 4 filing chunks · Q4 gross margin rose to 81.4%; scale enterprise tier.',
  },
  {
    id: 'legal',
    labelZh: '合同审查',
    labelEn: 'Contract QA',
    outputZh: '▶ 检出 2 处排他性条款风险 · 已生成修订建议并附法务先例编号 #CL-204。',
    outputEn: '▶ Flagged 2 exclusivity clauses · Drafted redline revisions citing #CL-204.',
  },
] as const;

const SynthFlowInteractiveDAG: React.FC<{ compact: boolean }> = ({ compact }) => {
  const { lang } = useApp();
  const [presetIdx, setPresetIdx] = useState(0);
  const [step, setStep] = useState<0 | 1 | 2 | 3>(3);
  const [typedText, setTypedText] = useState<string>('');
  const [streaming, setStreaming] = useState(false);
  const timersRef = useRef<number[]>([]);

  const preset = PRESET_RUNS[presetIdx];
  const targetOutput = lang === 'zh' ? preset.outputZh : preset.outputEn;

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    setTypedText(targetOutput);
    setStreaming(false);
    return clearTimers;
  }, [targetOutput]);

  const runSimulation = (e: React.MouseEvent, nextPresetIdx = presetIdx) => {
    e.stopPropagation();
    clearTimers();
    setPresetIdx(nextPresetIdx);
    setStep(1);
    setTypedText('');
    setStreaming(true);

    const fullText = lang === 'zh' ? PRESET_RUNS[nextPresetIdx].outputZh : PRESET_RUNS[nextPresetIdx].outputEn;

    timersRef.current.push(
      window.setTimeout(() => setStep(2), 380),
      window.setTimeout(() => {
        setStep(3);
        let cursor = 0;
        const typeStep = () => {
          cursor += 3;
          setTypedText(fullText.slice(0, cursor));
          if (cursor < fullText.length) {
            timersRef.current.push(window.setTimeout(typeStep, 22));
          } else {
            setStreaming(false);
          }
        };
        typeStep();
      }, 900)
    );
  };

  return (
    <div
      className={`relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[3px] border text-[#E6ECEF] select-none ${
        compact ? 'p-3' : 'p-4 sm:p-5'
      }`}
      style={{
        backgroundColor: '#0A1015',
        backgroundImage: 'radial-gradient(rgba(75, 181, 164, 0.16) 1px, transparent 1px)',
        backgroundSize: '15px 15px',
        borderColor: 'rgba(75, 181, 164, 0.25)',
      }}
    >
      {/* Top Toolbar */}
      <div className="relative z-10 flex shrink-0 items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#4BB5A4]" />
          <span className="truncate font-mono-tech text-[11px] font-medium tracking-wider text-white/95">
            SynthFlow DAG
          </span>
          {!compact && (
            <div className="flex items-center gap-1">
              {PRESET_RUNS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={(e) => runSimulation(e, idx)}
                  className={`cursor-pointer whitespace-nowrap rounded-[2px] border px-1.5 py-0.5 text-[9px] transition-colors ${
                    idx === presetIdx
                      ? 'border-[#D5B16E]/60 bg-[#D5B16E]/15 text-[#D5B16E]'
                      : 'border-white/10 text-white/55 hover:text-white'
                  }`}
                >
                  {lang === 'zh' ? p.labelZh : p.labelEn}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => runSimulation(e)}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-[2px] border border-[#4BB5A4]/50 bg-[#4BB5A4]/15 px-2 py-0.5 font-mono-tech text-[9px] text-[#4BB5A4] transition-colors hover:bg-[#4BB5A4]/28"
        >
          <Play className="h-2.5 w-2.5 fill-current" />
          <span>{lang === 'zh' ? '执行推演' : 'RUN'}</span>
        </button>
      </div>

      {/* Node Graph Stage */}
      <div className="relative my-auto flex min-h-0 items-center justify-between gap-1.5 py-1 sm:gap-2">
        <svg
          viewBox="0 0 320 100"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M 88 50 C 118 50, 118 22, 144 22"
            fill="none"
            stroke={step >= 2 ? '#4BB5A4' : 'rgba(255,255,255,0.18)'}
            strokeWidth="1.6"
            strokeDasharray="4 4"
            className={step >= 2 ? 'animate-dash-flow' : ''}
          />
          <path
            d="M 88 50 C 118 50, 118 78, 144 78"
            fill="none"
            stroke={step >= 2 ? '#D5B16E' : 'rgba(255,255,255,0.18)'}
            strokeWidth="1.6"
            strokeDasharray="4 4"
            className={step >= 2 ? 'animate-dash-flow' : ''}
          />
          <path
            d="M 228 22 C 248 22, 248 50, 266 50"
            fill="none"
            stroke={step >= 3 ? '#4BB5A4' : 'rgba(255,255,255,0.18)'}
            strokeWidth="1.6"
            strokeDasharray="4 4"
            className={step >= 3 ? 'animate-dash-flow' : ''}
          />
          <path
            d="M 228 78 C 248 78, 248 50, 266 50"
            fill="none"
            stroke={step >= 3 ? '#D5B16E' : 'rgba(255,255,255,0.18)'}
            strokeWidth="1.6"
            strokeDasharray="4 4"
            className={step >= 3 ? 'animate-dash-flow' : ''}
          />
        </svg>

        {/* Node 1 */}
        <div
          className={`relative z-10 w-[28%] rounded-[2px] border bg-[#111C24]/95 transition-colors duration-200 ${
            compact ? 'p-1.5' : 'p-2'
          } ${step >= 1 ? 'border-[#4BB5A4]/75' : 'border-white/15'}`}
        >
          <div className="flex items-center justify-between font-mono-tech text-[8px] text-[#4BB5A4]">
            <span>01</span>
            {step >= 1 && <CheckCircle2 className="h-2.5 w-2.5" />}
          </div>
          <div className="mt-0.5 truncate text-[9px] font-medium text-white sm:text-[10px]">Router</div>
          {!compact && <div className="mt-0.5 font-mono-tech text-[8px] text-white/45">14 ms</div>}
        </div>

        {/* Parallel Nodes */}
        <div className="relative z-10 flex w-[34%] flex-col gap-1.5 sm:gap-2">
          <div
            className={`rounded-[2px] border bg-[#111C24]/95 transition-colors duration-200 ${
              compact ? 'p-1.5' : 'p-2'
            } ${step >= 2 ? 'border-[#4BB5A4]/75' : 'border-white/15'}`}
          >
            <div className="flex items-center justify-between font-mono-tech text-[8px] text-[#4BB5A4]">
              <span>02A · RAG</span>
              {!compact && <span>{step >= 2 ? '24ms' : '—'}</span>}
            </div>
            <div className="mt-0.5 truncate text-[9px] font-medium text-white sm:text-[10px]">Vector Top-K</div>
          </div>

          <div
            className={`rounded-[2px] border bg-[#111C24]/95 transition-colors duration-200 ${
              compact ? 'p-1.5' : 'p-2'
            } ${step >= 2 ? 'border-[#D5B16E]/75' : 'border-white/15'}`}
          >
            <div className="flex items-center justify-between font-mono-tech text-[8px] text-[#D5B16E]">
              <span>02B · LLM</span>
              {!compact && <span>{step >= 2 ? '118ms' : '—'}</span>}
            </div>
            <div className="mt-0.5 truncate text-[9px] font-medium text-white sm:text-[10px]">Reasoner</div>
          </div>
        </div>

        {/* Output Node */}
        <div
          className={`relative z-10 w-[26%] rounded-[2px] border bg-[#111C24]/95 transition-colors duration-200 ${
            compact ? 'p-1.5' : 'p-2'
          } ${step >= 3 ? 'border-[#D94B39]/80' : 'border-white/15'}`}
        >
          <div className="font-mono-tech text-[8px] text-[#D94B39]">03 · SSE</div>
          <div className="mt-0.5 truncate text-[9px] font-medium text-white sm:text-[10px]">Stream</div>
          {!compact && (
            <div className="mt-0.5 font-mono-tech text-[8px] text-white/45">
              {step >= 3 ? '428 tok/s' : 'wait…'}
            </div>
          )}
        </div>
      </div>

      {/* SSE Stream Terminal: clean 2-line wrap in full mode, concise 1-line in compact mode */}
      <div
        className={`relative z-10 shrink-0 rounded-[2px] border border-white/10 bg-black/45 px-2.5 py-1.5 font-mono-tech text-[9px] leading-relaxed text-[#CDE5E0] ${
          compact ? 'truncate' : 'line-clamp-2'
        }`}
      >
        {typedText || (lang === 'zh' ? '▶ 拓扑调度器正在并发执行节点…' : '▶ Parallel DAG layers executing…')}
        {streaming && <span className="ml-0.5 inline-block text-[#4BB5A4]">▋</span>}
      </div>
    </div>
  );
};
