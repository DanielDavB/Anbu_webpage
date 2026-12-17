// VideoScenes.jsx — Anbu promo. Reuses Decor.jsx + animations.jsx.
// Canvas 1920x1080.
import React from 'react';
import { Seigaiha, RisingSun, SakuraField } from './Decor';
import { Sprite, useSprite, useTime, Easing, clamp, interpolate } from './animations';

const PUR = 'var(--purple)';
const PURL = 'var(--purple-light)';
const PURB = 'var(--purple-bright)';
const INK = 'var(--gray-0)';
const FG = 'var(--gray-10)';
const FG2 = 'var(--gray-7)';
const DISPLAY = 'var(--font-display)';
const BODY = 'var(--font-body)';
const MONO = 'var(--font-mono)';
const JP = 'var(--font-jp)';

// ── small helpers ────────────────────────────────────────────────────────────
function Reveal({ children, y, x = 0, start = 0, dur = 0.6, align = 'center', style = {}, slide = 38 }) {
  const { localTime } = useSprite();
  const t = clamp((localTime - start) / dur, 0, 1);
  const e = Easing.easeOutCubic(t);
  return (
    <div style={{ position: 'absolute', left: x, right: align === 'center' ? 0 : 'auto', top: y,
      textAlign: align, transform: `translateY(${(1 - e) * slide}px)`, opacity: e, willChange: 'transform,opacity', ...style }}>
      {children}
    </div>
  );
}

function CountUp({ to, from = 0, start = 0, dur = 1.3, suffix = '', pad = 0 }) {
  const { localTime } = useSprite();
  const t = clamp((localTime - start) / dur, 0, 1);
  const v = Math.round(from + (to - from) * Easing.easeOutCubic(t));
  const s = pad ? String(v).padStart(pad, '0') : String(v);
  return <React.Fragment>{s}{suffix}</React.Fragment>;
}

// whole-scene crossfade wrapper
function Scene({ start, end, fade = 0.6, children }) {
  return (
    <Sprite start={start} end={end}>
      {({ localTime, duration }) => {
        const inT = Easing.easeOutCubic(clamp(localTime / fade, 0, 1));
        const outT = Easing.easeInCubic(clamp((duration - localTime) / fade, 0, 1));
        const opacity = Math.min(inT, outT);
        return <div style={{ position: 'absolute', inset: 0, opacity }}>{children}</div>;
      }}
    </Sprite>
  );
}

// live animated waveform driven by global time
function LiveBars({ x, y, w, h, n = 64, color = PUR, seed = 2, fade = PURL }) {
  const time = useTime();
  const bars = [];
  for (let i = 0; i < n; i++) {
    const env = 0.35 + 0.65 * Math.sin((i / n) * Math.PI);
    const v = Math.max(0.1, (0.4 + 0.6 * Math.abs(Math.sin(time * 3.0 + i * 0.4 + seed))) * env);
    bars.push(v);
  }
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, display: 'flex', alignItems: 'center', gap: 3 }}>
      {bars.map((b, i) => (
        <div key={i} style={{ flex: 1, height: `${b * 100}%`, minWidth: 2, background: i % 7 === 0 ? fade : color, borderRadius: 1 }} />
      ))}
    </div>
  );
}

// ── persistent background ─────────────────────────────────────────────────────
function VideoBG() {
  const time = useTime();
  return (
    <div style={{ position: 'absolute', inset: 0, background: INK, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.05 }}>
        <Seigaiha color={PURL} scale={2.4} />
      </div>
      <div style={{ position: 'absolute', left: '50%', top: '50%', transform: `translate(-50%,-50%) rotate(${time * 6}deg)`, opacity: 0.10 }}>
        <RisingSun size={1500} color={PUR} rays={64} />
      </div>
      {/* vignette */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.72) 100%)' }} />
    </div>
  );
}

