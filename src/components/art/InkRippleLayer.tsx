import React, { useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';

interface InkDrop {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  growth: number;
  kind: 'trail' | 'click';
  wobbleSeed: number;
}

/**
 * 按需驱动型桌面端水墨涟漪层（pointer-events-none）
 * 仅在存在活动涟漪时启动 RAF，涟漪消散后立即休眠（滚动与静止时 0 CPU/GPU 开销）
 */
export const InkRippleLayer: React.FC = () => {
  const { theme, ripplesEnabled, prefersReducedMotion } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    if (!ripplesEnabled || prefersReducedMotion) return;
    if (typeof window !== 'undefined' && window.matchMedia && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const drops: InkDrop[] = [];
    let lastX = -999;
    let lastY = -999;
    let lastTrailTime = 0;
    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      if (drops.length === 0) {
        rafId = 0;
        return;
      }

      const isNight = themeRef.current === 'night';
      const inkCore = isNight ? '75, 181, 164' : '23, 67, 78';
      const inkEdge = isNight ? '213, 177, 110' : '38, 109, 97';

      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        const progress = d.radius / d.maxRadius;
        d.radius += d.growth * (1 - progress * 0.68);
        const currentAlpha = d.alpha * Math.pow(1 - progress, 1.55);

        if (progress >= 0.99 || currentAlpha <= 0.005) {
          drops.splice(i, 1);
          continue;
        }

        if (d.kind === 'trail') {
          const grad = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.radius);
          grad.addColorStop(0, `rgba(${inkCore}, ${(currentAlpha * 0.52).toFixed(3)})`);
          grad.addColorStop(0.6, `rgba(${inkEdge}, ${(currentAlpha * 0.2).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${inkCore}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.strokeStyle = `rgba(${inkCore}, ${(currentAlpha * 0.85).toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          const segments = 24;
          for (let s = 0; s <= segments; s++) {
            const angle = (s / segments) * Math.PI * 2;
            const r = d.radius + Math.sin(angle * 3 + d.wobbleSeed) * 1.4;
            const px = d.x + Math.cos(angle) * r;
            const py = d.y + Math.sin(angle) * r;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();
        }
      }

      if (drops.length > 0) {
        rafId = window.requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
        rafId = 0;
      }
    };

    const wakeLoop = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);

      if (dist > 34 && now - lastTrailTime > 48) {
        lastX = e.clientX;
        lastY = e.clientY;
        lastTrailTime = now;
        drops.push({
          x: e.clientX,
          y: e.clientY,
          radius: 4,
          maxRadius: 32 + Math.min(dist * 0.2, 16),
          alpha: 0.14,
          growth: 0.85,
          kind: 'trail',
          wobbleSeed: Math.random() * Math.PI * 2,
        });
        if (drops.length > 24) drops.shift();
        wakeLoop();
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      drops.push(
        {
          x: e.clientX,
          y: e.clientY,
          radius: 6,
          maxRadius: 90,
          alpha: 0.28,
          growth: 2.1,
          kind: 'click',
          wobbleSeed: Math.random() * Math.PI * 2,
        },
        {
          x: e.clientX,
          y: e.clientY,
          radius: 2,
          maxRadius: 52,
          alpha: 0.2,
          growth: 1.35,
          kind: 'click',
          wobbleSeed: Math.random() * Math.PI * 2,
        }
      );
      wakeLoop();
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      ctx.clearRect(0, 0, width, height);
    };
  }, [ripplesEnabled, prefersReducedMotion]);

  if (!ripplesEnabled || prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[40] hidden h-full w-full md:block"
      style={{ transform: 'translateZ(0)' }}
    />
  );
};
