import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useToast } from '../../context/AppContext';
import { CinnabarSeal } from './CinnabarSeal';

/**
 * 零卡顿朱砂印章 Toast & 轻量 GPU 墨晕反馈
 * 消费独立 ToastContext，弹出与消失绝不触发主页面任何组件重渲染
 */
export const InkToastAndWave: React.FC = () => {
  const { toast, themeWave } = useToast();

  return (
    <>
      {/* 轻量局部墨晕扩散环（仅 GPU transform + opacity，绝不分配超大显存贴图） */}
      {themeWave && (
        <div
          key={themeWave.id}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
        >
          <span
            className="ink-bloom-ring absolute block rounded-full border-2 will-change-transform"
            style={{
              left: themeWave.x,
              top: themeWave.y,
              width: '140px',
              height: '140px',
              borderColor:
                themeWave.targetTheme === 'night' ? 'rgba(75, 181, 164, 0.55)' : 'rgba(181, 53, 36, 0.45)',
              backgroundColor:
                themeWave.targetTheme === 'night'
                  ? 'rgba(11, 18, 23, 0.14)'
                  : 'rgba(242, 236, 225, 0.18)',
            }}
          />
        </div>
      )}

      {/* 朱砂印章 Toast（悬浮于顶栏下方居中，永不遮挡底部挥毫画笔栏或页脚） */}
      <div className="pointer-events-none fixed left-1/2 top-20 z-[98] -translate-x-1/2 px-4">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              role="status"
              aria-live="polite"
              className="flex items-center gap-3 rounded-[3px] border px-4 py-2.5 will-change-transform"
              style={{
                backgroundColor: 'var(--bg-scroll-elevated)',
                borderColor: 'var(--border-strong)',
                boxShadow: 'var(--shadow-mount)',
              }}
            >
              <CinnabarSeal text={toast.seal ?? '印'} size="xs" variant="solid" />
              <span
                className="text-xs font-medium tracking-wide sm:text-sm"
                style={{ color: 'var(--ink-primary)' }}
              >
                {toast.message}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};
