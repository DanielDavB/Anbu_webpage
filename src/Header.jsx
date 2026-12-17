// Header.jsx — Anbu top navigation (responsive)
import React from 'react';
import { LogoMark } from './Logo';
import { useBP } from './Decor';
import { useLang, LangSwitch } from './i18n';

const NAV_IDS = ['works', 'services', 'about', 'booking'];

export default function Header({ onNav, active }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const { tablet } = useBP();
  const { t } = useLang();
  const NAV = NAV_IDS.map((id) => [id, t('nav.' + id)]);
  React.useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', fn); return () => window.removeEventListener('scroll', fn);
  }, []);
  React.useEffect(() => { if (!tablet) setOpen(false); }, [tablet]);

  const go = (id) => { setOpen(false); onNav(id); };
  const solid = scrolled || open;

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: solid ? 'color-mix(in srgb, var(--gray-0) 84%, transparent)' : 'transparent',
      backdropFilter: solid ? 'blur(14px)' : 'none',
      borderBottom: `1px solid ${solid ? 'var(--gray-2)' : 'transparent'}`,
      transition: 'background var(--dur-base) var(--ease-out), border-color var(--dur-base)',
    }}>
      <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto', padding: '0 var(--gutter)', height: 76, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Wordmark */}
        <a href="#top" onClick={(e) => { e.preventDefault(); go('top'); }} style={{ display: 'flex', alignItems: 'center', gap: 11, textDecoration: 'none' }}>
          <LogoMark color="var(--purple)" style={{ width: 36 }} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, letterSpacing: '0.04em', color: 'var(--gray-10)' }}>ANBU</span>
        </a>

        {/* Desktop nav */}
        {!tablet && (
          <nav style={{ display: 'flex', alignItems: 'center', gap: 'clamp(18px, 3vw, 40px)' }}>
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id); }}
                style={{
                  fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, letterSpacing: '0.18em',
                  color: active === id ? 'var(--purple-light)' : 'var(--gray-6)', textDecoration: 'none',
                  textTransform: 'uppercase', transition: 'color var(--dur-fast)', position: 'relative', padding: '6px 0',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--gray-10)'}
                onMouseLeave={(e) => e.currentTarget.style.color = active === id ? 'var(--purple-light)' : 'var(--gray-6)'}
              >{label}</a>
            ))}
            <LangSwitch />
            <button onClick={() => go('booking')} style={{
              fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.14em',
              background: 'var(--purple)', color: 'var(--gray-10)', border: 'none', padding: '11px 20px',
              cursor: 'pointer', textTransform: 'uppercase', transition: 'background var(--dur-fast)',
            }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--purple-bright)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'var(--purple)'}
            >{t('nav.cta')}</button>
          </nav>
        )}

        {/* Mobile hamburger */}
        {tablet && (
          <button aria-label={t('nav.menu')} onClick={() => setOpen(o => !o)} style={{
            width: 44, height: 44, border: '1px solid var(--gray-3)', background: 'transparent',
            display: 'grid', placeItems: 'center', gap: 5, cursor: 'pointer', padding: 0,
          }}>
            <span style={{ display: 'block', width: 20, height: 1.5, background: 'var(--gray-10)', transition: 'transform var(--dur-fast)', transform: open ? 'translateY(4px) rotate(45deg)' : 'none' }}></span>
            <span style={{ display: 'block', width: 20, height: 1.5, background: 'var(--gray-10)', opacity: open ? 0 : 1, transition: 'opacity var(--dur-fast)' }}></span>
            <span style={{ display: 'block', width: 20, height: 1.5, background: 'var(--gray-10)', transition: 'transform var(--dur-fast)', transform: open ? 'translateY(-4px) rotate(-45deg)' : 'none' }}></span>
          </button>
        )}
      </div>

      {/* Mobile dropdown panel */}
      {tablet && open && (
        <div style={{ borderTop: '1px solid var(--gray-2)', background: 'var(--gray-0)', padding: 'var(--space-5) var(--gutter) var(--space-6)' }}>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id); }}
                style={{
                  fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '0.02em',
                  color: active === id ? 'var(--purple-light)' : 'var(--gray-9)', textDecoration: 'none',
                  textTransform: 'uppercase', padding: '12px 0', borderBottom: '1px solid var(--gray-2)',
                }}>{label}</a>
            ))}
          </nav>
          <LangSwitch style={{ marginTop: 16 }} />
          <button onClick={() => go('booking')} style={{
            width: '100%', marginTop: 12, fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 600, letterSpacing: '0.14em',
            background: 'var(--purple)', color: 'var(--gray-10)', border: 'none', padding: '16px', cursor: 'pointer', textTransform: 'uppercase',
          }}>{t('nav.cta')}</button>
        </div>
      )}
    </header>
  );
}
