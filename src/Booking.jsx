// Booking.jsx — Anbu: booking form + footer
import React from 'react';
import { Asanoha, Hanko, useBP } from './Decor';
import { LogoMark } from './Logo';

export const Booking = ({ decor = 1 }) => {
  const [sent, setSent] = React.useState(false);
  const [type, setType] = React.useState('PRODUCCIÓN');
  const { tablet, mobile } = useBP();
  return (
    <section id="booking" style={anbuBook.section}>
      <div style={{ position: 'absolute', left: 0, bottom: 0, width: '40%', height: '60%', opacity: 0.05 * decor, pointerEvents: 'none' }}>
        <Asanoha color="var(--purple-light)" unit={54} />
      </div>
      <div style={{ ...anbuBook.inner, gridTemplateColumns: tablet ? '1fr' : '0.85fr 1.15fr' }}>
        <div>
          <div style={anbuBook.eyebrow}><span style={anbuBook.tick}></span>AGENDA TU SESIÓN</div>
          <h2 style={anbuBook.title}>HABLEMOS<br />DEL <span style={{ color: 'var(--purple-light)' }}>RECORD</span>.</h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--gray-7)', lineHeight: 1.65, marginBottom: 40, maxWidth: 420 }}>
            Cuéntanos del proyecto. Respondemos en menos de 24 horas con disponibilidad y presupuesto.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[['STUDIO', 'Durango · Remoto'], ['MAIL', 'danieldavilabarrios@gmail.com'], ['IG', '@anbustudiomx']].map(([k, v]) =>
            <div key={k} style={{ display: 'flex', gap: 18, alignItems: 'baseline' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', color: 'var(--purple-light)', width: 56, flexShrink: 0 }}>{k}</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--gray-8)' }}>{v}</span>
              </div>
            )}
          </div>
          <div style={{ marginTop: 44 }}>
            <Hanko text="予約" size={96} color="var(--purple)" />
          </div>
        </div>

        <div style={anbuBook.card}>
          {sent ?
          <div style={{ padding: '60px 0', textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-jp)', fontWeight: 800, fontSize: 42, color: 'var(--purple-light)', marginBottom: 16 }}>受付完了</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--gray-10)', letterSpacing: '0.1em', marginBottom: 10 }}>SOLICITUD RECIBIDA</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--gray-7)' }}>Te contactamos en menos de 24 horas.</div>
            </div> :

          <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 18 }}>
                <label style={anbuBook.label}>TIPO DE PROYECTO</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {['PRODUCCIÓN', 'MEZCLA', 'MASTERING', 'VOCAL'].map((t) =>
                <button key={t} onClick={() => setType(t)} style={{
                  fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', padding: '9px 14px', cursor: 'pointer',
                  textTransform: 'uppercase', transition: 'all var(--dur-fast)',
                  border: '1px solid', borderColor: type === t ? 'var(--purple)' : 'var(--gray-3)',
                  background: type === t ? 'var(--purple)' : 'transparent', color: type === t ? 'var(--gray-10)' : 'var(--gray-6)'
                }}>{t}</button>
                )}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 14, marginBottom: 14 }}>
                {['ARTISTA / SELLO', 'EMAIL'].map((p) =>
              <div key={p} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={anbuBook.label}>{p}</label>
                    <input style={anbuBook.input} />
                  </div>
              )}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
                <label style={anbuBook.label}>LINK DE REFERENCIA (OPCIONAL)</label>
                <input placeholder="spotify / soundcloud / youtube" style={anbuBook.input} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 22 }}>
                <label style={anbuBook.label}>CUÉNTANOS DEL PROYECTO</label>
                <textarea rows={3} style={{ ...anbuBook.input, resize: 'none' }} />
              </div>
              <button onClick={() => setSent(true)} style={anbuBook.submit}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--purple-bright)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--purple)'}>
                ENVIAR SOLICITUD →
              </button>
            </>
          }
        </div>
      </div>
    </section>);

};

export const Footer = ({ onNav }) =>
<footer style={{ background: 'var(--gray-0)', borderTop: '1px solid var(--gray-2)', padding: 'var(--space-8) 0 var(--space-6)' }}>
    <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 var(--gutter)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 32, paddingBottom: 'var(--space-7)', borderBottom: '1px solid var(--gray-2)' }}>
        <div style={{ maxWidth: 320 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 18 }}>
            <LogoMark color="var(--purple)" style={{ width: 34 }} />
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, letterSpacing: '0.04em', color: 'var(--gray-10)' }}>ANBU Studio</span>
          </div>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--gray-6)', lineHeight: 1.6 }}>Estudio de producción musical. Señal, no ruido — desde la sombra.</p>
        </div>
        <div style={{ display: 'flex', gap: 'clamp(32px,6vw,80px)', flexWrap: 'wrap' }}>
          {[['NAVEGAR', [['OBRAS', 'works'], ['SERVICIOS', 'services'], ['ESTUDIO', 'about'], ['AGENDA', 'booking']]],
        ['SOCIAL', [['INSTAGRAM', null], ['SPOTIFY', null], ['SOUNDCLOUD', null], ['YOUTUBE', null]]]].map(([h, items]) =>
        <div key={h}>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 600, letterSpacing: '0.18em', color: 'var(--gray-5)', textTransform: 'uppercase', marginBottom: 16 }}>{h}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {items.map(([label, id]) =>
            <a key={label} href={id ? `#${id}` : '#'} onClick={(e) => {if (id) {e.preventDefault();onNav(id);}}}
            style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--gray-7)', textDecoration: 'none', transition: 'color var(--dur-fast)' }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--purple-light)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--gray-7)'}>{label}</a>
            )}
              </div>
            </div>
        )}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 24, flexWrap: 'wrap', gap: 12 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--gray-5)', letterSpacing: '0.06em' }}>© 2026 ANBU STUDIO · 音制作</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--gray-5)', letterSpacing: '0.06em' }}>DISEÑADO EN LA OSCURIDAD</span>
      </div>
    </div>
  </footer>;


const anbuBook = {
  section: { background: 'var(--gray-0)', padding: 'var(--space-10) 0', borderTop: '1px solid var(--gray-2)', position: 'relative', overflow: 'hidden' },
  inner: { maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 var(--gutter)', display: 'grid', gridTemplateColumns: '0.85fr 1.15fr', gap: 'clamp(32px,6vw,90px)', alignItems: 'start', position: 'relative', zIndex: 2 },
  eyebrow: { fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gray-6)', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 },
  tick: { width: 7, height: 7, borderRadius: '50%', background: 'var(--purple)' },
  title: { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'clamp(36px, 4.4vw, 60px)', letterSpacing: '-0.03em', color: 'var(--gray-10)', textTransform: 'uppercase', lineHeight: 1, marginBottom: 24 },
  card: { background: 'var(--gray-1)', border: '1px solid var(--gray-2)', padding: 'clamp(24px, 3vw, 40px)' },
  label: { fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gray-6)' },
  input: { fontFamily: 'var(--font-body)', fontSize: 14, border: '1px solid var(--gray-3)', padding: '12px 14px', outline: 'none', background: 'var(--gray-0)', color: 'var(--gray-10)', borderRadius: 0, transition: 'border-color var(--dur-fast)' },
  submit: { width: '100%', fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 600, letterSpacing: '0.12em', background: 'var(--purple)', color: 'var(--gray-10)', border: 'none', padding: '16px', cursor: 'pointer', textTransform: 'uppercase', transition: 'background var(--dur-fast)' }
};