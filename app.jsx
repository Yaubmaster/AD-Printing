/* app.jsx — AD Print main app */

const { useState, useEffect, useRef } = React;

// Cursor
function Cursor() {
  const cursorRef = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(max-width: 900px)').matches) return;
    const c = cursorRef.current;
    if (!c) return;

    let mx = 0, my = 0, cx = 0, cy = 0;
    const move = (e) => { mx = e.clientX; my = e.clientY; };
    window.addEventListener('mousemove', move);

    let raf;
    const loop = () => {
      cx += (mx - cx) * 0.25;
      cy += (my - cy) * 0.25;
      c.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // Hover expand on clickables
    const enter = (e) => {
      const target = e.target.closest('button, a, [data-cursor], .swatch, .preset-card, .filter-chip, .work, .quick-reply, label.dropzone, .lang-toggle button');
      if (target) {
        c.classList.add('expanded');
        const label = target.dataset.cursor;
        if (label) {
          c.classList.add('label');
          c.dataset.label = label;
        } else {
          c.classList.remove('label');
        }
      }
    };
    const leave = (e) => {
      const target = e.target.closest('button, a, [data-cursor], .swatch, .preset-card, .filter-chip, .work, .quick-reply, label.dropzone, .lang-toggle button');
      if (target && !e.relatedTarget?.closest('button, a, [data-cursor], .swatch, .preset-card, .filter-chip, .work, .quick-reply, label.dropzone, .lang-toggle button')) {
        c.classList.remove('expanded', 'label');
      }
    };
    document.addEventListener('mouseover', enter);
    document.addEventListener('mouseout', leave);

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', enter);
      document.removeEventListener('mouseout', leave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={cursorRef} className="cursor" />;
}

// Nav
function Nav({ lang, setLang }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <nav className="nav">
        <a href="#hero" className="nav-logo">
          AD<span className="dot" />PRINT
        </a>
        <div className="nav-links">
          <a href="studio.html" className="nav-link">{t('nav.studio')}</a>
          <a href="agent.html" className="nav-link">{t('nav.agent')}</a>
          <a href="#works" className="nav-link">{t('nav.works')}</a>
          <a href="#pricing" className="nav-link">{t('nav.pricing')}</a>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="lang-toggle">
            <button className={lang === 'es' ? 'active' : ''} onClick={() => setLang('es')}>ES</button>
            <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
          </div>
          <button className="nav-burger" onClick={() => setMenuOpen(true)} aria-label="Menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </nav>
      <div className={`nav-mobile-menu ${menuOpen ? 'open' : ''}`}>
        <button className="close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
        <a href="studio.html" onClick={() => setMenuOpen(false)}>{t('nav.studio')}</a>
        <a href="agent.html" onClick={() => setMenuOpen(false)}>{t('nav.agent')}</a>
        <a href="#works" onClick={() => setMenuOpen(false)}>{t('nav.works')}</a>
        <a href="#pricing" onClick={() => setMenuOpen(false)}>{t('nav.pricing')}</a>
        <div className="menu-foot">
          <span>MONTERREY, NL</span>
          <span>+52 81 1778 4357</span>
        </div>
      </div>
    </>
  );
}

// Tweaks defaults (persisted)
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#FF3D2E",
  "accent2": "#F5FF3D",
  "density": 1,
  "heroMode": "3d"
}/*EDITMODE-END*/;

const ACCENT_PALETTES = [
  ['#FF3D2E', '#F5FF3D'],   // rojo + amarillo (default)
  ['#F5FF3D', '#FF3D2E'],   // amarillo primario
  ['#B8FF1F', '#1E3FFF'],   // verde + azul
  ['#1E3FFF', '#F5FF3D'],   // azul + amarillo
  ['#FF6B00', '#FAFAF7'],   // naranja DTF + hueso
];

function App() {
  const [lang, setLang] = useState('es');
  const [tweaks, setTweak] = window.useTweaks(TWEAK_DEFAULTS);

  // Apply tweaks to root
  useEffect(() => {
    window.__lang = lang;
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', tweaks.accent);
    document.documentElement.style.setProperty('--accent-2', tweaks.accent2);
    document.documentElement.style.setProperty('--density', tweaks.density);
  }, [tweaks]);

  // Loader removal
  useEffect(() => {
    const loader = document.getElementById('loader');
    if (!loader) return;
    setTimeout(() => loader.classList.add('splash'), 1300);
    setTimeout(() => loader.classList.add('gone'), 1900);
    setTimeout(() => { if (loader.parentNode) loader.parentNode.removeChild(loader); }, 3200);
  }, []);

  return (
    <>
      <Nav lang={lang} setLang={setLang} />

      <Hero lang={lang} heroMode={tweaks.heroMode} onOpenAgent={() => {
        window.location.href = 'agent.html';
      }} />

      <Marquee lang={lang} />

      <RealWorkScroller lang={lang} />

      <ConsolesPreview lang={lang} />

      <Steps lang={lang} />

      <Gallery lang={lang} />

      <Pricing lang={lang} />

      <Footer lang={lang} />

      <Tweaks tweaks={tweaks} setTweak={setTweak} />
    </>
  );
}

function Tweaks({ tweaks, setTweak }) {
  const { TweaksPanel, TweakSection, TweakColor, TweakSlider, TweakRadio } = window;
  return (
    <TweaksPanel title="Tweaks · AD Print">
      <TweakSection label="Acento" />
      <TweakColor
        label="Principal"
        value={tweaks.accent}
        onChange={(v) => setTweak('accent', v)}
        options={['#FF3D2E', '#F5FF3D', '#B8FF1F', '#1E3FFF', '#FF6B00']}
      />
      <TweakColor
        label="Secundario"
        value={tweaks.accent2}
        onChange={(v) => setTweak('accent2', v)}
        options={['#F5FF3D', '#FF3D2E', '#FAFAF7', '#B8FF1F', '#1E3FFF']}
      />
      <TweakSection label="Densidad" />
      <TweakSlider
        label="Espaciado"
        min={0.55} max={1.4} step={0.05}
        value={tweaks.density}
        onChange={(v) => setTweak('density', v)}
      />
      <TweakSection label="Hero" />
      <TweakRadio
        label="Modo"
        value={tweaks.heroMode}
        options={[
          { value: '3d', label: '3D' },
          { value: 'type-only', label: 'Solo type' },
        ]}
        onChange={(v) => setTweak('heroMode', v)}
      />
    </TweaksPanel>
  );
}

// Wait for everything to be ready
function mount() {
  if (!window.Hero || !window.ConsolesPreview || !window.RealWorkScroller || !window.Steps || !window.Gallery || !window.Pricing || !window.Footer || !window.TweaksPanel || !window.useTweaks) {
    setTimeout(mount, 30);
    return;
  }
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(<App />);
}
mount();
