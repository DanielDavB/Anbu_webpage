// i18n.jsx — minimal ES/EN language layer. Spanish is the default.
import React from 'react';

const DICT = {
  es: {
    nav: { works: 'OBRAS', services: 'SERVICIOS', about: 'ESTUDIO', booking: 'AGENDA', cta: 'RESERVAR ESTUDIO', menu: 'Menú' },
    hero: {
      eyebrow: 'ESTUDIO DE PRODUCCIÓN MUSICAL',
      h1a: 'PRODUCCIÓN', h1b: 'EN LA ', h1c: 'SOMBRA',
      sub: 'En ANBU Studio te ayudamos a darle vida a tu música: aterrizamos tus ideas y les damos un aire fresco, con un sonido propio del primer beat al master final.',
      ctaCatalog: 'ESCUCHAR EL CATÁLOGO', ctaBook: 'AGENDAR SESIÓN →',
    },
    works: {
      eyebrow: 'CATÁLOGO SELECCIONADO', title: 'OBRAS',
      lede: 'Trabajos producidos, mezclados y masterizados por Anbu — del metal al corrido. Dale play.',
      featuredLabel: 'METAL / ROCK · VIDEO OFICIAL', featured: 'DESTACADO',
      raLabel: 'VIDEOCLIP · RUTA ALTERNA', raTag: 'VIDEOS MUSICALES',
      raText: 'También grabamos tu videoclip gracias a nuestros partners de Ruta Alterna. Un ejemplo de su trabajo:',
      track: 'TEMA', tracks: 'TEMAS',
      genres: { metal: 'METAL / ROCK', rockpop: 'ROCK POP', pop: 'POP', numetal: 'NU METAL', hiphop: 'HIP HOP', ballads: 'BALADAS', bachata: 'BACHATA', corridos: 'CORRIDOS' },
    },
    services: {
      eyebrow: 'QUÉ HACEMOS', title: 'SERVICIOS',
      lede: 'Cinco disciplinas, un estándar. Trabajamos por proyecto o por horas de estudio.',
      items: [
        { t: 'PRODUCCIÓN', d: 'Beats, arreglos y composición desde cero. Construimos la identidad sonora de tu track, género a género.', tags: ['Beatmaking', 'Arreglos', 'Topline'] },
        { t: 'MEZCLA', d: 'Balance, profundidad y espacio. Cada elemento en su lugar — punch en los graves, aire en los agudos.', tags: ['Stereo', 'Vocal Chain', 'Stems'] },
        { t: 'MASTERING', d: 'El pulido final, listo para DSP. Volumen competitivo sin sacrificar dinámica ni carácter.', tags: ['Loudness', 'DDP', 'Vinyl-ready'] },
        { t: 'GHOSTWRITING', d: 'Servicio de composición a la medida. Letras, melodías y toplines escritas para tu proyecto — tu nombre al frente, el nuestro en la sombra.', tags: ['Letra', 'Topline', 'Melodía'] },
        { t: 'VIDEOCLIPS', d: 'Grabación de videos musicales de la mano de nuestros partners de Ruta Alterna. Del audio a la imagen, con la misma identidad de tu track.', tags: ['Videoclip', 'Ruta Alterna', 'Dirección'] },
      ],
    },
    about: {
      eyebrow: 'EL ESTUDIO', title1: 'SEÑAL,', title2: 'NO RUIDO.',
      p1: 'Anbu es un estudio de producción enfocado en una sola cosa: records que se sienten. Trabajamos en la sombra para que el artista brille al frente.',
      p2: 'Monitoreo de referencia, outboard analógico selecto y una cadena digital afinada. Sin plantillas. Cada proyecto se mezcla para su propia intención.',
      photoAlt: 'Productores de ANBU',
      stats: [['ANÁLOGO', 'OUTBOARD'], ['REFERENCE', 'MONITORING'], ['ATMOS', 'READY']],
    },
    clients: { eyebrow: 'ARTISTAS & SELLOS' },
    booking: {
      eyebrow: 'AGENDA TU SESIÓN', title1: 'HABLEMOS', title2: 'DEL ', title3: 'RECORD',
      lede: 'Cuéntanos del proyecto. Respondemos en menos de 24 horas con disponibilidad y presupuesto.',
      studio: 'Durango · Remoto',
      types: { prod: 'PRODUCCIÓN', mix: 'MEZCLA', master: 'MASTERING', vocal: 'VOCAL', video: 'VIDEOCLIP' },
      fType: 'TIPO DE PROYECTO', fArtist: 'ARTISTA / SELLO', fEmail: 'EMAIL',
      fRef: 'LINK DE REFERENCIA (OPCIONAL)', fRefPh: 'spotify / soundcloud / youtube', fMsg: 'CUÉNTANOS DEL PROYECTO',
      submit: 'ENVIAR SOLICITUD →', sending: 'ENVIANDO…',
      okTitle: 'SOLICITUD RECIBIDA', okText: 'Te contactamos en menos de 24 horas.',
      errRequired: 'Completa artista, email válido y la descripción del proyecto.',
      errSend: 'No se pudo enviar. Intenta de nuevo o escríbenos por correo.',
    },
    footer: {
      blurb: 'Estudio de producción musical. Señal, no ruido — desde la sombra.',
      navigate: 'NAVEGAR', social: 'SOCIAL', designed: 'DISEÑADO EN LA OSCURIDAD',
    },
  },
  en: {
    nav: { works: 'WORKS', services: 'SERVICES', about: 'STUDIO', booking: 'BOOKING', cta: 'BOOK THE STUDIO', menu: 'Menu' },
    hero: {
      eyebrow: 'MUSIC PRODUCTION STUDIO',
      h1a: 'PRODUCTION', h1b: 'IN THE ', h1c: 'SHADOWS',
      sub: 'At ANBU Studio we help bring your music to life: we ground your ideas and give them a fresh edge, with a sound of your own from the first beat to the final master.',
      ctaCatalog: 'LISTEN TO THE CATALOG', ctaBook: 'BOOK A SESSION →',
    },
    works: {
      eyebrow: 'SELECTED CATALOG', title: 'WORKS',
      lede: 'Work produced, mixed and mastered by Anbu — from metal to corridos. Hit play.',
      featuredLabel: 'METAL / ROCK · OFFICIAL VIDEO', featured: 'FEATURED',
      raLabel: 'MUSIC VIDEO · RUTA ALTERNA', raTag: 'MUSIC VIDEOS',
      raText: 'We also shoot your music video thanks to our partners at Ruta Alterna. An example of their work:',
      track: 'TRACK', tracks: 'TRACKS',
      genres: { metal: 'METAL / ROCK', rockpop: 'ROCK POP', pop: 'POP', numetal: 'NU METAL', hiphop: 'HIP HOP', ballads: 'BALLADS', bachata: 'BACHATA', corridos: 'CORRIDOS' },
    },
    services: {
      eyebrow: 'WHAT WE DO', title: 'SERVICES',
      lede: 'Five disciplines, one standard. We work per project or by studio hours.',
      items: [
        { t: 'PRODUCTION', d: 'Beats, arrangements and songwriting from scratch. We build the sonic identity of your track, genre by genre.', tags: ['Beatmaking', 'Arrangements', 'Topline'] },
        { t: 'MIXING', d: 'Balance, depth and space. Every element in its place — punch in the lows, air in the highs.', tags: ['Stereo', 'Vocal Chain', 'Stems'] },
        { t: 'MASTERING', d: 'The final polish, ready for streaming. Competitive loudness without sacrificing dynamics or character.', tags: ['Loudness', 'DDP', 'Vinyl-ready'] },
        { t: 'GHOSTWRITING', d: 'Custom songwriting service. Lyrics, melodies and toplines written for your project — your name up front, ours in the shadows.', tags: ['Lyrics', 'Topline', 'Melody'] },
        { t: 'MUSIC VIDEOS', d: 'Music video shoots together with our partners at Ruta Alterna. From audio to image, with the same identity as your track.', tags: ['Music video', 'Ruta Alterna', 'Direction'] },
      ],
    },
    about: {
      eyebrow: 'THE STUDIO', title1: 'SIGNAL,', title2: 'NOT NOISE.',
      p1: 'Anbu is a production studio focused on one thing: records you can feel. We work in the shadows so the artist can shine up front.',
      p2: 'Reference monitoring, select analog outboard and a tuned digital chain. No templates. Every project is mixed for its own intent.',
      photoAlt: 'ANBU producers',
      stats: [['ANALOG', 'OUTBOARD'], ['REFERENCE', 'MONITORING'], ['ATMOS', 'READY']],
    },
    clients: { eyebrow: 'ARTISTS & LABELS' },
    booking: {
      eyebrow: 'BOOK YOUR SESSION', title1: "LET'S TALK", title2: 'ABOUT THE ', title3: 'RECORD',
      lede: 'Tell us about your project. We reply within 24 hours with availability and a quote.',
      studio: 'Durango · Remote',
      types: { prod: 'PRODUCTION', mix: 'MIXING', master: 'MASTERING', vocal: 'VOCAL', video: 'MUSIC VIDEO' },
      fType: 'PROJECT TYPE', fArtist: 'ARTIST / LABEL', fEmail: 'EMAIL',
      fRef: 'REFERENCE LINK (OPTIONAL)', fRefPh: 'spotify / soundcloud / youtube', fMsg: 'TELL US ABOUT THE PROJECT',
      submit: 'SEND REQUEST →', sending: 'SENDING…',
      okTitle: 'REQUEST RECEIVED', okText: "We'll get back to you within 24 hours.",
      errRequired: 'Please fill in artist, a valid email and the project description.',
      errSend: "Couldn't send. Please try again or email us directly.",
    },
    footer: {
      blurb: 'Music production studio. Signal, not noise — from the shadows.',
      navigate: 'NAVIGATE', social: 'SOCIAL', designed: 'DESIGNED IN THE DARK',
    },
  },
};

