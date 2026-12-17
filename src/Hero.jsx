// Hero.jsx — Anbu hero. Rising sun behind a circular portrait slot,
// vertical kanji rail, drifting sakura, stat strip.
import { Seigaiha, SakuraField, KanjiColumn, RisingSun, Hanko, useBP } from './Decor';
import { LogoMark } from './Logo';

export default function Hero({ onNav, decor = 1, sakura = true }) {
  const { tablet, mobile } = useBP();
  return (
    <section id="top" className="anbu-hero" style={anbuHero.section}>
      {/* far-bg seigaiha wash */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.05 * decor }}>
        <Seigaiha color="var(--purple-light)" scale={1.4} />
      </div>
      {/* drifting sakura */}
      {sakura && decor > 0 && <SakuraField count={Math.round(9 * decor)} color="var(--purple-light)" />}

      {/* left vertical kanji rail */}
      <div style={{ ...anbuHero.kanjiRail, display: tablet ? 'none' : 'flex' }}>
        <KanjiColumn text="音を闇から" size={26} color="var(--purple-light)" opacity={0.55 * decor} />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.3em', color: 'var(--gray-5)', writingMode: 'vertical-rl' }}>EST. MMXIX</span>
      </div>

      <div style={{ ...anbuHero.inner, gridTemplateColumns: tablet ? '1fr' : '1.05fr 0.95fr', textAlign: mobile ? 'center' : 'left' }}>
        {/* LEFT copy */}
        <div style={{ ...anbuHero.copy, margin: mobile ? '0 auto' : (tablet ? '0' : undefined), order: 1 }}>
          <div style={anbuHero.eyebrow}>
            <span style={anbuHero.dot}></span>
            ESTUDIO DE PRODUCCIÓN MUSICAL
          </div>
          <h1 style={anbuHero.headline}>
            PRODUCCIÓN<br />
            EN LA <span style={{ color: 'var(--purple-light)' }}>SOMBRA</span>
          </h1>
          <p style={anbuHero.sub}>
            En ANBU Studio te ayudamos a darle vida a tu música: aterrizamos
            tus ideas y les damos un aire fresco, con un sonido propio del
            primer beat al master final.
          </p>
          <div style={anbuHero.ctaRow}>
            <button style={anbuHero.ctaPrimary} onClick={() => onNav('works')}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--purple-bright)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'var(--purple)'}>
              ESCUCHAR EL CATÁLOGO
            </button>
            <button style={anbuHero.ctaSecondary} onClick={() => onNav('booking')}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--purple)'; e.currentTarget.style.color = 'var(--gray-10)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--gray-3)'; e.currentTarget.style.color = 'var(--gray-8)'; }}>
              AGENDAR SESIÓN →
            </button>
          </div>
        </div>

        {/* RIGHT visual: rising sun + circular portrait */}
        <div style={{ ...anbuHero.visual, order: 2, maxWidth: mobile ? 300 : 480, marginBottom: 0, marginTop: tablet ? 8 : 0 }}>
          <div style={{ position: 'absolute', inset: '-6% ', display: 'grid', placeItems: 'center', opacity: 0.85 }}>
            <div style={{ animation: 'anbuRotate 90s linear infinite' }}>
              <RisingSun size={mobile ? 340 : 520} color="var(--purple)" rays={36} opacity={0.55 * Math.max(decor, 0.4)} />
            </div>
          </div>
          <div style={anbuHero.portraitWrap}>
            <LogoMark color="var(--purple)" style={{ width: '100%' }} />
          </div>
          {/* hanko seal pinned */}
          <div style={{ position: 'absolute', right: mobile ? '0%' : '6%', bottom: mobile ? '2%' : '6%', transform: 'rotate(-6deg)' }}>
            <Hanko text="暗部" size={mobile ? 60 : 78} color="var(--purple)" filled={true} />
          </div>
        </div>
      </div>

      {/* bottom hairline + marquee tags */}
      <div style={anbuHero.ticker}>
        <div style={anbuHero.tickerTrack}>
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} style={{ display: 'inline-flex', gap: 36 }}>
              {['TRAP', 'DRILL', 'HYPERPOP', 'AMBIENT', 'R&B', 'LO-FI', 'FUTURE BASS', 'EXPERIMENTAL', '音 制 作'].map((t) => (
                <span key={t+k} style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.22em', color: 'var(--gray-5)' }}>{t}<span style={{ color: 'var(--purple)', margin: '0 18px' }}>◦</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const anbuHero = {
  // min-height itself lives in the .anbu-hero CSS rule (tokens.css) so it can
  // use the 100svh-with-100vh-fallback pattern — an inline style can't express
  // "ignore this value if the browser doesn't understand svh" the way two
  // cascading CSS declarations can.
  section: { position: 'relative', overflow: 'hidden', background: 'var(--gray-0)', paddingTop: 76, display: 'flex', flexDirection: 'column', justifyContent: 'center' },
  kanjiRail: { position: 'absolute', left: 'clamp(8px, 3vw, 38px)', top: '50%', transform: 'translateY(-50%)', display: 'flex', gap: 14, alignItems: 'flex-start', zIndex: 2 },
  inner: { maxWidth: 'var(--max-width)', margin: '0 auto', padding: '60px var(--gutter)', width: '100%', display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 'clamp(24px, 5vw, 80px)', alignItems: 'center', position: 'relative', zIndex: 3 },
  copy: { maxWidth: 600, minWidth: 0 },
  eyebrow: { fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gray-6)', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 26 },
  dot: { width: 7, height: 7, borderRadius: '50%', background: 'var(--purple)', display: 'inline-block' },
  headline: { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(26px, 6vw, 84px)', lineHeight: 0.98, letterSpacing: '-0.03em', color: 'var(--gray-10)', textTransform: 'uppercase', marginBottom: 26, overflowWrap: 'break-word', wordBreak: 'break-word' },
  sub: { fontFamily: 'var(--font-body)', fontSize: 17, fontWeight: 400, lineHeight: 1.6, color: 'var(--gray-7)', marginBottom: 38, maxWidth: 480 },
  ctaRow: { display: 'flex', gap: 12, alignItems: 'center', marginBottom: 52, flexWrap: 'wrap' },
  ctaPrimary: { fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 600, letterSpacing: '0.12em', background: 'var(--purple)', color: 'var(--gray-10)', border: 'none', padding: '15px 28px', cursor: 'pointer', textTransform: 'uppercase', transition: 'background var(--dur-fast)' },
  ctaSecondary: { fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500, letterSpacing: '0.12em', background: 'transparent', color: 'var(--gray-8)', border: '1px solid var(--gray-3)', padding: '15px 24px', cursor: 'pointer', textTransform: 'uppercase', transition: 'border-color var(--dur-fast), color var(--dur-fast)' },
  statsRow: { display: 'flex', alignItems: 'center', borderTop: '1px solid var(--gray-2)', paddingTop: 24 },
  statDivider: { width: 1, alignSelf: 'stretch', background: 'var(--gray-2)', margin: '0 clamp(16px,2.5vw,32px)' },
  statVal: { fontFamily: 'var(--font-mono)', fontSize: 30, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--gray-10)', lineHeight: 1 },
  statLabel: { fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 500, letterSpacing: '0.14em', color: 'var(--gray-5)', textTransform: 'uppercase', marginTop: 6 },
  visual: { position: 'relative', aspectRatio: '1 / 1', maxWidth: 480, minWidth: 0, justifySelf: 'center', width: '100%', display: 'grid', placeItems: 'center' },
  portraitWrap: { position: 'relative', width: '74%', display: 'grid', placeItems: 'center', zIndex: 2 },
  ticker: { position: 'relative', borderTop: '1px solid var(--gray-2)', borderBottom: '1px solid var(--gray-2)', padding: '14px 0', overflow: 'hidden', marginTop: 'auto' },
  tickerTrack: { display: 'flex', gap: 36, whiteSpace: 'nowrap', animation: 'anbuMarquee 38s linear infinite', width: 'max-content' },
};
