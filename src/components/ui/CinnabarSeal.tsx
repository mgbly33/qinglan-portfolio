import React from 'react';

interface CinnabarSealProps {
  text?: string;
  variant?: 'solid' | 'outline';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
  title?: string;
}

/**
 * 篆刻风朱砂印章组件
 * 微妙手工石刻斑驳边框 + 传统竖排/双字篆意构图
 */
export const CinnabarSeal: React.FC<CinnabarSealProps> = ({
  text = '青岚',
  variant = 'solid',
  size = 'md',
  className = '',
  title,
}) => {
  const chars = Array.from(text.trim());
  const isSingle = chars.length === 1;
  const isQuad = chars.length >= 4;

  const sizeClasses: Record<NonNullable<CinnabarSealProps['size']>, string> = {
    xs: 'w-6 h-6 text-[10px] rounded-[3px]',
    sm: 'w-8 h-8 text-[11px] rounded-[4px]',
    md: 'w-11 h-11 text-[13px] rounded-[5px]',
    lg: 'w-14 h-14 text-[16px] rounded-[6px]',
  };

  const isSolid = variant === 'solid';

  return (
    <span
      title={title}
      aria-label={text}
      className={`relative inline-flex select-none items-center justify-center font-serif-cn font-semibold leading-none tracking-tight surface-transition ${sizeClasses[size]} ${className}`}
      style={{
        backgroundColor: isSolid ? 'var(--cinnabar)' : 'transparent',
        color: isSolid ? 'var(--cinnabar-ink)' : 'var(--cinnabar)',
        border: isSolid ? '1px solid rgba(184, 59, 42, 0.9)' : '1.5px solid var(--cinnabar)',
        boxShadow: isSolid
          ? 'inset 0 0 0 1.5px rgba(250, 247, 241, 0.28), 0 3px 10px -4px rgba(184, 59, 42, 0.45)'
          : 'inset 0 0 0 1px rgba(184, 59, 42, 0.22)',
      }}
    >
      {/* 极细手工印边缺口肌理点缀 */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[2px] rounded-[2px] border border-current opacity-30"
      />
      {isSingle ? (
        <span className="relative z-10">{chars[0]}</span>
      ) : isQuad ? (
        <span className="relative z-10 grid grid-cols-2 gap-[1px] text-[0.76em] leading-none">
          <span>{chars[2]}</span>
          <span>{chars[0]}</span>
          <span>{chars[3]}</span>
          <span>{chars[1]}</span>
        </span>
      ) : (
        <span className="relative z-10 flex flex-col items-center justify-center gap-[1px]">
          {chars.slice(0, 2).map((ch, idx) => (
            <span key={idx}>{ch}</span>
          ))}
        </span>
      )}
    </span>
  );
};