// ── SCENE 1 · seal stamp ──────────────────────────────────────────────────────
function SceneStamp() {
  return (
    <Sprite start={0} end={5.3}>
      {({ localTime, duration }) => {
        const stamp = clamp(localTime / 0.5, 0, 1);
        const scale = interpolate([0, 1], [2.4, 1], Easing.easeOutCubic)(stamp);
        const rot = interpolate([0, 1], [-14, 0], Easing.easeOutBack)(stamp);
        const ringT = clamp(localTime / 0.9, 0, 1);
        const ringScale = interpolate([0, 1], [0.2, 1.9], Easing.easeOutCubic)(ringT);
        const ringOp = (1 - ringT) * 0.8;
        const outOp = Easing.easeInCubic(clamp((duration - localTime) / 0.6, 0, 1));
        const flash = clamp(1 - localTime / 0.25, 0, 1);
        return (
          <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', opacity: outOp }}>
            {/* expanding ring */}
            <div style={{ position: 'absolute', width: 360, height: 360, border: `2px solid ${PUR}`, borderRadius: 8,
              transform: `scale(${ringScale}) rotate(${rot}deg)`, opacity: ringOp }} />
            {/* seal */}
            <div style={{ transform: `scale(${scale}) rotate(${rot}deg)`, width: 300, height: 300, background: PUR, borderRadius: 12,
              display: 'grid', placeItems: 'center', boxShadow: '0 0 80px rgba(119,71,130,0.5)' }}>
              <span style={{ fontFamily: JP, fontWeight: 800, fontSize: 190, color: INK, lineHeight: 1 }}>暗</span>
            </div>
            <div style={{ position: 'absolute', bottom: 360 }}>
              <Reveal y={0} start={1.0} dur={0.6}>
                <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: '0.5em', color: PURL, paddingLeft: '0.5em' }}>A N B U</div>
              </Reveal>
            </div>
            {/* white flash */}
            <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: flash * 0.5 }} />
          </div>
        );
      }}
    </Sprite>
  );
}

// ── SCENE 2 · wordmark ────────────────────────────────────────────────────────
function SceneWordmark() {
  return (
    <Scene start={5.0} end={10.6} fade={0.6}>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 36 }}>
          <Sprite start={5.0} end={10.6}>
            {({ localTime }) => {
              const t = Easing.easeOutBack(clamp((localTime - 0.2) / 0.6, 0, 1));
              return (
                <div style={{ width: 150, height: 150, border: `3px solid ${PUR}`, borderRadius: 10, display: 'grid', placeItems: 'center',
                  transform: `scale(${0.6 + 0.4 * t}) rotate(${(1 - t) * -20}deg)`, opacity: clamp(localTime / 0.4, 0, 1) }}>
                  <span style={{ fontFamily: JP, fontWeight: 800, fontSize: 92, color: PURL, lineHeight: 1 }}>暗</span>
                </div>
              );
            }}
          </Sprite>
          <Sprite start={5.0} end={10.6}>
            {({ localTime }) => {
              const t = Easing.easeOutCubic(clamp((localTime - 0.45) / 0.7, 0, 1));
              return (
                <div style={{ overflow: 'hidden', clipPath: `inset(0 ${(1 - t) * 100}% 0 0)` }}>
                  <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 200, letterSpacing: '0.02em', color: FG, lineHeight: 1 }}>ANBU</span>
                </div>
              );
            }}
          </Sprite>
        </div>
        <Reveal y={680} start={1.4} dur={0.7}>
          <div style={{ fontFamily: BODY, fontSize: 28, fontWeight: 500, letterSpacing: '0.42em', color: FG2, textTransform: 'uppercase', paddingLeft: '0.42em' }}>
            Estudio de Producción Musical
          </div>
        </Reveal>
      </div>
    </Scene>
  );
}

