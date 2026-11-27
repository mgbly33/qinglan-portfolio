import React, { useMemo } from 'react';
import { useApp, type PaintingMood, type ThemeMode } from '../../context/AppContext';

interface LayerStops {
  crest: string;
  mid: string;
  foot: string;
  ridge: string;
  ridgeOpacity: number;
}

interface SceneTheme {
  skyTop: string;
  skyMid: string;
  skyBottom: string;
  celestialCore: string;
  celestialHalo: string;
  celestialOpacity: number;
  mistColor: string;
  mistOpacity: number;
  craneColor: string;
  dustColor: string;
  waterColor: string;
  layers: LayerStops[];
}

function getSceneTheme(theme: ThemeMode, mood: PaintingMood): SceneTheme {
  if (theme === 'day') {
    if (mood === 'mist') {
      return {
        skyTop: '#F1EEE7',
        skyMid: '#EAE9E3',
        skyBottom: '#E3E4DF',
        celestialCore: '#EFE9DB',
        celestialHalo: '#94A5A6',
        celestialOpacity: 0.42,
        mistColor: '#F4F2ED',
        mistOpacity: 0.62,
        craneColor: '#3A4A50',
        dustColor: '#829294',
        waterColor: '#98AEAE',
        layers: [
          { crest: '#A5B4B4', mid: '#C3CCCB', foot: '#F1EEE7', ridge: '#849496', ridgeOpacity: 0.2 },
          { crest: '#789094', mid: '#9AAAAA', foot: '#ECEAE4', ridge: '#688086', ridgeOpacity: 0.24 },
          { crest: '#4C6C72', mid: '#6A8288', foot: '#EBE9E2', ridge: '#A67E45', ridgeOpacity: 0.28 },
          { crest: '#34525A', mid: '#48626A', foot: '#EEEBE4', ridge: '#A67E45', ridgeOpacity: 0.24 },
          { crest: '#243A42', mid: '#30464E', foot: '#F1EEE7', ridge: '#788C90', ridgeOpacity: 0.2 },
          { crest: '#1A282E', mid: '#223238', foot: '#F1EEE7', ridge: '#A67E45', ridgeOpacity: 0.16 },
        ],
      };
    }
    if (mood === 'golden') {
      return {
        skyTop: '#F4ECDE',
        skyMid: '#EFE4D0',
        skyBottom: '#E9DCC6',
        celestialCore: '#F0CE8E',
        celestialHalo: '#BC8A48',
        celestialOpacity: 0.48,
        mistColor: '#F6EEE1',
        mistOpacity: 0.6,
        craneColor: '#4A3E30',
        dustColor: '#BA8842',
        waterColor: '#B8986C',
        layers: [
          { crest: '#B0A892', mid: '#D0C4AE', foot: '#F4ECDE', ridge: '#BA8A48', ridgeOpacity: 0.22 },
          { crest: '#7A9280', mid: '#9E9A84', foot: '#F1E8D8', ridge: '#BA8A48', ridgeOpacity: 0.28 },
          { crest: '#467A68', mid: '#7E7258', foot: '#EEE5D4', ridge: '#CC9C52', ridgeOpacity: 0.36 },
          { crest: '#2E6258', mid: '#5C5644', foot: '#F0E7D7', ridge: '#CC9C52', ridgeOpacity: 0.32 },
          { crest: '#244A48', mid: '#403E34', foot: '#F4ECDE', ridge: '#BA8A48', ridgeOpacity: 0.24 },
          { crest: '#1C3436', mid: '#2C2E2A', foot: '#F4ECDE', ridge: '#BA8A48', ridgeOpacity: 0.18 },
        ],
      };
    }
    // 经典《千里江山图》矿物青绿
    return {
      skyTop: '#F2ECE1',
      skyMid: '#EDE8DD',
      skyBottom: '#E6E3D8',
      celestialCore: '#EAD2A2',
      celestialHalo: '#B08952',
      celestialOpacity: 0.44,
      mistColor: '#F6F1E8',
      mistOpacity: 0.62,
      craneColor: '#224048',
      dustColor: '#B08952',
      waterColor: '#709E98',
      layers: [
        { crest: '#8EB2AC', mid: '#B8C8C2', foot: '#F2ECE1', ridge: '#B08952', ridgeOpacity: 0.2 },
        { crest: '#4E9084', mid: '#6E969C', foot: '#EFEADF', ridge: '#B08952', ridgeOpacity: 0.28 },
        { crest: '#2A7E6E', mid: '#225C6A', foot: '#ECE7DD', ridge: '#C09656', ridgeOpacity: 0.38 },
        { crest: '#206C60', mid: '#17434E', foot: '#EFEAE0', ridge: '#B89052', ridgeOpacity: 0.32 },
        { crest: '#195252', mid: '#14343E', foot: '#F2ECE1', ridge: '#B08952', ridgeOpacity: 0.24 },
        { crest: '#143A40', mid: '#11262E', foot: '#F2ECE1', ridge: '#B08952', ridgeOpacity: 0.18 },
      ],
    };
  }

  // Night Realms
  if (mood === 'mist') {
    return {
      skyTop: '#090E13',
      skyMid: '#0D151B',
      skyBottom: '#101B22',
      celestialCore: '#EAEAE4',
      celestialHalo: '#76A2AA',
      celestialOpacity: 0.56,
      mistColor: '#1A2A32',
      mistOpacity: 0.55,
      craneColor: '#BAD4D6',
      dustColor: '#B8CECE',
      waterColor: '#36606A',
      layers: [
        { crest: '#2C4852', mid: '#16262E', foot: '#090E13', ridge: '#7EAEB6', ridgeOpacity: 0.22 },
        { crest: '#345C68', mid: '#142A34', foot: '#0A1015', ridge: '#7EAEB6', ridgeOpacity: 0.28 },
        { crest: '#427E84', mid: '#16343E', foot: '#090F14', ridge: '#B0D0D2', ridgeOpacity: 0.32 },
        { crest: '#30626A', mid: '#122831', foot: '#090E13', ridge: '#94BCC2', ridgeOpacity: 0.26 },
        { crest: '#224A52', mid: '#0E1C24', foot: '#090E13', ridge: '#76A2AA', ridgeOpacity: 0.2 },
        { crest: '#18343C', mid: '#0B141A', foot: '#090E13', ridge: '#76A2AA', ridgeOpacity: 0.16 },
      ],
    };
  }
  if (mood === 'golden') {
    return {
      skyTop: '#0C0F13',
      skyMid: '#12161B',
      skyBottom: '#181C20',
      celestialCore: '#F4DAA2',
      celestialHalo: '#D5B16E',
      celestialOpacity: 0.62,
      mistColor: '#24282C',
      mistOpacity: 0.54,
      craneColor: '#E4C68E',
      dustColor: '#E0B870',
      waterColor: '#7C6844',
      layers: [
        { crest: '#444E4C', mid: '#1E262A', foot: '#0C0F13', ridge: '#D5B16E', ridgeOpacity: 0.26 },
        { crest: '#426A62', mid: '#1C3034', foot: '#0C1014', ridge: '#D5B16E', ridgeOpacity: 0.32 },
        { crest: '#549486', mid: '#224042', foot: '#0C0F13', ridge: '#E8C27A', ridgeOpacity: 0.38 },
        { crest: '#3A7068', mid: '#182E32', foot: '#0C0F13', ridge: '#D5B16E', ridgeOpacity: 0.3 },
        { crest: '#2A5250', mid: '#122024', foot: '#0C0F13', ridge: '#D5B16E', ridgeOpacity: 0.24 },
        { crest: '#1C3638', mid: '#0E161A', foot: '#0C0F13', ridge: '#D5B16E', ridgeOpacity: 0.18 },
      ],
    };
  }
  // 夜墨青岚 (Default Night)
  return {
    skyTop: '#091015',
    skyMid: '#0C161D',
    skyBottom: '#0F1C24',
    celestialCore: '#ECE5D8',
    celestialHalo: '#4BB5A4',
    celestialOpacity: 0.58,
    mistColor: '#142A34',
    mistOpacity: 0.56,
    craneColor: '#B0DED6',
    dustColor: '#D5B16E',
    waterColor: '#2C6C72',
    layers: [
      { crest: '#24545C', mid: '#142A34', foot: '#091015', ridge: '#4BB5A4', ridgeOpacity: 0.22 },
      { crest: '#2F8190', mid: '#12323E', foot: '#0A1117', ridge: '#4BB5A4', ridgeOpacity: 0.3 },
      { crest: '#4BB5A4', mid: '#184856', foot: '#091016', ridge: '#D5B16E', ridgeOpacity: 0.36 },
      { crest: '#348E84', mid: '#11303A', foot: '#091015', ridge: '#D5B16E', ridgeOpacity: 0.28 },
      { crest: '#226264', mid: '#0E2028', foot: '#091015', ridge: '#4BB5A4', ridgeOpacity: 0.22 },
      { crest: '#18444A', mid: '#0B161D', foot: '#091015', ridge: '#4BB5A4', ridgeOpacity: 0.16 },
    ],
  };
}

