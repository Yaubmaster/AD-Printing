/* sections.jsx — Steps, Gallery, Pricing, Footer */

function RealWorkScroller({ lang }) {
  // 4 real AD Print posters/products for an auto-scrolling identity strip
  const items = [
    { src: 'assets/work-termos.webp',      label: 'Posada 2024' },
    { src: 'assets/work-hoodie.webp',      label: 'The Drinking Club' },
    { src: 'assets/work-jjk.webp',         label: 'Jujutsu Drop' },
    { src: 'assets/work-serbia-crew.webp', label: 'Serbia Crew' },
    { src: 'assets/serbia-band.webp',      label: 'Serbia Live' },
    { src: 'assets/ref-ig-2.webp',         label: 'Sukuna Drop' },
  ];
  // Duplicate for seamless loop
  const loop = [...items, ...items];

  return (
    <section className="real-work" aria-label="AD Print real work" data-screen-label="01a Real work">
      <div className="real-work-rail">
        <div className="real-work-track">
          {loop.map((it, i) => (
            <div className="real-work-item" key={i}>
              <div className="real-work-img-wrap">
                <img src={it.src} alt={it.label} draggable="false" />
              </div>
              <div className="real-work-label">
                <span className="dot"></span>
                {it.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

window.RealWorkScroller = RealWorkScroller;

function ConsolesPreview({ lang }) {
  return (
    <section className="consoles" id="consoles" data-screen-label="02 Consoles">
      <div className="section-header">
        <div>
          <div className="eyebrow">{t('consoles.eyebrow')}</div>
          <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t('consoles.title').replace(' / ', '<br/>') }} />
        </div>
        <p className="section-kicker">{t('consoles.kicker')}</p>
      </div>

      <div className="consoles-grid">
        <a href="studio.html" className="console-card console-studio" data-cursor="open">
          <div className="console-meta">
            <span className="console-num">/01</span>
            <span className="console-status"><span className="dot"></span>{t('consoles.studio.status')}</span>
          </div>
          <div className="console-visual">
            <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.2" preserveAspectRatio="xMidYMid meet">
              <defs>
                <pattern id="grid-s" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M20 0H0V20" stroke="currentColor" strokeWidth="0.3" opacity="0.4" />
                </pattern>
              </defs>
              <rect x="0" y="0" width="200" height="200" fill="url(#grid-s)" opacity="0.4" />
              <path d="M70 30 L40 40 L50 65 L70 60 V165 H130 V60 L150 65 L160 40 L130 30 L120 35 Q100 45 80 35 Z" fill="rgba(255,61,46,0.06)" stroke="currentColor" strokeWidth="1.5" />
              <rect x="82" y="80" width="36" height="36" fill="var(--accent)" />
              <circle cx="100" cy="98" r="55" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" opacity="0.5" fill="none" />
            </svg>
          </div>
          <div className="console-info">
            <h3 className="console-title">{t('consoles.studio.title')}</h3>
            <p className="console-line">{t('consoles.studio.line')}</p>
            <ul className="console-feats">
              <li>· {t('consoles.studio.f1')}</li>
              <li>· {t('consoles.studio.f2')}</li>
              <li>· {t('consoles.studio.f3')}</li>
            </ul>
          </div>
          <div className="console-cta">
            {t('consoles.studio.cta')}
            <svg width="32" height="14" viewBox="0 0 32 14"><path d="M1 7h28M22 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </a>

        <a href="agent.html" className="console-card console-agent" data-cursor="chat">
          <div className="console-meta">
            <span className="console-num">/02</span>
            <span className="console-status"><span className="dot"></span>{t('consoles.agent.status')}</span>
          </div>
          <div className="console-visual">
            <div className="mini-chat">
              <div className="mini-msg agent">¡Hey! ¿Qué traes en mente?</div>
              <div className="mini-msg user">Necesito hoodies para mi banda</div>
              <div className="mini-msg agent">🤘 Mándame tu logo y armamos algo brutal en 5 min.</div>
              <div className="mini-typing"><span></span><span></span><span></span></div>
            </div>
          </div>
          <div className="console-info">
            <h3 className="console-title">{t('consoles.agent.title')}</h3>
            <p className="console-line">{t('consoles.agent.line')}</p>
            <ul className="console-feats">
              <li>· {t('consoles.agent.f1')}</li>
              <li>· {t('consoles.agent.f2')}</li>
              <li>· {t('consoles.agent.f3')}</li>
            </ul>
          </div>
          <div className="console-cta">
            {t('consoles.agent.cta')}
            <svg width="32" height="14" viewBox="0 0 32 14"><path d="M1 7h28M22 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </a>
      </div>
    </section>
  );
}

window.ConsolesPreview = ConsolesPreview;

function Steps({ lang }) {
  const railRef = React.useRef(null);
  const [live, setLive] = React.useState(0);

  // Detect which step is most in-view to animate
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = parseInt(e.target.dataset.idx);
            setLive(idx);
          }
        });
      },
      { threshold: 0.5, root: railRef.current }
    );
    railRef.current?.querySelectorAll('.step').forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const steps = [
    { n: '01', labelKey: 'steps.1.label', lineKey: 'steps.1.line' },
    { n: '02', labelKey: 'steps.2.label', lineKey: 'steps.2.line' },
    { n: '03', labelKey: 'steps.3.label', lineKey: 'steps.3.line' },
    { n: '04', labelKey: 'steps.4.label', lineKey: 'steps.4.line' },
  ];

  return (
    <section className="steps" id="steps" data-screen-label="04 Steps">
      <div className="section-header">
        <div>
          <div className="eyebrow">{t('steps.eyebrow')}</div>
          <h2 className="section-title">{t('steps.title')}</h2>
        </div>
      </div>
      <div className="steps-rail" ref={railRef}>
        {steps.map((s, i) => (
          <div key={i} className={`step ${live >= i ? 'live' : ''}`} data-idx={i}>
            <span className="step-num">{s.n}</span>
            <div className="step-label">{t(s.labelKey)}</div>
            <div className="step-line">{t(s.lineKey)}</div>
            {i < 3 && (
              <svg className="step-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Gallery({ lang }) {
  const [filter, setFilter] = React.useState('all');
  const filters = [
    { id: 'all', key: 'gallery.filter.all' },
    { id: 'corp', key: 'gallery.filter.corp' },
    { id: 'event', key: 'gallery.filter.event' },
    { id: 'band', key: 'gallery.filter.band' },
    { id: 'personal', key: 'gallery.filter.personal' },
  ];

  // Each work pre-loaded with a real AD Print image (image-slot src),
  // so users can still drag in their own photos to replace.
  const works = [
    { id: 'serbia',   client: 'Serbia Crew',     kind: 'band',     tag: 'BANDA',     col: 'span 5', row: 'span 5', src: 'assets/serbia-band.webp' },
    { id: 'jjk',      client: 'Jujutsu Drop',    kind: 'personal', tag: 'PERSONAL',  col: 'span 4', row: 'span 5', src: 'assets/work-jjk.webp' },
    { id: 'drinking', client: 'The Drinking Club', kind: 'event', tag: 'EVENTO',    col: 'span 3', row: 'span 5', src: 'assets/work-hoodie.webp' },
    { id: 'serbiacrew', client: 'Fábrica Serbia',  kind: 'band',  tag: 'BANDA',    col: 'span 4', row: 'span 4', src: 'assets/work-serbia-crew.webp' },
    { id: 'termos',   client: 'Posada 2024',     kind: 'event',    tag: 'EVENTO',    col: 'span 4', row: 'span 4', src: 'assets/work-termos.webp' },
    { id: 'shanks',   client: 'One Piece Drop',  kind: 'personal', tag: 'PERSONAL',  col: 'span 4', row: 'span 4', src: 'assets/ref-ig-2.webp' },
    { id: 'lifes',    client: "Life's Better",   kind: 'personal', tag: 'PERSONAL',  col: 'span 4', row: 'span 3' },
    { id: 'calavera', client: 'Estudio Calavera',kind: 'corp',     tag: 'EMPRESA',   col: 'span 4', row: 'span 3' },
    { id: 'saucillo', client: 'Saucillo',        kind: 'corp',     tag: 'EMPRESA',   col: 'span 4', row: 'span 3' },
  ];

  const visible = filter === 'all' ? works : works.filter(w => w.kind === filter);

  // Scroll-reveal: each work fades + lifts in when entering viewport
  const gridRef = React.useRef(null);
  React.useEffect(() => {
    if (!gridRef.current) return;
    const items = gridRef.current.querySelectorAll('.work');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [filter]);

  return (
    <section className="gallery" id="works" data-screen-label="05 Works">
      <div className="section-header">
        <div>
          <div className="eyebrow">{t('gallery.eyebrow')}</div>
          <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t('gallery.title').replace(' / ', '<br/>') }} />
        </div>
        <p className="section-kicker">{t('gallery.kicker')}</p>
      </div>

      <div className="gallery-filters">
        {filters.map(f => (
          <button
            key={f.id}
            className={`filter-chip ${filter === f.id ? 'active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {t(f.key)}
          </button>
        ))}
      </div>

      <div className="gallery-grid" ref={gridRef}>
        {visible.map((w, i) => (
          <div
            key={w.id}
            className="work"
            style={{ gridColumn: w.col, gridRow: w.row, transitionDelay: `${i * 0.05}s` }}
            data-cursor="case"
            dangerouslySetInnerHTML={{
              __html: `
                <image-slot id="work-${w.id}" shape="rect"${w.src ? ` src="${w.src}"` : ''} placeholder="${w.client}"></image-slot>
                <div class="work-tag">${w.tag}</div>
                <div class="work-overlay">
                  <div class="work-kind">${t('gallery.cursor')} →</div>
                  <div class="work-client">${w.client}</div>
                </div>
              `
            }}
          />
        ))}
      </div>
    </section>
  );
}

function Pricing({ lang }) {
  const tiers = [
    {
      id: 'startup', amount: 280, qtyKey: 'pricing.startup.qty', nameKey: 'pricing.startup.name', ctaKey: 'pricing.startup.cta',
      features: ['pricing.f.1', 'pricing.f.2', 'pricing.f.3', 'pricing.f.4'],
    },
    {
      id: 'brand', amount: 195, qtyKey: 'pricing.brand.qty', nameKey: 'pricing.brand.name', ctaKey: 'pricing.brand.cta', featured: true, badgeKey: 'pricing.brand.badge',
      features: ['pricing.f.1', 'pricing.f.2', 'pricing.f.5', 'pricing.f.6', 'pricing.f.4'],
    },
    {
      id: 'scale', amount: 140, qtyKey: 'pricing.scale.qty', nameKey: 'pricing.scale.name', ctaKey: 'pricing.scale.cta',
      features: ['pricing.f.7', 'pricing.f.8', 'pricing.f.9', 'pricing.f.5'],
    },
  ];

  return (
    <section className="pricing" id="pricing" data-screen-label="06 Pricing">
      <div className="section-header">
        <div>
          <div className="eyebrow">{t('pricing.eyebrow')}</div>
          <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t('pricing.title').replace(' / ', '<br/>') }} />
        </div>
        <p className="section-kicker">{t('pricing.kicker')}</p>
      </div>

      <div className="pricing-grid">
        {tiers.map((tier) => (
          <div key={tier.id} className={`price-card ${tier.featured ? 'featured' : ''}`}>
            {tier.badgeKey && <span className="price-badge">{t(tier.badgeKey)}</span>}
            <div className="price-name">{t(tier.nameKey)}</div>
            <div className="price-amount"><sup>$</sup>{tier.amount}<span style={{ fontSize: 18, opacity: 0.6, marginLeft: 6 }}>MXN</span></div>
            <div className="price-meta">/ pieza · {t(tier.qtyKey)}</div>
            <ul className="price-list">
              {tier.features.map(f => <li key={f}>{t(f)}</li>)}
            </ul>
            <a
              className={`btn ${tier.featured ? 'btn-ghost' : 'btn-primary'}`}
              style={tier.featured ? { borderColor: 'rgba(255,255,255,0.4)', color: 'var(--fg)' } : {}}
              href="agent.html"
            >
              {t(tier.ctaKey)}
              <svg className="btn-arrow" width="14" height="14" viewBox="0 0 14 14"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer({ lang }) {
  return (
    <footer className="footer" data-screen-label="07 Footer">
      <div className="footer-top">
        <div className="footer-col">
          <h4>{t('footer.newsletter')}</h4>
          <div className="footer-newsletter">
            <input type="email" placeholder={t('footer.newsletter.placeholder')} />
          </div>
          <p style={{ marginTop: 16, fontSize: 12, color: 'var(--fg-dim)', maxWidth: 280, lineHeight: 1.5 }}>
            Drops, beneficios y avisos cuando abrimos producción a nuevos clientes.
          </p>
        </div>
        <div className="footer-col">
          <h4>{t('footer.studio')}</h4>
          <ul>
            <li><a href="#hero">Home</a></li>
            <li><a href="#studio">{t('nav.studio')}</a></li>
            <li><a href="#agent">{t('nav.agent')}</a></li>
            <li><a href="#works">{t('nav.works')}</a></li>
            <li><a href="#pricing">{t('nav.pricing')}</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>{t('footer.contact')}</h4>
          <ul>
            <li><a href="#">WhatsApp · +52 81 1778 4357</a></li>
            <li><a href="#">hola@adprinting.mx</a></li>
            <li><a href="#">@adprinting_</a></li>
            <li><a href="#">Monterrey, NL</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>{t('footer.legal')}</h4>
          <ul>
            <li><a href="#">Términos</a></li>
            <li><a href="#">Privacidad</a></li>
            <li><a href="#">Producción ética</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-brutal" aria-hidden="true">
        <span>AD</span><span className="dot">·</span><span>PRINT</span>
      </div>

      <div className="footer-bottom">
        <span>{t('footer.rights')}</span>
        <span>{t('footer.poweredby')}</span>
      </div>
    </footer>
  );
}

function Marquee({ lang }) {
  const text = t('marquee');
  return (
    <div className="marquee">
      <div className="marquee-track">
        <div className="marquee-item">{text}</div>
        <div className="marquee-item">{text}</div>
        <div className="marquee-item">{text}</div>
        <div className="marquee-item">{text}</div>
      </div>
    </div>
  );
}

window.Steps = Steps;
window.Gallery = Gallery;
window.Pricing = Pricing;
window.Footer = Footer;
window.Marquee = Marquee;