// ── SCENE 3 · headline ────────────────────────────────────────────────────────
function SceneHeadline() {
  return (
    <Scene start={10.3} end={16.2} fade={0.6}>
      <SakuraField count={14} color={PURL} />
      <div style={{ position: 'absolute', inset: 0 }}>
        <Reveal y={150} start={0.1} dur={0.6}>
          <div style={{ fontFamily: BODY, fontSize: 24, fontWeight: 500, letterSpacing: '0.32em', color: PURL, textTransform: 'uppercase' }}>音を闇から · From the dark</div>
        </Reveal>
        <Reveal y={300} start={0.35} dur={0.7} slide={60}>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 168, letterSpacing: '-0.03em', color: FG, lineHeight: 0.95, textTransform: 'uppercase' }}>PRODUCCIÓN</div>
        </Reveal>
        <Reveal y={480} start={0.6} dur={0.7} slide={60}>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 168, letterSpacing: '-0.03em', lineHeight: 0.95, textTransform: 'uppercase', color: FG }}>
            EN LA <span style={{ color: PURL }}>SOMBRA</span>
          </div>
        </Reveal>
        <div style={{ position: 'absolute', left: 360, right: 360, top: 760 }}>
          <Sprite start={10.3} end={16.2}>
            {({ localTime }) => (
              <div style={{ opacity: clamp((localTime - 1.1) / 0.6, 0, 1) }}>
                <LiveBars x={0} y={0} w={1200} h={120} n={72} seed={1} />
              </div>
            )}
          </Sprite>
        </div>
      </div>
    </Scene>
  );
}

// ── SCENE 4 · services ────────────────────────────────────────────────────────
const SVC = [
  { jp: '制作', t: 'PRODUCCIÓN' },
  { jp: '混合', t: 'MEZCLA' },
  { jp: '仕上', t: 'MASTERING' },
  { jp: '作詞', t: 'GHOSTWRITING' },
];
function SceneServices() {
  return (
    <Scene start={15.9} end={22.0} fade={0.55}>
      <div style={{ position: 'absolute', inset: 0 }}>
        <Reveal y={170} start={0.1} dur={0.6}>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 92, letterSpacing: '-0.03em', color: FG, textTransform: 'uppercase' }}>SERVICIOS</div>
        </Reveal>
        <div style={{ position: 'absolute', left: 130, right: 130, top: 360, display: 'flex', gap: 28, justifyContent: 'center' }}>
          {SVC.map((s, i) => (
            <Sprite key={s.t} start={15.9} end={22.0}>
              {({ localTime }) => {
                const t = Easing.easeOutBack(clamp((localTime - 0.5 - i * 0.22) / 0.6, 0, 1));
                return (
                  <div style={{ flex: 1, height: 420, border: `1px solid ${PUR}`, background: 'rgba(119,71,130,0.06)',
                    transform: `translateY(${(1 - t) * 60}px)`, opacity: clamp(t, 0, 1), padding: '44px 32px',
                    display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: MONO, fontSize: 22, color: PURL }}>{String(i + 1).padStart(2, '0')}</span>
                    <span style={{ fontFamily: JP, fontWeight: 800, fontSize: 130, color: PURB, alignSelf: 'flex-end', lineHeight: 0.9 }}>{s.jp}</span>
                    <span style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 34, color: FG, textTransform: 'uppercase', letterSpacing: '-0.01em' }}>{s.t}</span>
                  </div>
                );
              }}
            </Sprite>
          ))}
        </div>
      </div>
    </Scene>
  );
}

