// Sections.jsx — Anbu: Services, About/Studio, Clients
import producers from './assets/anbu-producers.jpeg';
import { Asanoha, Seigaiha, Hanko, RisingSun, useBP } from './Decor';

const SERVICES = [
  { n: '01', jp: '制作', t: 'PRODUCCIÓN', d: 'Beats, arreglos y composición desde cero. Construimos la identidad sonora de tu track, género a género.', tags: ['Beatmaking', 'Arreglos', 'Topline'] },
  { n: '02', jp: '混合', t: 'MEZCLA', d: 'Balance, profundidad y espacio. Cada elemento en su lugar — punch en los graves, aire en los agudos.', tags: ['Stereo', 'Vocal Chain', 'Stems'] },
  { n: '03', jp: '仕上', t: 'MASTERING', d: 'El pulido final, listo para DSP. Volumen competitivo sin sacrificar dinámica ni carácter.', tags: ['Loudness', 'DDP', 'Vinyl-ready'] },
  { n: '04', jp: '作詞', t: 'GHOSTWRITING', d: 'Servicio de composición a la medida. Letras, melodías y toplines escritas para tu proyecto — tu nombre al frente, el nuestro en la sombra.', tags: ['Letra', 'Topline', 'Melodía'] },
  { n: '05', jp: '映像', t: 'VIDEOCLIPS', d: 'Grabación de videos musicales de la mano de nuestros partners de Ruta Alterna. Del audio a la imagen, con la misma identidad de tu track.', tags: ['Videoclip', 'Ruta Alterna', 'Dirección'] },
];

export const Services = ({ decor = 1 }) => (
  <section id="services" style={anbuSec.section}>
    {/* asanoha texture strip */}
    <div style={{ position: 'absolute', top: 0, right: 0, width: '32%', height: '100%', opacity: 0.05 * decor, pointerEvents: 'none' }}>
      <Asanoha color="var(--purple-light)" unit={48} />
    </div>
    <div style={anbuSec.inner}>
      <div style={anbuSec.head}>
        <div>
          <div style={anbuSec.eyebrow}><span style={anbuSec.tick}></span>QUÉ HACEMOS</div>
          <h2 style={anbuSec.title}>SERVICIOS</h2>
        </div>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--gray-7)', maxWidth: 360, lineHeight: 1.6, alignSelf: 'flex-end' }}>
          Cinco disciplinas, un estándar. Trabajamos por proyecto o por horas de estudio.
        </p>
      </div>
      <div style={anbuSec.grid}>
        {SERVICES.map((s) => (
          <div key={s.n} style={anbuSec.card}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--purple)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--gray-2)'; e.currentTarget.style.transform = 'none'; }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--purple-light)', letterSpacing: '0.1em' }}>{s.n}</span>
              <span style={{ fontFamily: 'var(--font-jp)', fontWeight: 800, fontSize: 30, color: 'var(--purple)', opacity: 0.5 }}>{s.jp}</span>
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: 'var(--gray-10)', textTransform: 'uppercase', letterSpacing: '-0.01em', marginBottom: 14 }}>{s.t}</h3>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--gray-7)', lineHeight: 1.6, marginBottom: 22 }}>{s.d}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {s.tags.map((t) => (
                <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--gray-6)', border: '1px solid var(--gray-3)', padding: '4px 8px', letterSpacing: '0.08em' }}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const About = ({ decor = 1 }) => {
  const { tablet } = useBP();
  return (
  <section id="about" style={{ ...anbuSec.section, background: 'var(--purple-ink)', borderTop: '1px solid var(--gray-2)', position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, opacity: 0.06 * decor }}>
      <Seigaiha color="var(--purple-light)" scale={1.8} />
    </div>
    <div style={{ ...anbuSec.inner, position: 'relative', zIndex: 2 }}>
      <div style={{ display: 'grid', gridTemplateColumns: tablet ? '1fr' : '0.9fr 1.1fr', gap: 'clamp(28px,5vw,80px)', alignItems: 'center' }}>
        <div style={{ position: 'relative', maxWidth: tablet ? 380 : 'none', width: '100%', margin: tablet ? '0 auto' : 0 }}>
          <div style={{ aspectRatio: '4/5', overflow: 'hidden', border: '1px solid var(--purple-line)' }}>
            <img src={producers} alt="Productores de ANBU" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%', display: 'block' }} />
          </div>
          <div style={{ position: 'absolute', bottom: -22, right: -10 }}>
            <Hanko text="制作" size={92} color="var(--purple-bright)" />
          </div>
          <div style={{ position: 'absolute', top: -28, left: -14, animation: 'anbuRotate 80s linear infinite' }}>
            <RisingSun size={120} color="var(--purple-light)" rays={24} opacity={0.5 * decor} />
          </div>
        </div>
        <div>
          <div style={{ ...anbuSec.eyebrow, color: 'var(--purple-light)' }}><span style={{ ...anbuSec.tick, background: 'var(--purple-light)' }}></span>EL ESTUDIO</div>
          <h2 style={{ ...anbuSec.title, marginBottom: 28 }}>SEÑAL,<br />NO RUIDO.</h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 17, color: 'var(--gray-8)', lineHeight: 1.7, marginBottom: 22, maxWidth: 520 }}>
            Anbu es un estudio de producción enfocado en una sola cosa: records que se sienten.
            Trabajamos en la sombra para que el artista brille al frente.
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--gray-7)', lineHeight: 1.7, marginBottom: 36, maxWidth: 520 }}>
            Monitoreo de referencia, outboard analógico selecto y una cadena digital afinada.
            Sin plantillas. Cada proyecto se mezcla para su propia intención.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24, borderTop: '1px solid var(--purple-line)', paddingTop: 28, maxWidth: 520 }}>
            {[['ANÁLOGO', 'OUTBOARD'], ['REFERENCE', 'MONITORING'], ['ATMOS', 'READY']].map(([a, b]) => (
              <div key={a}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, color: 'var(--purple-light)', letterSpacing: '0.05em' }}>{a}</div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, letterSpacing: '0.14em', color: 'var(--gray-6)', textTransform: 'uppercase', marginTop: 4 }}>{b}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
  );
};

