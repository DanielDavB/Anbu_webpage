// Decor.jsx — Anbu · Japanese decorative SVG library
// Monochrome / purple line-art. Every piece takes color + opacity props so the
// Tweaks "decor intensity" + purple-tone controls can drive them.
import React from 'react';

// ---- Seigaiha (wave scales) repeating pattern, as a tiling background ----
export const Seigaiha = ({ color = 'var(--purple)', opacity = 1, scale = 1, style }) => (
  <svg width="100%" height="100%" style={{ display: 'block', opacity, ...style }} aria-hidden="true">
    <defs>
      <pattern id={`seigaiha-${color.replace(/\W/g,'')}`} x="0" y="0" width={120 * scale} height={42 * scale} patternUnits="userSpaceOnUse">
        <g fill="none" stroke={color} strokeWidth="1" transform={`scale(${scale})`}>
          {[0, 60].map((cx, r) => (
            <g key={r} transform={`translate(${cx}, ${r === 0 ? 0 : 21})`}>
              {[28, 22, 16, 10].map((rad, i) => (
                <path key={i} d={`M ${-30} 21 A ${rad} ${rad} 0 0 1 ${30} 21`} transform={`translate(30,0)`} />
              ))}
            </g>
          ))}
          {[ -60, 60, 120].map((cx) => (
            <g key={'b'+cx} transform={`translate(${cx}, 21)`}>
              {[28, 22, 16, 10].map((rad, i) => (
                <path key={i} d={`M ${-30} 21 A ${rad} ${rad} 0 0 1 ${30} 21`} transform={`translate(30,0)`} />
              ))}
            </g>
          ))}
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#seigaiha-${color.replace(/\W/g,'')})`} />
  </svg>
);

// ---- Rising sun: concentric ring + radiating rays ----
export const RisingSun = ({ size = 480, color = 'var(--purple)', rays = 28, opacity = 1, style }) => {
  const c = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: 'block', opacity, ...style }} aria-hidden="true">
      <g stroke={color} fill="none">
        {Array.from({ length: rays }).map((_, i) => {
          const a = (i / rays) * Math.PI * 2;
          const r0 = c * 0.42, r1 = c * 0.99;
          return <line key={i} x1={c + Math.cos(a) * r0} y1={c + Math.sin(a) * r0} x2={c + Math.cos(a) * r1} y2={c + Math.sin(a) * r1} strokeWidth="1" />;
        })}
        <circle cx={c} cy={c} r={c * 0.40} strokeWidth="1.4" />
        <circle cx={c} cy={c} r={c * 0.30} strokeWidth="1" opacity="0.5" />
      </g>
    </svg>
  );
};

// ---- Solid maru (filled circle / hinomaru) ----
export const Maru = ({ size = 360, color = 'var(--purple)', opacity = 1, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: 'block', opacity, ...style }} aria-hidden="true">
    <circle cx="50" cy="50" r="46" fill={color} />
  </svg>
);

// ---- Vertical kanji column ----
export const KanjiColumn = ({ text = '音制作', color = 'var(--purple-light)', size = 34, tracking = '0.18em', opacity = 1, style }) => (
  <div aria-hidden="true" style={{
    writingMode: 'vertical-rl', textOrientation: 'upright',
    fontFamily: 'var(--font-jp)', fontWeight: 700,
    fontSize: size, lineHeight: 1.05, letterSpacing: tracking,
    color, opacity, userSelect: 'none', ...style
  }}>{text}</div>
);

// ---- Hanko seal: rounded square frame + kanji ----
export const Hanko = ({ text = '暗部', size = 86, color = 'var(--purple)', filled = false, style }) => (
  <div style={{
    width: size, height: size, flexShrink: 0,
    border: `2px solid ${color}`, borderRadius: 6,
    background: filled ? color : 'transparent',
    display: 'grid', placeItems: 'center', position: 'relative', ...style
  }}>
    <div style={{
      writingMode: 'vertical-rl', fontFamily: 'var(--font-jp)', fontWeight: 800,
      fontSize: size * 0.40, lineHeight: 0.95, letterSpacing: '0.02em',
      color: filled ? 'var(--gray-0)' : color, userSelect: 'none',
    }}>{text}</div>
  </div>
);

