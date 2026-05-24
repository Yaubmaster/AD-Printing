/* cursor.js — Vanilla custom cursor for all AD Print pages */
(function() {
  if (window.matchMedia('(max-width: 900px)').matches) return;
  if (document.querySelector('.cursor')) return; // already mounted

  const c = document.createElement('div');
  c.className = 'cursor';
  document.body.appendChild(c);

  let mx = 0, my = 0, cx = 0, cy = 0;
  window.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; });

  const loop = () => {
    cx += (mx - cx) * 0.25;
    cy += (my - cy) * 0.25;
    c.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  const sel = 'button, a, [data-cursor], .swatch, .preset-card, .filter-chip, .work, .quick-reply, label.dropzone, .lang-toggle button, .studio-ai-prompt, .studio-tab, .agent-template, .console-card';

  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest(sel);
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
  });

  document.addEventListener('mouseout', (e) => {
    const target = e.target.closest(sel);
    if (target && !e.relatedTarget?.closest?.(sel)) {
      c.classList.remove('expanded', 'label');
    }
  });
})();
