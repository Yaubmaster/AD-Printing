/* studio-page.jsx — Studio standalone page with integrated AI Designer Assist */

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

function StudioAI({ lang }) {
  const [messages, setMessages] = React.useState([]);
  const [input, setInput] = React.useState('');
  const [thinking, setThinking] = React.useState(false);
  const bodyRef = React.useRef(null);

  // Reset welcome on lang change
  React.useEffect(() => {
    setMessages([]);
  }, [lang]);

  React.useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, thinking]);

  const prompts = lang === 'es' ? [
    'Sugiéreme una paleta para una banda de rock',
    'Genera un diseño tipográfico minimal',
    'Mejora mi logo para que se vea en negro',
    '¿Qué placement va mejor para hoodies?',
  ] : [
    'Suggest a palette for a rock band',
    'Generate a minimal typographic design',
    'Improve my logo for dark fabric',
    'Best placement for hoodies?',
  ];

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { from: 'user', text }]);
    setInput('');
    setThinking(true);

    const systemPrompt = lang === 'es'
      ? 'Eres AD Designer Assist, un asistente IA experto en diseño de prendas, impresión DTF, branding y serigrafía. Trabajas dentro del studio de AD Printing en Monterrey. Responde en español mexicano, breve (3-5 líneas máximo), con bullets si aplica, y siempre con sugerencias accionables sobre placement, color, tipo de prenda o paleta. Tono: bold, agencia premium pero accesible.'
      : 'You are AD Designer Assist, an AI design expert focused on apparel design, DTF printing, branding and screen printing. You work inside AD Printing studio in Monterrey. Reply in English, short (3-5 lines max), use bullets when useful, and always provide actionable suggestions on placement, color, garment type or palette. Tone: bold, premium agency but approachable.';

    try {
      const reply = await window.claude.complete({
        messages: [
          { role: 'user', content: `${systemPrompt}\n\nUser: ${text}` }
        ],
      });
      setMessages((m) => [...m, { from: 'agent', text: reply }]);
    } catch (e) {
      setMessages((m) => [...m, { from: 'agent', text: lang === 'es' ? 'Se me cayó la conexión un segundo. Pídelo de nuevo y te respondo.' : 'My connection dropped for a sec. Ask again and I\'ll reply.' }]);
    }
    setThinking(false);
  };

  return (
    <aside className="studio-ai">
      <div className="studio-ai-header">
        <div className="studio-ai-avatar">AI</div>
        <div>
          <div className="studio-ai-title">{t('studioai.title')}</div>
          <div className="studio-ai-sub">{t('studioai.sub')}</div>
        </div>
      </div>

      <div className="studio-ai-body" ref={bodyRef}>
        {messages.length === 0 ? (
          <div className="studio-ai-empty">
            <p>{t('studioai.empty.line1')}</p>
            <p style={{ marginTop: 12 }}><strong>{t('studioai.empty.lead')}</strong></p>
          </div>
        ) : (
          messages.map((m, i) => (
            <div key={i} className={`msg ${m.from}`}>{m.text}</div>
          ))
        )}
        {thinking && (
          <div className="msg agent">
            <div className="typing"><span/><span/><span/></div>
          </div>
        )}
      </div>

      <div className="studio-ai-suggest">
        <span>{t('studioai.try')}</span>
        <div className="studio-ai-prompts">
          {prompts.map((p, i) => (
            <button key={i} className="studio-ai-prompt" onClick={() => sendMessage(p)}>{p}</button>
          ))}
        </div>
      </div>

      <div className="studio-ai-input">
        <input
          type="text"
          placeholder={t('studioai.placeholder')}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') sendMessage(input); }}
        />
        <button className="studio-ai-send" onClick={() => sendMessage(input)} data-cursor="send">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6"/>
          </svg>
        </button>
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
        <StudioAI lang={lang} />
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
