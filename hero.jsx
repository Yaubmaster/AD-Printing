/* hero.jsx — AD Print HERO with realistic shirt image + parallax + ink splash */

const { useEffect, useRef, useState } = React;

function Hero({ lang, heroMode, onOpenAgent }) {
  const stageRef = useRef(null);
  const shirtRef = useRef(null);
  const logoRef = useRef(null);
  const [splashStage, setSplashStage] = useState(0); // 0: hidden, 1: splash, 2: settled

  // Mouse parallax + tilt
  useEffect(() => {
    if (heroMode === 'type-only') return;
    const stage = stageRef.current;
    if (!stage) return;

    let mx = 0, my = 0, cx = 0, cy = 0;
    let raf;
    let floatT = 0;
    const onMove = (e) => {
      const r = stage.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
    };
    const loop = (now) => {
      cx += (mx - cx) * 0.06;
      cy += (my - cy) * 0.06;
      floatT += 0.012;
      const sway = Math.sin(floatT) * 1.5; // gentle sway
      const bob = Math.cos(floatT * 0.7) * 4; // vertical bob

      if (shirtRef.current) {
        const rx = -cy * 6 + sway * 0.3;
        const ry = cx * 8 + sway;
        shirtRef.current.style.transform =
          `translate3d(${cx * 14}px, ${bob}px, 0) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${sway * 0.15}deg)`;
      }
      // Stamp inherits shirt transform via DOM nesting — no need to re-apply parallax.
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(loop);

    // Ink splash sequence
    const t1 = setTimeout(() => setSplashStage(1), 700);
    const t2 = setTimeout(() => setSplashStage(2), 1600);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [heroMode]);

  return (
    <section className="hero" id="hero" data-screen-label="01 Hero">
      <div className="hero-left">
        <div className="hero-tag">
          <span className="pulse" />
          <span>{t('hero.tag')}</span>
        </div>
        <h1 className="hero-title display">
          <span className="line"><span>{t('hero.title.l1')}</span></span>
          <span className="line">
            <span>
              <span className="accent">{t('hero.title.l2').split(' ')[0]}</span>
              {' '}
              {t('hero.title.l2').split(' ').slice(1).join(' ')}
              <span className="cursor-blink" />
            </span>
          </span>
        </h1>
        <p className="hero-sub">{t('hero.sub')}</p>
        <div className="hero-ctas">
          <a className="btn btn-primary" data-cursor="design" href="studio.html">
            {t('hero.cta.primary')}
            <svg className="btn-arrow" width="14" height="14" viewBox="0 0 14 14"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
          <a className="btn btn-ghost" data-cursor="chat" href="agent.html">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11.6 11.6 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.7 6L0 24l6.2-1.6c1.7 1 3.7 1.5 5.8 1.5 6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.4ZM12 21.9c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.7 1 1-3.6-.2-.4a9.9 9.9 0 1 1 18.5-5.2c0 5.4-4.5 9.9-9.9 9.9Z"/></svg>
            {t('hero.cta.secondary')}
          </a>
        </div>
      </div>

      <div className="hero-stage" ref={stageRef}>
        <div className="hero-orbit">
          <svg viewBox="0 0 400 400">
            <defs>
              <path id="orbit-path" d="M200,40 A160,160 0 1,1 199.99,40 Z" fill="none" />
            </defs>
            <circle cx="200" cy="200" r="160" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 8" />
            <text fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="6" fill="currentColor">
              <textPath href="#orbit-path">
                ★ AD PRINTING · DTF STUDIO · MONTERREY MX · IMPRESIÓN FULL COLOR · ★ AD PRINTING · DTF STUDIO · MONTERREY MX ·
              </textPath>
            </text>
          </svg>
        </div>

        {heroMode !== 'type-only' && (
          <div className="hero-shirt-wrap">
            {/* Floor shadow */}
            <div className="hero-shirt-shadow" />

            {/* The shirt */}
            <div className="hero-shirt" ref={shirtRef}>
              <img
                src="assets/hero-tee.webp"
                alt="AD Print white tee"
                className="hero-shirt-img"
                draggable="false"
              />

              {/* Stamped chest print — red ink splash with AD Print logo */}
              <div className={`hero-shirt-stamp splash-${splashStage}`} ref={logoRef}>
                <div className="hero-shirt-splash" aria-hidden="true" />
                <img
                  src="assets/logo-adprint.png"
                  alt="AD Print"
                  className="hero-shirt-logo-img"
                  draggable="false"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="hero-meta">
        <div className="col">
          <span>{t('hero.meta.lead')}</span>
          <strong>{t('hero.meta.lead2')}</strong>
        </div>
        <div className="col">
          <span>{t('hero.meta.runs')}</span>
          <strong>{t('hero.meta.runs2')}</strong>
        </div>
        <div className="col">
          <span>{t('hero.meta.tech')}</span>
          <strong>{t('hero.meta.tech2')}</strong>
        </div>
      </div>
    </section>
  );
}

window.Hero = Hero;
