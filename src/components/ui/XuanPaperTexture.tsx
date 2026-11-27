import React, { useEffect, useState } from 'react';

/**
 * 零掉帧宣纸纤维肌理覆层
 * 仅在初始化时用离屏 Canvas 烘焙一张 160x160 宣纸微粒平铺纹理（GPU 静态缓存），
 * 彻底替代全屏实时 SVG feTurbulence 滤镜，滚动时 0 重绘开销！
 */
export const XuanPaperTexture: React.FC = () => {
  const [tileUrl, setTileUrl] = useState<string>('');

  useEffect(() => {
    const size = 160;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = ctx.createImageData(size, size);
    const data = img.data;
    // Deterministic subtle organic paper fiber noise
    let seed = 1337;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < data.length; i += 4) {
      const v = Math.floor(110 + nextRand() * 90);
      data[i] = v;
      data[i + 1] = v - 2;
      data[i + 2] = v - 6;
      data[i + 3] = Math.floor(nextRand() * 140);
    }
    ctx.putImageData(img, 0, 0);
    setTileUrl(canvas.toDataURL('image/png'));
  }, []);

  if (!tileUrl) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5]"
      style={{
        opacity: 'var(--grain-opacity)',
        backgroundImage: `url(${tileUrl})`,
        backgroundRepeat: 'repeat',
        backgroundSize: '160px 160px',
        transform: 'translateZ(0)',
      }}
    />
  );
};
