import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Eraser, Paintbrush, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const PIGMENTS = [
  { id: 'ink', zh: '松烟墨', en: 'Pine Ink', day: '#17434E', night: '#DCE6E8' },
  { id: 'malachite', zh: '矿物石绿', en: 'Malachite', day: '#266D61', night: '#4BB5A4' },
  { id: 'gold', zh: '泥金赭石', en: 'Ochre Gold', day: '#A67E45', night: '#D5B16E' },
  { id: 'cinnabar', zh: '朱砂印泥', en: 'Cinnabar', day: '#B53524', night: '#D94B39' },
] as const;

/**
 * 挥毫留墨 · 实时交互画布（Brush Mode）
 * 访客可在顶部栏随时开启，直接在青绿长卷上以速度压感毛笔挥毫，并导出专属长卷明信片 PNG
 */
export const InkBrushCanvas: React.FC = () => {
  const { brushMode, setBrushMode, theme, lang, showToast } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [pigmentIdx, setPigmentIdx] = useState(1);
  const [brushSize, setBrushSize] = useState(10);
  const [strokeCount, setStrokeCount] = useState(0);

  const drawingRef = useRef({
    active: false,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
    lastWidth: 10,
  });

  const activePigment = PIGMENTS[pigmentIdx];
  const activeColor = theme === 'day' ? activePigment.day : activePigment.night;

  useEffect(() => {
    if (!brushMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBrushMode(false);
    };
    window.addEventListener('resize', resize);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [brushMode, setBrushMode]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    drawingRef.current = {
      active: true,
      lastX: e.clientX,
      lastY: e.clientY,
      lastTime: performance.now(),
      lastWidth: brushSize,
    };
    setStrokeCount((c) => c + 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const state = drawingRef.current;
    if (!state.active) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    const now = performance.now();
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    const dist = Math.hypot(dx, dy);
    const dt = Math.max(now - state.lastTime, 1);
    const velocity = dist / dt;

    // Velocity-sensitive calligraphy width (faster stroke = sharper dry taper)
    const targetWidth = Math.max(2, brushSize * (1.25 - Math.min(velocity * 0.55, 0.85)));
    const smoothWidth = state.lastWidth * 0.65 + targetWidth * 0.35;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = activeColor;
    ctx.globalAlpha = 0.72;
    ctx.shadowColor = activeColor;
    ctx.shadowBlur = smoothWidth * 0.45;
    ctx.lineWidth = smoothWidth;
    ctx.beginPath();
    ctx.moveTo(state.lastX, state.lastY);
    ctx.lineTo(e.clientX, e.clientY);
    ctx.stroke();
    ctx.restore();

    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.lastTime = now;
    state.lastWidth = smoothWidth;
  };

  const handlePointerUp = () => {
    drawingRef.current.active = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokeCount(0);
  };

  const exportPostcard = () => {
    const brushCanvas = canvasRef.current;
    if (!brushCanvas) return;
    const merged = document.createElement('canvas');
    merged.width = brushCanvas.width;
    merged.height = brushCanvas.height;
    const mCtx = merged.getContext('2d');
    if (!mCtx) return;

    const finalizeAndDownload = () => {
      mCtx.drawImage(brushCanvas, 0, 0);
      const dpr = merged.width / Math.max(window.innerWidth, 1);
      mCtx.fillStyle = '#B53524';
      mCtx.fillRect(merged.width - 74 * dpr, merged.height - 74 * dpr, 44 * dpr, 44 * dpr);
      mCtx.fillStyle = '#FAF6EE';
      mCtx.font = `600 ${15 * dpr}px "Noto Serif SC", serif`;
      mCtx.textAlign = 'center';
      mCtx.fillText('青岚', merged.width - 52 * dpr, merged.height - 46 * dpr);

      const link = document.createElement('a');
      link.download = `qinglan-scroll-${Date.now()}.png`;
      link.href = merged.toDataURL('image/png');
      link.click();
      showToast(
        lang === 'zh' ? '专属青绿墨迹长卷已保存为 PNG' : 'Painted scroll postcard saved as PNG',
        '藏'
      );
    };

    // Composite the live Retina Song mountain SVG under the user's brushwork
    const bgSvg = document.querySelector('svg[viewBox="0 0 1600 900"]') as SVGSVGElement | null;
    if (bgSvg) {
      const svgStr = new XMLSerializer().serializeToString(bgSvg);
      const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      const img = new Image();
      img.onload = () => {
        mCtx.drawImage(img, 0, 0, merged.width, merged.height);
        URL.revokeObjectURL(url);
        finalizeAndDownload();
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        mCtx.fillStyle = theme === 'day' ? '#F2ECE1' : '#091015';
        mCtx.fillRect(0, 0, merged.width, merged.height);
        finalizeAndDownload();
      };
      img.src = url;
    } else {
      mCtx.fillStyle = theme === 'day' ? '#F2ECE1' : '#091015';
      mCtx.fillRect(0, 0, merged.width, merged.height);
      finalizeAndDownload();
    }
  };

  return (
    <AnimatePresence>
      {brushMode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[65]"
        >
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="h-full w-full cursor-crosshair touch-none"
          />

          {/* Floating Song-Style Ink & Brush Control Palette */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="silk-panel fixed bottom-6 left-1/2 z-[66] flex max-w-[96vw] -translate-x-1/2 flex-wrap items-center justify-center gap-2.5 whitespace-nowrap rounded-[3px] px-4 py-2 lg:flex-nowrap"
          >
            <div className="flex items-center gap-2 pr-2" style={{ borderRight: '1px solid var(--border-subtle)' }}>
              <Paintbrush className="h-3.5 w-3.5" style={{ color: 'var(--cinnabar)' }} />
              <span className="font-serif-cn text-xs font-medium" style={{ color: 'var(--ink-primary)' }}>
                {lang === 'zh' ? '挥毫留墨' : 'Brush Mode'}
              </span>
            </div>

            {/* Pigment swatches */}
            <div className="flex items-center gap-2">
              {PIGMENTS.map((p, idx) => {
                const swatch = theme === 'day' ? p.day : p.night;
                const active = idx === pigmentIdx;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPigmentIdx(idx)}
                    title={lang === 'zh' ? p.zh : p.en}
                    className={`flex h-6 cursor-pointer items-center gap-1.5 rounded-sm border px-2 text-[11px] transition-all ${
                      active ? 'scale-105' : 'opacity-70 hover:opacity-100'
                    }`}
                    style={{
                      borderColor: active ? swatch : 'var(--border-subtle)',
                      backgroundColor: active ? 'var(--bg-scroll-elevated)' : 'transparent',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: swatch }} />
                    <span className="hidden sm:inline">{lang === 'zh' ? p.zh : p.en}</span>
                  </button>
                );
              })}
            </div>

            {/* Brush size */}
            <div className="hidden items-center gap-2 sm:flex">
              <input
                type="range"
                min={4}
                max={24}
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                aria-label="Brush width"
                className="w-16 accent-[var(--malachite)]"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={clearCanvas}
                disabled={strokeCount === 0}
                title={lang === 'zh' ? '清卷重绘' : 'Clear canvas'}
                className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-sm border px-2 text-xs disabled:opacity-40"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}
              >
                <Eraser className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{lang === 'zh' ? '清卷' : 'Clear'}</span>
              </button>

              <button
                type="button"
                onClick={exportPostcard}
                className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-sm px-2.5 text-xs font-medium"
                style={{ backgroundColor: 'var(--azurite)', color: '#FAF6EE' }}
              >
                <Download className="h-3.5 w-3.5" />
                <span>{lang === 'zh' ? '藏画 PNG' : 'Save PNG'}</span>
              </button>

              <button
                type="button"
                onClick={() => setBrushMode(false)}
                aria-label="Exit brush mode"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-sm border"
                style={{ borderColor: 'var(--cinnabar)', color: 'var(--cinnabar)' }}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