const CLIENTS = ['ERIS', 'PROPHETS', 'MANDINGO', 'CUATRO Y MEDIO', 'LOS DE LA BANCA', 'OUR GOD', 'ARCENX', 'SOUL REMAINS', 'THE OLVIDADOS', 'A SU VOZ CREADORA', 'OCEAN FLOOR', 'ALTER VÜ', 'NOT NEW', 'ER EDDY', 'NOTHING INSIDE US', 'EMBRACE OF NIHIL'];

export const Clients = () => (
  <section style={{ background: 'var(--gray-0)', padding: 'var(--space-9) 0', borderTop: '1px solid var(--gray-2)' }}>
    <div style={anbuSec.inner}>
      <div style={{ ...anbuSec.eyebrow, justifyContent: 'center', marginBottom: 40 }}><span style={anbuSec.tick}></span>ARTISTAS & SELLOS</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', borderTop: '1px solid var(--gray-2)', borderLeft: '1px solid var(--gray-2)' }}>
        {CLIENTS.map((c) => (
          <div key={c} style={{ borderBottom: '1px solid var(--gray-2)', borderRight: '1px solid var(--gray-2)', padding: '34px 16px', display: 'grid', placeItems: 'center', transition: 'background var(--dur-fast)' }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(119,71,130,0.06)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17, color: 'var(--gray-6)', letterSpacing: '0.02em' }}>{c}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const anbuSec = {
  section: { background: 'var(--gray-0)', padding: 'var(--space-10) 0', borderTop: '1px solid var(--gray-2)', position: 'relative', overflow: 'hidden' },
  inner: { maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 var(--gutter)', position: 'relative', zIndex: 2 },
  head: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-8)', gap: 24, flexWrap: 'wrap' },
  eyebrow: { fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gray-6)', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 },
  tick: { width: 7, height: 7, borderRadius: '50%', background: 'var(--purple)', flexShrink: 0 },
  title: { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(40px, 5vw, 64px)', letterSpacing: '-0.03em', color: 'var(--gray-10)', textTransform: 'uppercase', lineHeight: 1 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 0, border: '1px solid var(--gray-2)' },
  card: { padding: 'var(--space-6)', border: '1px solid var(--gray-2)', margin: '-0.5px', background: 'var(--gray-0)', transition: 'border-color var(--dur-fast), transform var(--dur-fast)', cursor: 'default' },
};