// ── SCENE 5 · stats + ticker ──────────────────────────────────────────────────
const STATS = [
  { to: 120, suffix: '+', label: 'LANZAMIENTOS' },
  { to: 38, suffix: 'M', label: 'STREAMS' },
  { to: 45, suffix: '', label: 'ARTISTAS' },
  { to: 7, suffix: '', pad: 2, label: 'AÑOS' },
];
function SceneStats() {
  const time = useTime();
  return (
    <Scene start={21.7} end={27.2} fade={0.55}>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
        <div style={{ position: 'absolute', left: 130, right: 130, top: 380, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          {STATS.map((s, i) => (
            <Sprite key={s.label} start={21.7} end={27.2}>
              {() => (
                <div style={{ textAlign: 'left', flex: 1 }}>
                  <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 130, color: FG, letterSpacing: '-0.03em', lineHeight: 1 }}>
                    <CountUp to={s.to} suffix={s.suffix} pad={s.pad || 0} start={0.3 + i * 0.12} dur={1.4} />
                  </div>
                  <div style={{ fontFamily: BODY, fontSize: 22, fontWeight: 500, letterSpacing: '0.18em', color: PURL, textTransform: 'uppercase', marginTop: 14 }}>{s.label}</div>
                </div>
              )}
            </Sprite>
          ))}
        </div>
        {/* genre ticker */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 720, borderTop: `1px solid var(--gray-3)`, borderBottom: `1px solid var(--gray-3)`, padding: '26px 0', overflow: 'hidden' }}>
          <div style={{ display: 'flex', gap: 60, whiteSpace: 'nowrap', transform: `translateX(${-(time * 140) % 1400}px)`, width: 'max-content' }}>
            {Array.from({ length: 4 }).map((_, k) => (
              ['TRAP', 'DRILL', 'HYPERPOP', 'AMBIENT', 'R&B', 'LO-FI', 'FUTURE BASS', '音制作'].map((g) => (
                <span key={g + k} style={{ fontFamily: MONO, fontSize: 26, letterSpacing: '0.2em', color: 'var(--gray-6)' }}>
                  {g}<span style={{ color: PUR, margin: '0 30px' }}>◦</span>
                </span>
              ))
            ))}
          </div>
        </div>
      </div>
    </Scene>
  );
}

// ── SCENE 6 · CTA ─────────────────────────────────────────────────────────────
function SceneCTA() {
  return (
    <Scene start={26.9} end={30} fade={0.6}>
      <div style={{ position: 'absolute', inset: 0 }}>
        {/* seal */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 250, display: 'grid', placeItems: 'center' }}>
          <Sprite start={26.9} end={30}>
            {({ localTime }) => {
              const t = Easing.easeOutBack(clamp((localTime - 0.1) / 0.5, 0, 1));
              return (
                <div style={{ transform: `scale(${0.7 + 0.3 * t}) rotate(${(1 - t) * -8}deg)`, opacity: clamp(localTime / 0.35, 0, 1) }}>
                  <div style={{ width: 130, height: 130, background: PUR, borderRadius: 10, display: 'grid', placeItems: 'center' }}>
                    <span style={{ fontFamily: JP, fontWeight: 800, fontSize: 52, color: INK, letterSpacing: '-0.04em' }}>予約</span>
                  </div>
                </div>
              );
            }}
          </Sprite>
        </div>
        <Reveal y={440} start={0.5} dur={0.6} slide={50}>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 130, letterSpacing: '-0.03em', color: FG, textTransform: 'uppercase', lineHeight: 0.95 }}>
            AGENDA TU <span style={{ color: PURL }}>SESIÓN</span>
          </div>
        </Reveal>
        <Reveal y={760} start={1.1} dur={0.6}>
          <div style={{ display: 'flex', gap: 44, justifyContent: 'center', alignItems: 'center', fontFamily: MONO, fontSize: 26, color: FG2, letterSpacing: '0.04em' }}>
            <span>danieldavilabarrios@gmail.com</span>
            <span style={{ color: PUR }}>·</span>
            <span style={{ color: PURL }}>@anbustudiomx</span>
            <span style={{ color: PUR }}>·</span>
            <span>DURANGO</span>
          </div>
        </Reveal>
      </div>
    </Scene>
  );
}

export function PromoVideo() {
  const time = useTime();
  // update timestamp label
  React.useEffect(() => {
    const root = document.getElementById('vroot');
    if (root) root.setAttribute('data-screen-label', String(Math.floor(time)) + 's');
  }, [time]);
  return (
    <div id="vroot" style={{ position: 'absolute', inset: 0 }}>
      <VideoBG />
      <SceneStamp />
      <SceneWordmark />
      <SceneHeadline />
      <SceneServices />
      <SceneStats />
      <SceneCTA />
    </div>
  );
}