const LangContext = React.createContext({ lang: 'es', setLang: () => {}, t: (k) => k });

const lookup = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);

function initialLang() {
  try {
    const saved = localStorage.getItem('anbu-lang');
    if (saved === 'es' || saved === 'en') return saved;
  } catch (e) { /* ignore */ }
  return 'es'; // Spanish by default
}

export function LangProvider({ children }) {
  const [lang, setLangState] = React.useState(initialLang);
  React.useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = React.useCallback((l) => {
    setLangState(l);
    try { localStorage.setItem('anbu-lang', l); } catch (e) { /* ignore */ }
  }, []);
  const t = React.useCallback((key) => {
    const v = lookup(DICT[lang], key);
    return v !== undefined ? v : lookup(DICT.es, key);
  }, [lang]);
  const value = React.useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => React.useContext(LangContext);

// ES | EN toggle
export function LangSwitch({ style }) {
  const { lang, setLang } = useLang();
  const btn = (l) => ({
    fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', cursor: 'pointer',
    background: 'transparent', border: 'none', padding: '6px 4px',
    color: lang === l ? 'var(--purple-light)' : 'var(--gray-6)', fontWeight: lang === l ? 700 : 400,
  });
  return (
    <div role="group" aria-label="Language" style={{ display: 'inline-flex', alignItems: 'center', gap: 2, ...style }}>
      <button type="button" style={btn('es')} aria-pressed={lang === 'es'} onClick={() => setLang('es')}>ES</button>
      <span style={{ color: 'var(--gray-4)', fontSize: 11 }}>|</span>
      <button type="button" style={btn('en')} aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
    </div>
  );
}
