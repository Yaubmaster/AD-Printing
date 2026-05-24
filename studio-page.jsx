/* studio-page.jsx — Studio standalone page with design tips sidebar */

function StudioPageNav({ lang, setLang }) {
  return (
    <nav className="page-nav">
      <div className="page-nav-left">
        <a href="index.html" className="page-back" data-cursor="back">
          <svg width="14" height="14" viewBox="0 0 14 14"><path d="M11 7H3M7 3L3 7l4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          AD<span style={{ opacity: 0.4, margin: '0 4px' }}>·</span>PRINT
        </a>
        <span className="page-title" style={{ borderLeft: '1px solid var(--line)', paddingLeft: 16 }}>
          <span className="dot"></span>
          {t('nav.studio')}
        </span>
      </div>
      <div className="page-nav-right">
        <a href="agent.html" className="nav-link" data-cursor="chat" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          {t('nav.agent')} →
        </a>
        <div className="lang-toggle">
          <button className={lang === 'es' ? 'active' : ''} onClick={() => setLang('es')}>ES</button>
          <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
        </div>
      </div>
    </nav>
  );
}

function StudioTips({ lang }) {
  const tips = lang === 'es' ? [
    { icon: '📐', title: 'Placement corporativo', text: 'Logo pecho izquierdo, 8-10cm. El clásico que nunca falla para uniformes y eventos.' },
    { icon: '🎨', title: 'Contraste es clave', text: 'Logo claro en prenda oscura (o viceversa). El DTF imprime cualquier color, aprovéchalo.' },
    { icon: '📏', title: 'Tamaño ideal', text: 'Promocional: 25-40%. Espalda completa: 60-80%. Manga: 10-15%. Ajusta con el slider.' },
    { icon: '🔄', title: 'Frente y espalda', text: 'Usa el toggle de vista para diseñar ambos lados. El precio por pieza incluye un lado; el segundo tiene costo extra.' },
    { icon: '📦', title: 'Sin mínimos', text: 'Desde 1 pieza. El mejor precio arranca a partir de 50+. Usa el slider de cantidad para ver opciones.' },
    { icon: '🖼️', title: 'Formato de logo', text: 'PNG con fondo transparente da el mejor resultado. SVG también funciona. Evita JPG con fondo blanco.' },
  ] : [
    { icon: '📐', title: 'Corporate placement', text: 'Left chest logo, 8-10cm. The classic that never fails for uniforms and events.' },
    { icon: '🎨', title: 'Contrast is key', text: 'Light logo on dark garment (or vice versa). DTF prints any color — use it.' },
    { icon: '📏', title: 'Ideal sizing', text: 'Promo: 25-40%. Full back: 60-80%. Sleeve: 10-15%. Adjust with the slider.' },
    { icon: '🔄', title: 'Front & back', text: 'Use the view toggle to design both sides. Per-piece price includes one side; second side is extra.' },
    { icon: '📦', title: 'No minimums', text: 'From 1 piece. Best pricing kicks in at 50+. Use the quantity slider to explore options.' },
    { icon: '🖼️', title: 'Logo format', text: 'PNG with transparent background gives the best result. SVG also works. Avoid JPG with white background.' },
  ];

  return (
    <aside className="studio-ai">
      <div className="studio-ai-header">
        <div className="studio-ai-avatar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
        </div>
        <div>
          <div className="studio-ai-title">{lang === 'es' ? 'Guía de diseño' : 'Design Guide'}</div>
          <div className="studio-ai-sub">{lang === 'es' ? 'TIPS DTF' : 'DTF TIPS'}</div>
        </div>
      </div>

      <div className="studio-ai-body" style={{ padding: '16px 0' }}>
        {tips.map((tip, i) => (
          <div key={i} className="studio-tip">
            <div className="studio-tip-icon">{tip.icon}</div>
            <div className="studio-tip-content">
              <div className="studio-tip-title">{tip.title}</div>
              <div className="studio-tip-text">{tip.text}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="studio-ai-input" style={{ flexDirection: 'column', gap: 8 }}>
        <a
          href="agent.html"
          className="btn btn-primary"
          style={{ width: '100%', justifyContent: 'center', fontSize: 13 }}
        >
          {lang === 'es' ? 'Asesoría con AD Agent' : 'Get advice from AD Agent'}
          <svg className="btn-arrow" width="14" height="14" viewBox="0 0 14 14"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </a>
      </div>
    </aside>
  );
}

function StudioPage() {
  const [lang, setLang] = React.useState('es');
  const [tweaks, setTweak] = window.useTweaks(window.TWEAK_DEFAULTS || {
    accent: '#FF3D2E',
    accent2: '#F5FF3D',
    density: 1,
    heroMode: '3d',
  });

  React.useEffect(() => {
    window.__lang = lang;
    document.documentElement.lang = lang;
  }, [lang]);

  React.useEffect(() => {
    document.documentElement.style.setProperty('--accent', tweaks.accent);
    document.documentElement.style.setProperty('--accent-2', tweaks.accent2);
  }, [tweaks]);

  return (
    <div className="page-shell">
      <StudioPageNav lang={lang} setLang={setLang} />
      <div className="studio-page-shell">
        <Studio lang={lang} embed="page" />
        <StudioTips lang={lang} />
      </div>
    </div>
  );
}

window.StudioPage = StudioPage;

function mountStudio() {
  if (!window.Studio || !window.useTweaks) {
    setTimeout(mountStudio, 30);
    return;
  }
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(<StudioPage />);
}
mountStudio();
