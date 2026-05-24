/* studio.jsx — Image-based AD Print Studio (real mockups) */

const WHATSAPP_NUM = '5218117784357';

const STUDIO_COLORS = [
  { hex: '#FAFAF7', id: 'white', name: 'Bone' },
  { hex: '#0A0A0A', id: 'black', name: 'Black' },
];

const STUDIO_PRODUCTS = [
  { id: 'tee',     accent: '#FF6B00', hasImages: true,  hasBack: true },
  { id: 'longtee', accent: '#FF3D2E', hasImages: true,  hasBack: true },
  { id: 'hoodie',  accent: '#B8FF1F', hasImages: false, hasBack: false },
  { id: 'cap',     accent: '#F5FF3D', hasImages: false, hasBack: false },
  { id: 'flask',   accent: '#1E3FFF', hasImages: false, hasBack: false },
];

const PLACEMENT_PRESETS = {
  tee: {
    front: {
      corp:    { x: 38, y: 36, s: 0.16 },
      promo:   { x: 50, y: 48, s: 0.38 },
      event:   { x: 50, y: 50, s: 0.70 },
      premium: { x: 22, y: 42, s: 0.12 },
    },
    back: {
      corp:    { x: 50, y: 26, s: 0.20 },
      promo:   { x: 50, y: 45, s: 0.45 },
      event:   { x: 50, y: 50, s: 0.72 },
      premium: { x: 78, y: 42, s: 0.12 },
    },
  },
  longtee: {
    front: {
      corp:    { x: 40, y: 32, s: 0.14 },
      promo:   { x: 50, y: 44, s: 0.34 },
      event:   { x: 50, y: 50, s: 0.60 },
      premium: { x: 18, y: 70, s: 0.10 },
    },
    back: {
      corp:    { x: 50, y: 22, s: 0.18 },
      promo:   { x: 50, y: 42, s: 0.40 },
      event:   { x: 50, y: 50, s: 0.65 },
      premium: { x: 82, y: 70, s: 0.10 },
    },
  },
};

const PRESET_NAMES = {
  es: { corp: 'Corporativo', promo: 'Promocional', event: 'Evento', premium: 'Premium' },
  en: { corp: 'Corporate', promo: 'Promo', event: 'Event', premium: 'Premium' },
};

const PRODUCT_NAMES = {
  es: { tee: 'Playera', longtee: 'Manga larga', hoodie: 'Hoodie', cap: 'Gorra', flask: 'Termo' },
  en: { tee: 'Tee', longtee: 'Long sleeve', hoodie: 'Hoodie', cap: 'Cap', flask: 'Flask' },
};

const COLOR_NAMES = {
  white: { es: 'Blanco', en: 'White' },
  black: { es: 'Negro', en: 'Black' },
};

function ProductIcon({ id }) {
  if (id === 'tee') return (
    <svg className="tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 4 L4 7 L7 10 L8 9 V20 H16 V9 L17 10 L20 7 L16 4 L14 5 Q12 6.5 10 5 Z" />
    </svg>
  );
  if (id === 'longtee') return (
    <svg className="tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 4 L2 8 L4 18 L7 17 V20 H17 V17 L20 18 L22 8 L16 4 L14 5 Q12 6.5 10 5 Z" />
    </svg>
  );
  if (id === 'cap') return (
    <svg className="tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 15 Q12 6 20 15 M3 17 H21" />
    </svg>
  );
  if (id === 'hoodie') return (
    <svg className="tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 5 Q12 3 16 5 L19 8 L17 11 V20 H7 V11 L5 8 Z M9 5 Q12 9 15 5" />
    </svg>
  );
  if (id === 'flask') return (
    <svg className="tab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M10 3 H14 V5 H10 Z M9 5 H15 L16 20 H8 Z" />
    </svg>
  );
  return null;
}