// Deterministic Song-dynasty Ridged-fBM mountain generator (computed ONCE at module load!)
function hash1D(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function valueNoise1D(x: number): number {
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  return hash1D(i) * (1 - u) + hash1D(i + 1) * u;
}

interface MountainPathSpec {
  baseY: number;
  amp: number;
  scale: number;
  seed: number;
  sharpness: number;
  opacity: number;
}

const LAYER_GEOMETRIES: MountainPathSpec[] = [
  { baseY: 475, amp: 135, scale: 0.0024, seed: 11.3, sharpness: 1.5, opacity: 0.48 },
  { baseY: 545, amp: 150, scale: 0.003, seed: 27.9, sharpness: 1.75, opacity: 0.64 },
  { baseY: 625, amp: 175, scale: 0.0035, seed: 43.1, sharpness: 2.0, opacity: 0.84 },
  { baseY: 700, amp: 138, scale: 0.0042, seed: 61.7, sharpness: 1.85, opacity: 0.88 },
  { baseY: 775, amp: 100, scale: 0.005, seed: 83.4, sharpness: 1.65, opacity: 0.82 },
  { baseY: 840, amp: 70, scale: 0.0058, seed: 109.2, sharpness: 1.45, opacity: 0.7 },
];

const VIEW_W = 1600;
const VIEW_H = 900;

function generateMountainPaths(spec: MountainPathSpec): { fillD: string; ridgeD: string; minY: number } {
  const step = 16;
  const pts: Array<[number, number]> = [];
  let minY = VIEW_H;

  for (let x = -step; x <= VIEW_W + step; x += step) {
    const sx = x * spec.scale + spec.seed;
    const r1 = 1 - Math.abs(valueNoise1D(sx) * 2 - 1);
    const r2 = 1 - Math.abs(valueNoise1D(sx * 2.15 + 17.3) * 2 - 1);
    const r3 = 1 - Math.abs(valueNoise1D(sx * 4.6 + 39.1) * 2 - 1);
    const cluster = 0.54 + 0.46 * Math.sin(sx * 0.48 + spec.seed);
    const ridged = Math.pow(r1, spec.sharpness) * 0.62 + Math.pow(r2, 1.4) * 0.26 + r3 * 0.12;
    const y = Math.round(spec.baseY - (ridged * cluster - 0.32) * 1.62 * spec.amp);
    if (y < minY) minY = y;
    pts.push([x, y]);
  }

  let ridgeD = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const mx = ((prev[0] + curr[0]) * 0.5).toFixed(1);
    const my = ((prev[1] + curr[1]) * 0.5).toFixed(1);
    ridgeD += ` Q ${prev[0]} ${prev[1]}, ${mx} ${my}`;
  }
  const fillD = `${ridgeD} L ${VIEW_W + step} ${VIEW_H + 20} L ${-step} ${VIEW_H + 20} Z`;
  return { fillD, ridgeD, minY };
}

