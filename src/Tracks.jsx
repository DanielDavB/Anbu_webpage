// Tracks.jsx — Anbu discography. Real Spotify + YouTube previews, grouped by genre.
import { KanjiColumn, useBP } from './Decor';

// Featured video (their metal/rock work)
const FEATURED = { type: 'youtube', id: 'YK9bnIkdwV4', label: 'METAL / ROCK · VIDEO OFICIAL' };

// Video work by our partners at Ruta Alterna
const RUTA_ALTERNA = { type: 'youtube', id: 'd8IYghfVLSE', label: 'VIDEOCLIP · RUTA ALTERNA' };

const CATALOG = [
  {
    genre: 'METAL / ROCK', kanji: 'メタル', en: 'HEAVY · DRIVEN',
    items: [
      { type: 'album', id: '4JGElvzwl7lLU5qfREJ1Ec' },
      { type: 'track', id: '1Wbh6MRNZWg4guSy0j2DQp' },
      { type: 'track', id: '2py5oeBW7kYbdwQfIlkN6e' },
      { type: 'track', id: '0V5FtafUD5ECgO2rj1onGX' },
      { type: 'track', id: '6AaLzdg58lIoSjIm7LbYea' },
    ],
  },
  {
    genre: 'ROCK POP', kanji: 'ロック', en: 'BRIGHT · HOOKS',
    items: [
      { type: 'track', id: '43bD5SVy9Go8s96OzDwqaK' },
    ],
  },
  {
    genre: 'POP', kanji: 'ポップ', en: 'CATCHY · POLISHED',
    items: [
      { type: 'track', id: '4F4W896U9E1yIF3SEuAmFC' },
    ],
  },
  {
    genre: 'NU METAL', kanji: 'ニューメタル', en: 'HEAVY · GROOVE',
    items: [
      { type: 'track', id: '2OnF7bsjzIiR3MvFCk1bmd' },
      { type: 'track', id: '6A13pRqXT7nG0luOWbF03Z' },
    ],
  },
  {
    genre: 'HIP HOP', kanji: 'ヒップホップ', en: 'BARS · BOUNCE',
    items: [
      { type: 'track', id: '6wRGBHrsJ25R6NszNp36yg' },
      { type: 'track', id: '2gfz5lnpVtFxsnHXiTcKLs' },
    ],
  },
  {
    genre: 'BALADAS', kanji: 'バラード', en: 'SLOW · EMOTIVE',
    items: [
      { type: 'track', id: '1qjHrXTLsWzifeeCUyDcSq' },
    ],
  },
  {
    genre: 'BACHATA', kanji: 'バチャータ', en: 'TROPICAL · GROOVE',
    items: [
      { type: 'track', id: '1ss7QA5zEbdKrI0fOHtlqq' },
    ],
  },
  {
    genre: 'CORRIDOS', kanji: 'コリード', en: 'REGIONAL · RAW',
    items: [
      { type: 'track', id: '4UDi10SKDmujnAVDF0PlTk' },
      { type: 'track', id: '3n4elY4nu5NlCEO3Dd7oVR' },
    ],
  },
];