// ---- Asanoha (hemp-leaf) geometric line pattern ----
export const Asanoha = ({ color = 'var(--purple)', opacity = 1, unit = 60, style }) => {
  const id = `asanoha-${color.replace(/\W/g,'')}-${unit}`;
  const w = unit, h = unit * 1.732;
  return (
    <svg width="100%" height="100%" style={{ display: 'block', opacity, ...style }} aria-hidden="true">
      <defs>
        <pattern id={id} width={w} height={h} patternUnits="userSpaceOnUse">
          <g stroke={color} strokeWidth="0.8" fill="none">
            <path d={`M${w/2} 0 L${w/2} ${h/2} M0 ${h/4} L${w/2} ${h/2} L${w} ${h/4} M0 ${h*3/4} L${w/2} ${h/2} L${w} ${h*3/4} M${w/2} ${h/2} L${w/2} ${h}`} />
            <path d={`M0 ${h/4} L0 ${h*3/4} M${w} ${h/4} L${w} ${h*3/4} M0 ${h/4} L${w/2} 0 L${w} ${h/4} M0 ${h*3/4} L${w/2} ${h} L${w} ${h*3/4}`} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
};

// ---- Single sakura petal ----
export const SakuraPetal = ({ size = 22, color = 'var(--purple-light)', opacity = 1, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ opacity, ...style }} aria-hidden="true">
    <path d="M12 2 C13.6 6 16 7.4 16 11 C16 14 14.2 16 12 16 C9.8 16 8 14 8 11 C8 7.4 10.4 6 12 2 Z" fill={color} />
    <path d="M12 6 L12 15" stroke="rgba(0,0,0,0.18)" strokeWidth="0.6" fill="none" />
  </svg>
);

// ---- Drifting sakura field (absolutely positioned, animated via CSS) ----
export const SakuraField = ({ count = 9, color = 'var(--purple-light)', play = true }) => {
  const petals = React.useMemo(() => Array.from({ length: count }).map((_, i) => ({
    left: Math.random() * 100,
    delay: -Math.random() * 14,
    dur: 11 + Math.random() * 10,
    size: 12 + Math.random() * 14,
    sway: 30 + Math.random() * 50,
  })), [count]);
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {petals.map((p, i) => (
        <div key={i} style={{
          position: 'absolute', top: -30, left: `${p.left}%`,
          animation: play ? `anbuFall ${p.dur}s linear ${p.delay}s infinite` : 'none',
          '--sway': `${p.sway}px`,
        }}>
          <div style={{ animation: play ? `anbuSpin ${p.dur * 0.6}s ease-in-out ${p.delay}s infinite` : 'none' }}>
            <SakuraPetal size={p.size} color={color} opacity={0.5} />
          </div>
        </div>
      ))}
    </div>
  );
};

// ---- Thin torii-gate motif (line art) ----
export const Torii = ({ size = 60, color = 'var(--purple)', opacity = 1, style }) => (
  <svg width={size} height={size * 0.82} viewBox="0 0 100 82" fill="none" stroke={color} strokeWidth="3" style={{ opacity, ...style }} aria-hidden="true">
    <path d="M6 18 H94 M10 30 H90" />
    <path d="M22 18 V78 M78 18 V78" />
    <path d="M14 18 Q50 8 86 18" strokeWidth="4" />
  </svg>
);

// ---- Responsive breakpoint hook (shared by all sections) ----
export function useBP() {
  const [w, setW] = React.useState(typeof window !== 'undefined' ? window.innerWidth : 1280);
  React.useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, []);
  return { w, mobile: w <= 640, tablet: w <= 980, desktop: w > 980 };
}