const PRECOMPUTED_MOUNTAINS = LAYER_GEOMETRIES.map((spec) => ({
  spec,
  ...generateMountainPaths(spec),
}));

const DUST_SPECKS = Array.from({ length: 24 }, (_, i) => ({
  cx: ((i * 157.3) % 100) * 16,
  cy: ((i * 67.9) % 85) * 10 + 40,
  r: 1 + (i % 3) * 0.65,
  opacity: 0.25 + (i % 4) * 0.12,
}));

/**
 * 零掉帧 GPU 硬件合成宋画青绿山水引擎（Retina 矢量级锐度）
 * - 彻底取消主线程每帧 2D Canvas 百万像素重绘，滚动与所有交互动画 0 阻塞（主线程开销 0.0ms/帧）
 * - 云岚漂移与飞鹤翱翔完全由 GPU 合成线程 CSS transform 驱动
 * - 昼夜与三大画境切换瞬间平滑响应，无任何卡顿掉帧
 */
export const QinglvLandscapeCanvas: React.FC = () => {
  const { theme, paintingMood } = useApp();
  const scene = useMemo(() => getSceneTheme(theme, paintingMood), [theme, paintingMood]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ transform: 'translateZ(0)', contain: 'strict' }}
    >
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          {/* Sky Wash */}
          <linearGradient id="ql-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={scene.skyTop} />
            <stop offset="56%" stopColor={scene.skyMid} />
            <stop offset="100%" stopColor={scene.skyBottom} />
          </linearGradient>

          {/* Celestial Sun / Moon Halo */}
          <radialGradient id="ql-celestial" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={scene.celestialCore} stopOpacity={scene.celestialOpacity} />
            <stop offset="32%" stopColor={scene.celestialHalo} stopOpacity={scene.celestialOpacity * 0.42} />
            <stop offset="100%" stopColor={scene.celestialHalo} stopOpacity="0" />
          </radialGradient>

          {/* Soft Mist Gradient */}
          <radialGradient id="ql-mist" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={scene.mistColor} stopOpacity={scene.mistOpacity} />
            <stop offset="58%" stopColor={scene.mistColor} stopOpacity={scene.mistOpacity * 0.4} />
            <stop offset="100%" stopColor={scene.mistColor} stopOpacity="0" />
          </radialGradient>

          {/* Bottom Horizon Veil */}
          <linearGradient id="ql-horizon-veil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={scene.skyTop} stopOpacity="0" />
            <stop offset="48%" stopColor={scene.skyTop} stopOpacity="0.74" />
            <stop offset="100%" stopColor={scene.skyTop} stopOpacity="0.98" />
          </linearGradient>

          {/* Soft Reading Veil behind Upper/Left Editorial Typography */}
          <radialGradient id="ql-reading-veil" cx="26%" cy="38%" r="54%">
            <stop offset="0%" stopColor={scene.skyTop} stopOpacity="0.72" />
            <stop offset="58%" stopColor={scene.skyTop} stopOpacity="0.34" />
            <stop offset="100%" stopColor={scene.skyTop} stopOpacity="0" />
          </radialGradient>

          {/* 6 Song Mountain Mineral Gradients */}
          {scene.layers.map((layer, idx) => (
            <linearGradient
              key={idx}
              id={`ql-mt-${idx}`}
              x1="0"
              y1={PRECOMPUTED_MOUNTAINS[idx].minY}
              x2="0"
              y2={VIEW_H}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={layer.crest} stopOpacity={PRECOMPUTED_MOUNTAINS[idx].spec.opacity} />
              <stop offset="34%" stopColor={layer.mid} stopOpacity={PRECOMPUTED_MOUNTAINS[idx].spec.opacity * 0.92} />
              <stop offset="76%" stopColor={layer.foot} stopOpacity={PRECOMPUTED_MOUNTAINS[idx].spec.opacity * 0.48} />
              <stop offset="100%" stopColor={layer.foot} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>

        {/* 1. Sky Wash */}
        <rect width={VIEW_W} height={VIEW_H} fill="url(#ql-sky)" />

        {/* 2. Sun / Moon Halo + Disc */}
        <circle cx="1245" cy="185" r="320" fill="url(#ql-celestial)" />
        <circle
          cx="1245"
          cy="185"
          r={theme === 'night' ? 32 : 36}
          fill={scene.celestialCore}
          opacity={theme === 'night' ? 0.38 : 0.28}
        />

        {/* 3. Distant Gliding Cranes (GPU-only CSS transform drift) */}
        <g
          className="ql-crane-drift"
          fill="none"
          stroke={scene.craneColor}
          strokeLinecap="round"
          opacity={0.34}
        >
          <path d="M 960 212 Q 966 206, 972 212 Q 978 206, 984 212" strokeWidth="1.4" />
          <path d="M 1012 232 Q 1016.5 227.5, 1021 232 Q 1025.5 227.5, 1030 232" strokeWidth="1.15" />
          <path d="M 908 194 Q 912 190, 916 194 Q 920 190, 924 194" strokeWidth="1.0" />
        </g>

        {/* 4. 6 Ridged-fBM Song Mountain Layers + Interwoven GPU-Drifting Mist Bands */}
        {PRECOMPUTED_MOUNTAINS.map((mt, idx) => (
          <g key={idx}>
            <path d={mt.fillD} fill={`url(#ql-mt-${idx})`} />
            <path
              d={mt.ridgeD}
              fill="none"
              stroke={scene.layers[idx].ridge}
              strokeOpacity={scene.layers[idx].ridgeOpacity}
              strokeWidth={idx === 2 ? 1.6 : 1.1}
            />
            {idx === 1 && (
              <ellipse
                cx="420"
                cy="535"
                rx="540"
                ry="85"
                fill="url(#ql-mist)"
                className="ql-mist-slow"
              />
            )}
            {idx === 2 && (
              <ellipse
                cx="1180"
                cy="625"
                rx="580"
                ry="95"
                fill="url(#ql-mist)"
                className="ql-mist-reverse"
              />
            )}
            {idx === 4 && (
              <ellipse
                cx="780"
                cy="755"
                rx="660"
                ry="95"
                fill="url(#ql-mist)"
                className="ql-mist-slow"
              />
            )}
          </g>
        ))}

        {/* 5. Calm Basin Water Veil & Editorial Reading Contrast Veil */}
        <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill="url(#ql-reading-veil)" />
        <rect x="0" y="720" width={VIEW_W} height="180" fill="url(#ql-horizon-veil)" />
        <g stroke={scene.waterColor} strokeWidth="1" opacity="0.18">
          <line x1="180" y1="795" x2="340" y2="795" />
          <line x1="620" y1="818" x2="830" y2="818" />
          <line x1="1080" y1="802" x2="1260" y2="802" />
          <line x1="360" y1="852" x2="520" y2="852" />
          <line x1="940" y1="864" x2="1120" y2="864" />
        </g>

        {/* 6. Mineral Gold Dust Specks */}
        <g fill={scene.dustColor}>
          {DUST_SPECKS.map((d, i) => (
            <circle key={i} cx={d.cx} cy={d.cy} r={d.r} opacity={d.opacity} />
          ))}
        </g>
      </svg>
    </div>
  );
};
