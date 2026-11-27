import React, { useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';

// 五声音阶（宫商角徵羽 · D Pentatonic）频率 Hz
const PENTATONIC_HZ = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0];

/**
 * 纯 Web Audio API 程序化东方山岚五声音景引擎
 * 零外部音频文件依赖：合成柔和古琴泛音与远山清风呼吸声
 */
export const AmbientSoundEngine: React.FC = () => {
  const { soundEnabled, theme } = useApp();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    if (!soundEnabled) return;
    if (typeof window === 'undefined') return;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 1.4);
    masterGain.connect(ctx.destination);

    // 1. Subtle filtered wind / mountain mist drone
    const bufferSize = ctx.sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 1.6;
    }

    const windSource = ctx.createBufferSource();
    windSource.buffer = noiseBuffer;
    windSource.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 340;
    windFilter.Q.value = 1.2;

    const windGain = ctx.createGain();
    windGain.gain.value = 0.085;

    windSource.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(masterGain);
    windSource.start();

    // 2. Gentle sparse guqin / jade chime pentatonic harmonics
    let lastNoteIdx = 3;
    const pluckHarmonic = () => {
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const now = ctx.currentTime;
      const step = Math.floor(Math.random() * 3) - 1;
      const idx = Math.max(0, Math.min(PENTATONIC_HZ.length - 1, lastNoteIdx + (step === 0 ? 2 : step)));
      lastNoteIdx = idx;
      const baseFreq = PENTATONIC_HZ[idx] * (themeRef.current === 'night' ? 0.5 : 1);

      // Fundamental + soft 2nd harmonic overtone
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const lp = ctx.createBiquadFilter();

      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(baseFreq, now);
      osc2.frequency.setValueAtTime(baseFreq * 2, now);

      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1600, now);
      lp.frequency.exponentialRampToValueAtTime(420, now + 3.4);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(0.14, now + 0.045);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.2);

      const osc2Gain = ctx.createGain();
      osc2Gain.gain.value = 0.28;

      osc1.connect(lp);
      osc2.connect(osc2Gain);
      osc2Gain.connect(lp);
      lp.connect(noteGain);
      noteGain.connect(masterGain);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 4.4);
      osc2.stop(now + 4.4);
    };

    // Play an immediate welcoming chime and continue gently every 2.8~4.6s
    pluckHarmonic();
    let timerId = 0;
    const scheduleNext = () => {
      timerId = window.setTimeout(() => {
        pluckHarmonic();
        scheduleNext();
      }, 2800 + Math.random() * 2000);
    };
    scheduleNext();

    return () => {
      window.clearTimeout(timerId);
      try {
        masterGain.gain.cancelScheduledValues(ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
      } catch {
        // ignore audio context teardown race
      }
      window.setTimeout(() => {
        try {
          windSource.stop();
          ctx.close();
        } catch {
          // ignore
        }
      }, 400);
    };
  }, [soundEnabled]);

  return null;
};
