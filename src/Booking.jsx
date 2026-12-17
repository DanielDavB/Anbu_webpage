// Booking.jsx — Anbu: booking form + footer
import React from 'react';
import { Asanoha, Hanko, useBP } from './Decor';
import { LogoMark } from './Logo';
import { useLang } from './i18n';

const WEBHOOK_URL = import.meta.env.VITE_BOOKING_WEBHOOK || 'https://n8n-gj7s.onrender.com/webhook/anbu-booking';
const TYPE_KEYS = ['prod', 'mix', 'master', 'vocal', 'video'];
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

export const Booking = ({ decor = 1 }) => {
  const { t, lang } = useLang();
  const [status, setStatus] = React.useState('idle'); // idle | sending | sent | error | invalid
  const [type, setType] = React.useState('prod');
  const [form, setForm] = React.useState({ artist: '', email: '', reference: '', message: '', website: '' });
  const { tablet, mobile } = useBP();
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    if (!form.artist.trim() || !EMAIL_RE.test(form.email.trim()) || !form.message.trim()) { setStatus('invalid'); return; }
    setStatus('sending');
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: t('booking.types.' + type), artist: form.artist.trim(), email: form.email.trim(),
          reference: form.reference.trim(), message: form.message.trim(), website: form.website, lang,
        }),
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      setStatus('sent');
    } catch (err) {
      setStatus('error');
    }
  };

  const fields = [['artist', t('booking.fArtist'), 'text'], ['email', t('booking.fEmail'), 'email']];
  return (
    <section id="booking" style={anbuBook.section}>
      <div style={{ position: 'absolute', left: 0, bottom: 0, width: '40%', height: '60%', opacity: 0.05 * decor, pointerEvents: 'none' }}>
        <Asanoha color="var(--purple-light)" unit={54} />
      </div>
      <div style={{ ...anbuBook.inner, gridTemplateColumns: tablet ? '1fr' : '0.85fr 1.15fr' }}>
        <div>
          <div style={anbuBook.eyebrow}><span style={anbuBook.tick}></span>{t('booking.eyebrow')}</div>
          <h2 style={anbuBook.title}>{t('booking.title1')}<br />{t('booking.title2')}<span style={{ color: 'var(--purple-light)' }}>{t('booking.title3')}</span>.</h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--gray-7)', lineHeight: 1.65, marginBottom: 40, maxWidth: 420 }}>
            {t('booking.lede')}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[['STUDIO', t('booking.studio')], ['MAIL', 'danieldavilabarrios@gmail.com'], ['IG', '@anbustudiomx']].map(([k, v]) =>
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
          {status === 'sent' ?
          <div style={{ padding: '60px 0', textAlign: 'center' }} role="status">
              <div style={{ fontFamily: 'var(--font-jp)', fontWeight: 800, fontSize: 42, color: 'var(--purple-light)', marginBottom: 16 }}>受付完了</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--gray-10)', letterSpacing: '0.1em', marginBottom: 10 }}>{t('booking.okTitle')}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--gray-7)' }}>{t('booking.okText')}</div>
            </div> :

          <form onSubmit={submit} noValidate>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 18 }}>
                <label style={anbuBook.label}>{t('booking.fType')}</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {TYPE_KEYS.map((k) =>
                <button type="button" key={k} onClick={() => setType(k)} style={{
                  fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', padding: '9px 14px', cursor: 'pointer',
                  textTransform: 'uppercase', transition: 'all var(--dur-fast)',
                  border: '1px solid', borderColor: type === k ? 'var(--purple)' : 'var(--gray-3)',
                  background: type === k ? 'var(--purple)' : 'transparent', color: type === k ? 'var(--gray-10)' : 'var(--gray-6)'
                }}>{t('booking.types.' + k)}</button>
                )}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: mobile ? '1fr' : '1fr 1fr', gap: 14, marginBottom: 14 }}>
                {fields.map(([k, label, inputType]) =>
              <div key={k} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label style={anbuBook.label}>{label}</label>
                    <input type={inputType} value={form[k]} onChange={set(k)} maxLength={120} style={anbuBook.input} />
                  </div>
              )}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
                <label style={anbuBook.label}>{t('booking.fRef')}</label>
                <input value={form.reference} onChange={set('reference')} maxLength={300} placeholder={t('booking.fRefPh')} style={anbuBook.input} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 22 }}>
                <label style={anbuBook.label}>{t('booking.fMsg')}</label>
                <textarea rows={3} value={form.message} onChange={set('message')} maxLength={3000} style={{ ...anbuBook.input, resize: 'none' }} />
              </div>
              {/* honeypot: hidden from people, bots fill it */}
              <input type="text" name="website" value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
              {(status === 'invalid' || status === 'error') &&
              <div role="alert" style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#e0707a', marginBottom: 14 }}>
                  {status === 'invalid' ? t('booking.errRequired') : t('booking.errSend')}
                </div>}
              <button type="submit" disabled={status === 'sending'} style={{ ...anbuBook.submit, opacity: status === 'sending' ? 0.6 : 1, cursor: status === 'sending' ? 'wait' : 'pointer' }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--purple-bright)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--purple)'}>
                {status === 'sending' ? t('booking.sending') : t('booking.submit')}
              </button>
            </form>
          }
        </div>
      </div>
    </section>);

};

export const Footer = ({ onNav }) => {
  const { t } = useLang();
  return (
<footer style={{ background: 'var(--gray-0)', borderTop: '1px solid var(--gray-2)', padding: 'var(--space-8) 0 var(--space-6)' }}>
    <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 var(--gutter)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 32, paddingBottom: 'var(--space-7)', borderBottom: '1px solid var(--gray-2)' }}>
        <div style={{ maxWidth: 320 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 18 }}>
            <LogoMark color="var(--purple)" style={{ width: 34 }} />
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, letterSpacing: '0.04em', color: 'var(--gray-10)' }}>ANBU Studio</span>
          </div>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--gray-6)', lineHeight: 1.6 }}>{t('footer.blurb')}</p>
        </div>
        <div style={{ display: 'flex', gap: 'clamp(32px,6vw,80px)', flexWrap: 'wrap' }}>
          {[[t('footer.navigate'), [[t('nav.works'), 'works'], [t('nav.services'), 'services'], [t('nav.about'), 'about'], [t('nav.booking'), 'booking']]],
        [t('footer.social'), [['INSTAGRAM', null], ['SPOTIFY', null], ['SOUNDCLOUD', null], ['YOUTUBE', null]]]].map(([h, items]) =>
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
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--gray-5)', letterSpacing: '0.06em' }}>{t('footer.designed')}</span>
      </div>
    </div>
  </footer>);
};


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