function SpotifyEmbed({ kind, id }) {
  // kind: 'track' | 'album'
  const h = kind === 'album' ? 352 : 152;
  const span = kind === 'album';
  return (
    <div style={{ gridColumn: span ? '1 / -1' : 'auto', borderRadius: 12, overflow: 'hidden', background: '#000', border: '1px solid var(--gray-2)' }}>
      <iframe
        title={`${kind}-${id}`}
        src={`https://open.spotify.com/embed/${kind}/${id}?utm_source=generator&theme=0`}
        width="100%" height={h} frameBorder="0" loading="lazy"
        style={{ display: 'block', borderRadius: 12 }}
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
}

function YouTubeEmbed({ id }) {
  return (
    <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', border: '1px solid var(--gray-2)', overflow: 'hidden', background: '#000' }}>
      <iframe
        title={`yt-${id}`}
        src={`https://www.youtube.com/embed/${id}`}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>
    </div>
  );
}

export const Works = ({ decor = 1 }) => {
  const { tablet, w } = useBP();
  const compact = w <= 760;

  return (
    <section id="works" style={anbuWorks.section}>
      <div style={anbuWorks.inner}>
        {/* header */}
        <div style={anbuWorks.head}>
          <div>
            <div style={anbuWorks.eyebrow}><span style={anbuWorks.tick}></span>CATÁLOGO SELECCIONADO</div>
            <h2 style={anbuWorks.title}>OBRAS</h2>
            <p style={anbuWorks.lede}>Trabajos producidos, mezclados y masterizados por Anbu — del metal al corrido. Dale play.</p>
          </div>
          <KanjiColumn text="作品集" size={30} color="var(--purple)" opacity={0.7 * decor} style={{ alignSelf: 'flex-start' }} />
        </div>

        {/* FEATURED VIDEO */}
        <div style={anbuWorks.feature}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
            <div style={anbuWorks.featTag}><span style={anbuWorks.featDot}></span>{FEATURED.label}</div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--gray-5)' }}>DESTACADO</span>
          </div>
          <div style={{ maxWidth: 900, marginInline: 'auto' }}>
            <YouTubeEmbed id={FEATURED.id} />
          </div>
        </div>

        {/* VIDEOCLIPS — Ruta Alterna */}
        <div style={anbuWorks.feature}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
            <div style={anbuWorks.featTag}><span style={anbuWorks.featDot}></span>{RUTA_ALTERNA.label}</div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em', color: 'var(--gray-5)' }}>VIDEOS MUSICALES</span>
          </div>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.6, color: 'var(--gray-7)', maxWidth: 900, margin: '0 auto 16px' }}>
            También grabamos tu videoclip gracias a nuestros partners de Ruta Alterna. Un ejemplo de su trabajo:
          </p>
          <div style={{ maxWidth: 900, marginInline: 'auto' }}>
            <YouTubeEmbed id={RUTA_ALTERNA.id} />
          </div>
        </div>

        {/* GENRE GROUPS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
          {CATALOG.map((g) => (
            <div key={g.genre} style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '210px 1fr', gap: compact ? 'var(--space-4)' : 'var(--space-6)', alignItems: 'start' }}>
              {/* label rail */}
              <div style={{ ...anbuWorks.rail, position: compact ? 'static' : 'sticky', top: 90, flexDirection: compact ? 'row' : 'column', alignItems: compact ? 'baseline' : 'flex-start', justifyContent: compact ? 'space-between' : 'flex-start', flexWrap: 'wrap', gap: compact ? '8px 16px' : 10 }}>
                <span style={anbuWorks.railKanji}>{g.kanji}</span>
                <div style={{ minWidth: 0 }}>
                  <h3 style={anbuWorks.genreTitle}>{g.genre}</h3>
                  <div style={anbuWorks.genreEn}>{g.en}</div>
                </div>
                <div style={anbuWorks.count}>{String(g.items.length).padStart(2, '0')} {g.items.length === 1 ? 'TEMA' : 'TEMAS'}</div>
              </div>
              {/* embeds */}
              <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-4)' }}>
                {g.items.map((it, i) => (
                  it.type === 'youtube'
                    ? <div key={i} style={{ gridColumn: '1 / -1' }}><YouTubeEmbed id={it.id} /></div>
                    : <SpotifyEmbed key={i} kind={it.type} id={it.id} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const anbuWorks = {
  section: { background: 'var(--gray-0)', padding: 'var(--space-10) 0', borderTop: '1px solid var(--gray-2)' },
  inner: { maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 var(--gutter)' },
  head: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-8)', gap: 24 },
  eyebrow: { fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gray-6)', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 },
  tick: { width: 7, height: 7, borderRadius: '50%', background: 'var(--purple)' },
  title: { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(40px, 5vw, 64px)', letterSpacing: '-0.03em', color: 'var(--gray-10)', textTransform: 'uppercase', lineHeight: 1 },
  lede: { fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.6, color: 'var(--gray-7)', marginTop: 18, maxWidth: 440 },
  feature: { border: '1px solid var(--gray-2)', padding: 'var(--space-5)', marginBottom: 'var(--space-9)' },
  featTag: { fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.18em', color: 'var(--purple-light)', display: 'flex', alignItems: 'center', gap: 10 },
  featDot: { width: 7, height: 7, borderRadius: '50%', background: 'var(--purple)' },
  rail: { display: 'flex', flexDirection: 'column', gap: 10, paddingBottom: 14, borderBottom: '1px solid var(--gray-2)' },
  railKanji: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28, color: 'var(--purple)', lineHeight: 1, flexShrink: 0, whiteSpace: 'nowrap' },
  genreTitle: { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, letterSpacing: '-0.01em', color: 'var(--gray-10)', textTransform: 'uppercase', lineHeight: 1.1, textWrap: 'balance' },
  genreEn: { fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.18em', color: 'var(--gray-5)', marginTop: 5 },
  count: { fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.16em', color: 'var(--gray-6)' },
};