function PresetThumb({ kind, view }) {
  const isBack = view === 'back';
  let placement;
  if (kind === 'corp') {
    placement = isBack
      ? <rect x="48" y="34" width="20" height="9" fill="var(--accent)" />
      : <rect x="38" y="42" width="10" height="10" fill="var(--accent)" />;
  } else if (kind === 'promo') {
    placement = <rect x="42" y="44" width="32" height="22" fill="var(--accent)" />;
  } else if (kind === 'event') {
    placement = <rect x="30" y="32" width="56" height="42" fill="var(--accent)" />;
  } else if (kind === 'premium') {
    placement = isBack
      ? <rect x="90" y="42" width="10" height="22" fill="var(--accent)" />
      : <rect x="14" y="42" width="10" height="22" fill="var(--accent)" />;
  }

  return (
    <svg viewBox="0 0 116 90" preserveAspectRatio="xMidYMid meet">
      <path
        d="M20 22 L8 28 L14 38 L20 32 V82 H96 V32 L102 38 L108 28 L96 22 L84 26 Q58 34 32 26 Z"
        fill="var(--bg-4)"
        stroke="var(--line-strong)"
      />
      {placement}
    </svg>
  );
}

function Studio({ lang, embed }) {
  const [product, setProduct] = React.useState('tee');
  const [view, setView] = React.useState('front');
  const [colorId, setColorId] = React.useState('white');
  const [preset, setPreset] = React.useState('promo');
  const [pos, setPos] = React.useState({ x: 50, y: 48 });
  const [size, setSize] = React.useState(0.38);
  const [logoSrc, setLogoSrc] = React.useState('assets/logo-adprint.png');
  const [logoName, setLogoName] = React.useState('logo-adprint.png');
  const [logoIsAdLogo, setLogoIsAdLogo] = React.useState(true);
  const [dragOver, setDragOver] = React.useState(false);
  const [qty, setQty] = React.useState(20);
  const [draggingLogo, setDraggingLogo] = React.useState(false);
  const [showCheckout, setShowCheckout] = React.useState(false);

  const stageRef = React.useRef(null);

  const activeProduct = STUDIO_PRODUCTS.find(p => p.id === product);
  const hasImages = activeProduct?.hasImages;
  const hasBack = activeProduct?.hasBack;
  const tabAccent = activeProduct?.accent || 'var(--accent)';

  React.useEffect(() => {
    const productPresets = PLACEMENT_PRESETS[product];
    if (!productPresets) return;
    const viewPresets = productPresets[view];
    if (!viewPresets) return;
    const p = viewPresets[preset];
    if (!p) return;
    setPos({ x: p.x, y: p.y });
    setSize(p.s);
  }, [preset, product, view]);

  React.useEffect(() => {
    if (!hasBack && view === 'back') setView('front');
  }, [product, hasBack, view]);

  const onFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setLogoSrc(e.target.result);
      setLogoIsAdLogo(false);
    };
    reader.readAsDataURL(file);
    setLogoName(file.name);
  };
  const onInputChange = (e) => onFile(e.target.files?.[0]);
  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    onFile(e.dataTransfer.files?.[0]);
  };
  const clearLogo = (e) => {
    e.stopPropagation();
    setLogoSrc('assets/logo-adprint.png');
    setLogoName('logo-adprint.png');
    setLogoIsAdLogo(true);
  };

  // Unified pointer handler for mouse + touch
  const getPointerPos = (e) => {
    if (e.touches && e.touches.length > 0) {
      return { clientX: e.touches[0].clientX, clientY: e.touches[0].clientY };
    }
    return { clientX: e.clientX, clientY: e.clientY };
  };

  const updateLogoPos = (clientX, clientY) => {
    const r = stageRef.current.getBoundingClientRect();
    const x = ((clientX - r.left) / r.width) * 100;
    const y = ((clientY - r.top) / r.height) * 100;
    setPos({
      x: Math.max(5, Math.min(95, x)),
      y: Math.max(5, Math.min(95, y)),
    });
  };

  const onLogoPointerDown = (e) => {
    e.preventDefault();
    setDraggingLogo(true);

    const isTouchEvent = !!e.touches;

    const move = (ev) => {
      if (isTouchEvent) ev.preventDefault();
      const p = getPointerPos(ev);
      updateLogoPos(p.clientX, p.clientY);
    };

    const up = () => {
      setDraggingLogo(false);
      if (isTouchEvent) {
        window.removeEventListener('touchmove', move);
        window.removeEventListener('touchend', up);
      } else {
        window.removeEventListener('mousemove', move);
        window.removeEventListener('mouseup', up);
      }
    };

    if (isTouchEvent) {
      window.addEventListener('touchmove', move, { passive: false });
      window.addEventListener('touchend', up);
    } else {
      window.addEventListener('mousemove', move);
      window.addEventListener('mouseup', up);
    }
  };

  const onStageClick = (e) => {
    if (e.target.closest('.studio-logo-overlay')) return;
    const p = getPointerPos(e);
    updateLogoPos(p.clientX, p.clientY);
  };

  const imgSrc = hasImages
    ? `assets/studio/${product}-${view}-${colorId}.webp`
    : null;

  const logoFilter = (logoIsAdLogo && colorId === 'white') ? 'invert(1) brightness(0)'
                   : (logoIsAdLogo && colorId === 'black') ? 'none'
                   : 'none';

  const logoWidthPct = size * 60;

  // Build WhatsApp checkout message
  const buildCheckoutMessage = () => {
    const l = lang || 'es';
    const productName = PRODUCT_NAMES[l]?.[product] || product;
    const colorName = COLOR_NAMES[colorId]?.[l] || colorId;
    const presetName = PRESET_NAMES[l]?.[preset] || preset;
    const viewName = view === 'front' ? (l === 'es' ? 'Frente' : 'Front') : (l === 'es' ? 'Espalda' : 'Back');
    const sizePct = Math.round(size * 100);

    if (l === 'es') {
      return `¡Hola AD Print! Quiero cotizar desde el Studio:\n\n` +
        `🧥 Prenda: ${productName}\n` +
        `🎨 Color: ${colorName}\n` +
        `📐 Placement: ${presetName} (${viewName})\n` +
        `📏 Tamaño logo: ${sizePct}%\n` +
        `📦 Cantidad: ${qty} piezas\n` +
        `🖼️ Logo: ${logoIsAdLogo ? 'Pendiente de enviar' : logoName}\n\n` +
        `¿Me pueden armar la cotización?`;
    }
    return `Hi AD Print! I'd like a quote from the Studio:\n\n` +
      `🧥 Garment: ${productName}\n` +
      `🎨 Color: ${colorName}\n` +
      `📐 Placement: ${presetName} (${viewName})\n` +
      `📏 Logo size: ${sizePct}%\n` +
      `📦 Quantity: ${qty} pieces\n` +
      `🖼️ Logo: ${logoIsAdLogo ? 'Will send separately' : logoName}\n\n` +
      `Can you put together a quote?`;
  };

  const studioApp = (
    <div className="studio-app" style={{ '--tab-accent': tabAccent }}>
      {/* LEFT: stage */}
      <div className="studio-stage">
        <div className="studio-tabs">
          {STUDIO_PRODUCTS.map(p => (
            <button
              key={p.id}
              className={`studio-tab ${product === p.id ? 'active' : ''} ${!p.hasImages ? 'disabled' : ''}`}
              style={{ '--tab-accent': p.accent }}
              onClick={() => p.hasImages && setProduct(p.id)}
              disabled={!p.hasImages}
            >
              <ProductIcon id={p.id} />
              <span>{t(`studio.tab.${p.id}`)}</span>
              {!p.hasImages && <span className="tab-soon">SOON</span>}
              {product === p.id && p.hasImages && <span className="tab-dot" />}
            </button>
          ))}
        </div>

        <div
          className="studio-mockup-wrap"
          ref={stageRef}
          onClick={onStageClick}
        >
          {hasImages ? (
            <>
              <img
                src={imgSrc}
                className="studio-mockup-img"
                draggable="false"
                alt={`${product} ${view} ${colorId}`}
              />
              <div
                className={`studio-logo-overlay ${draggingLogo ? 'dragging' : ''}`}
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  width: `${logoWidthPct}%`,
                }}
                onMouseDown={onLogoPointerDown}
                onTouchStart={onLogoPointerDown}
              >
                <img
                  src={logoSrc}
                  className="studio-logo-img"
                  draggable="false"
                  style={{ filter: logoFilter }}
                  alt="logo"
                />
                <div className="studio-logo-handles" aria-hidden="true">
                  <span className="h tl"></span>
                  <span className="h tr"></span>
                  <span className="h bl"></span>
                  <span className="h br"></span>
                </div>
              </div>

              {hasBack && (
                <div className="studio-view-toggle">
                  <button
                    className={view === 'front' ? 'active' : ''}
                    onClick={(e) => { e.stopPropagation(); setView('front'); }}
                  >
                    {t('studio.view.front')}
                  </button>
                  <button
                    className={view === 'back' ? 'active' : ''}
                    onClick={(e) => { e.stopPropagation(); setView('back'); }}
                  >
                    {t('studio.view.back')}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="studio-soon">
              <ProductIcon id={product} />
              <div className="studio-soon-title">{t(`studio.tab.${product}`)}</div>
              <div className="studio-soon-text">{t('studio.soon')}</div>
              <a href="agent.html" className="btn btn-ghost" style={{ marginTop: 16 }}>
                {t('studio.soon.cta')}
              </a>
            </div>
          )}

          <div className="studio-overlay">
            <div className="corner tl">DTF · 1440 DPI</div>
            <div className="corner tr">{t(`studio.tab.${product}`).toUpperCase()} · {colorId.toUpperCase()} · {view.toUpperCase()}</div>
            <div className="corner bl">{t('studio.hint.drag')}</div>
            <div className="corner br">{Math.round(size * 100)}% SCALE</div>
          </div>
        </div>
      </div>

      {/* RIGHT: controls */}
      <div className="studio-controls">
        <div className="studio-controls-scroll">
          {/* Upload */}
          <div className="ctrl-group">
            <div className="ctrl-label">
              <span>01 · {t('studio.ctrl.upload')}</span>
              {!logoIsAdLogo && <span className="val mono" style={{ fontSize: 10 }}>{logoName.slice(0, 16)}{logoName.length > 16 ? '…' : ''}</span>}
            </div>
            <label
              className={`dropzone ${dragOver ? 'drag' : ''} ${!logoIsAdLogo ? 'has-image' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
            >
              <input type="file" accept="image/*" onChange={onInputChange} />
              {!logoIsAdLogo ? (
                <>
                  <img src={logoSrc} alt="logo" className="dropzone-thumb" />
                  <button className="dropzone-clear" onClick={clearLogo}>×</button>
                </>
              ) : (
                <>
                  <svg className="dropzone-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                    <path d="M12 16V4M7 9l5-5 5 5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
                  </svg>
                  <div className="dropzone-text">{t('studio.ctrl.upload')}</div>
                  <div className="dropzone-sub">{t('studio.ctrl.upload.hint')}</div>
                </>
              )}
            </label>
          </div>

          {/* Color */}
          <div className="ctrl-group">
            <div className="ctrl-label">
              <span>02 · {t('studio.ctrl.color')}</span>
              <span className="val mono" style={{ fontSize: 10 }}>{colorId.toUpperCase()}</span>
            </div>
            <div className="swatches">
              {STUDIO_COLORS.map(c => (
                <button
                  key={c.id}
                  className={`swatch ${colorId === c.id ? 'active' : ''}`}
                  style={{ background: c.hex, borderColor: c.hex === '#FAFAF7' ? '#444' : 'var(--line)' }}
                  onClick={() => setColorId(c.id)}
                  aria-label={c.name}
                />
              ))}
              <span style={{ fontSize: 10, color: 'var(--fg-dim)', fontFamily: 'JetBrains Mono, monospace', alignSelf: 'center', marginLeft: 4 }}>
                + 4 {t('studio.color.more')}
              </span>
            </div>
          </div>

          {/* Size */}
          <div className="ctrl-group">
            <div className="ctrl-label">
              <span>03 · {t('studio.ctrl.size')}</span>
              <span className="val">{Math.round(size * 100)}%</span>
            </div>
            <input
              type="range" className="slider"
              min="0.05" max="1" step="0.01"
              value={size}
              onChange={(e) => setSize(parseFloat(e.target.value))}
            />
          </div>

          {/* Presets */}
          <div className="ctrl-group">
            <div className="ctrl-label">
              <span>04 · {t('studio.ctrl.presets')}</span>
            </div>
            <div className="microcopy">{t('studio.ctrl.position.hint')}</div>
            <div className="presets-grid">
              {[
                { id: 'corp', titleKey: 'studio.preset.corp', subKey: 'studio.preset.corp.sub' },
                { id: 'promo', titleKey: 'studio.preset.promo', subKey: 'studio.preset.promo.sub' },
                { id: 'event', titleKey: 'studio.preset.event', subKey: 'studio.preset.event.sub' },
                { id: 'premium', titleKey: 'studio.preset.premium', subKey: 'studio.preset.premium.sub' },
              ].map(p => (
                <button
                  key={p.id}
                  className={`preset-card ${preset === p.id ? 'active' : ''}`}
                  onClick={() => setPreset(p.id)}
                >
                  <div className="preset-thumb">
                    <PresetThumb kind={p.id} view={view} />
                  </div>
                  <div className="preset-title">{t(p.titleKey)}</div>
                  <div className="preset-sub">{t(p.subKey)}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="studio-cta">
          <div className="studio-cta-row">
            <span>{t('studio.qty')}</span>
            <strong>{qty}</strong>
          </div>
          <input
            type="range" className="slider"
            min="1" max="200" step="1"
            value={qty}
            onChange={(e) => setQty(parseInt(e.target.value))}
          />
          <button
            className="btn btn-primary"
            style={{ justifyContent: 'space-between', width: '100%' }}
            onClick={() => setShowCheckout(true)}
          >
            {t('studio.cta')}
            <svg className="btn-arrow" width="14" height="14" viewBox="0 0 14 14"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>

      {/* Checkout modal */}
      {showCheckout && (
        <div className="studio-checkout-overlay" onClick={() => setShowCheckout(false)}>
          <div className="studio-checkout" onClick={(e) => e.stopPropagation()}>
            <button className="studio-checkout-close" onClick={() => setShowCheckout(false)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /></svg>
            </button>

            <div className="studio-checkout-header">
              <div className="eyebrow">{lang === 'es' ? 'RESUMEN DE PEDIDO' : 'ORDER SUMMARY'}</div>
              <h3 className="studio-checkout-title">{lang === 'es' ? 'Tu configuración' : 'Your configuration'}</h3>
            </div>

            <div className="studio-checkout-summary">
              <div className="checkout-row">
                <span>{lang === 'es' ? 'Prenda' : 'Garment'}</span>
                <strong>{PRODUCT_NAMES[lang]?.[product] || product}</strong>
              </div>
              <div className="checkout-row">
                <span>{lang === 'es' ? 'Color' : 'Color'}</span>
                <strong style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span className="checkout-color-dot" style={{ background: STUDIO_COLORS.find(c => c.id === colorId)?.hex }} />
                  {COLOR_NAMES[colorId]?.[lang] || colorId}
                </strong>
              </div>
              <div className="checkout-row">
                <span>Placement</span>
                <strong>{PRESET_NAMES[lang]?.[preset] || preset} ({view === 'front' ? t('studio.view.front') : t('studio.view.back')})</strong>
              </div>
              <div className="checkout-row">
                <span>{lang === 'es' ? 'Tamaño' : 'Size'}</span>
                <strong>{Math.round(size * 100)}%</strong>
              </div>
              <div className="checkout-row">
                <span>{lang === 'es' ? 'Cantidad' : 'Quantity'}</span>
                <strong>{qty} {lang === 'es' ? 'piezas' : 'pieces'}</strong>
              </div>
              <div className="checkout-row">
                <span>Logo</span>
                <strong>{logoIsAdLogo ? (lang === 'es' ? 'Pendiente' : 'Pending') : logoName}</strong>
              </div>
            </div>

            <div className="studio-checkout-actions">
              <a
                href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(buildCheckoutMessage())}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary checkout-wa-btn"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11.6 11.6 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.7 6L0 24l6.2-1.6c1.7 1 3.7 1.5 5.8 1.5 6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.4ZM12 21.9c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.7 1 1-3.6-.2-.4a9.9 9.9 0 1 1 18.5-5.2c0 5.4-4.5 9.9-9.9 9.9Z"/></svg>
                {lang === 'es' ? 'Enviar cotización por WhatsApp' : 'Send quote via WhatsApp'}
              </a>
              <a
                href="agent.html"
                className="btn btn-ghost checkout-agent-btn"
              >
                {lang === 'es' ? 'Hablar con AD Agent' : 'Talk to AD Agent'}
                <svg className="btn-arrow" width="14" height="14" viewBox="0 0 14 14"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
            </div>

            <div className="studio-checkout-note">
              {lang === 'es'
                ? 'Te respondemos en menos de 5 minutos con mockup real y precio final.'
                : 'We reply in under 5 minutes with a real mockup and final price.'}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (embed === 'page') {
    return <div className="studio-page-app">{studioApp}</div>;
  }

  return (
    <section className="studio" id="studio" data-screen-label="02 Studio">
      <div className="section-header">
        <div>
          <div className="eyebrow">{t('studio.eyebrow')}</div>
          <h2 className="section-title" dangerouslySetInnerHTML={{ __html: t('studio.title').replace(' / ', '<br/>') }} />
        </div>
        <p className="section-kicker">{t('studio.kicker')}</p>
      </div>
      {studioApp}
    </section>
  );
}

window.Studio = Studio;
