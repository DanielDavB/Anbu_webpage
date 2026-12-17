import { useState, useEffect } from 'react';
import Header from './Header';
import Hero from './Hero';
import { Works } from './Tracks';
import { Services, About, Clients } from './Sections';
import { Booking, Footer } from './Booking';
import {
  TweaksPanel, TweakSection, TweakColor, TweakRadio, TweakSlider, TweakToggle, useTweaks,
} from './tweaks-panel';
import './image-slot.js';

const TWEAK_DEFAULTS = {
  purple: '#774782',
  theme: 'Oscuro',
  decor: 1,
  sakura: true,
};

export default function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [active, setActive] = useState('top');

  // drive --purple + theme from tweaks
  useEffect(() => {
    document.documentElement.style.setProperty('--purple', t.purple);
    document.documentElement.dataset.theme = t.theme === 'Claro' ? 'light' : 'dark';
  }, [t.purple, t.theme]);

  // scroll spy
  useEffect(() => {
    const ids = ['top', 'works', 'services', 'about', 'booking'];
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const nav = (id) => {
    if (id === 'top') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const el = document.getElementById(id);
    if (el) { const y = el.getBoundingClientRect().top + window.scrollY - 60; window.scrollTo({ top: y, behavior: 'smooth' }); }
  };

  const decor = Number(t.decor);

  return (
    <>
      <Header onNav={nav} active={active} />
      <Hero onNav={nav} decor={decor} sakura={t.sakura} />
      <Works decor={decor} />
      <Services decor={decor} />
      <About decor={decor} />
      <Clients />
      <Booking decor={decor} />
      <Footer onNav={nav} />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Color" />
        <TweakColor label="Morado" value={t.purple}
          options={['#774782', '#9B3DAE', '#5538A0', '#B0457A', '#3F6FB0']}
          onChange={(v) => setTweak('purple', v)} />
        <TweakRadio label="Tema" value={t.theme} options={['Oscuro', 'Claro']}
          onChange={(v) => setTweak('theme', v)} />
        <TweakSection label="Decoración japonesa" />
        <TweakSlider label="Intensidad" value={Number(t.decor)} min={0} max={1.5} step={0.1}
          onChange={(v) => setTweak('decor', v)} />
        <TweakToggle label="Pétalos de sakura" value={t.sakura}
          onChange={(v) => setTweak('sakura', v)} />
      </TweaksPanel>
    </>
  );
}
