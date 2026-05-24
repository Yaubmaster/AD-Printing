/* agent-page.jsx — Standalone AD Agent console page */

function AgentPageNav({ lang, setLang }) {
  return (
    <nav className="page-nav">
      <div className="page-nav-left">
        <a href="index.html" className="page-back" data-cursor="back">
          <svg width="14" height="14" viewBox="0 0 14 14"><path d="M11 7H3M7 3L3 7l4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          AD<span style={{ opacity: 0.4, margin: '0 4px' }}>·</span>PRINT
        </a>
        <span className="page-title" style={{ borderLeft: '1px solid var(--line)', paddingLeft: 16 }}>
          <span className="dot"></span>
          {t('nav.agent')}
        </span>
      </div>
      <div className="page-nav-right">
        <a href="studio.html" className="nav-link" data-cursor="design" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          {t('nav.studio')} →
        </a>
        <div className="lang-toggle">
          <button className={lang === 'es' ? 'active' : ''} onClick={() => setLang('es')}>ES</button>
          <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
        </div>
      </div>
    </nav>
  );
}

function AgentPageChat({ lang, initialMessage }) {
  const [messages, setMessages] = React.useState([]);
  const [thinking, setThinking] = React.useState(false);
  const [input, setInput] = React.useState('');
  const bodyRef = React.useRef(null);

  React.useEffect(() => {
    setMessages([{ from: 'agent', text: t('agent.welcome') }]);
  }, [lang]);

  React.useEffect(() => {
    if (initialMessage) sendMessage(initialMessage);
    // eslint-disable-next-line
  }, [initialMessage]);

  React.useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, thinking]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { from: 'user', text }]);
    setInput('');
    setThinking(true);

    const systemPrompt = lang === 'es'
      ? `Eres AD Agent, el agente de ventas y diseño de AD Printing — un studio de impresión DTF en Monterrey, Nuevo León. Personalizas playeras, hoodies, gorras y termos. Sin mínimos. Entrega 72h en Monterrey, 3-5 días al resto de México. Tono: mexicano (regio), bold, agencia premium pero accesible (estilo Off-White × Linear). Respuestas BREVES (3-6 líneas), conversacionales, con bullets cuando sirva. Siempre orientadas a cerrar: pregunta cantidad, prenda, deadline. Ofrece WhatsApp 8117784357 cuando sea momento de cotizar formal. NUNCA inventes precios exactos; di "rango aprox" y deriva a cotización formal.`
      : `You are AD Agent, the sales + design agent for AD Printing — a DTF print studio in Monterrey, Mexico. You personalize tees, hoodies, caps and flasks. No minimums. 72h delivery in Monterrey, 3-5 days elsewhere in Mexico. Tone: bold, premium agency yet approachable (Off-White × Linear vibe). Replies SHORT (3-6 lines), conversational, bullets when useful. Always sales-oriented: ask quantity, garment, deadline. Offer WhatsApp +52 81 1778 4357 when ready for formal quote. NEVER invent exact prices; say "approx range" and route to formal quote.`;

    const history = messages.slice(-6).map(m => `${m.from === 'user' ? 'User' : 'Agent'}: ${m.text}`).join('\n');

    try {
      const reply = await window.claude.complete({
        messages: [
          { role: 'user', content: `${systemPrompt}\n\n${history}\nUser: ${text}\nAgent:` }
        ],
      });
      setMessages((m) => [...m, { from: 'agent', text: reply.trim() }]);
    } catch (e) {
      setMessages((m) => [...m, { from: 'agent', text: lang === 'es' ? 'Se me cayó la conexión un segundo, pásamelo de nuevo y respondo.' : 'Connection dropped for a sec, hit me again.' }]);
    }
    setThinking(false);
  };

  const quickReplies = [
    t('agent.qr.1'), t('agent.qr.2'), t('agent.qr.3'), t('agent.qr.4')
  ];

  return (
    <div className="chat agent-page-chat">
      <div className="chat-header">
        <div className={`chat-avatar ${thinking ? 'thinking' : ''}`}>AD</div>
        <div>
          <div className="chat-name">{t('agent.name')}</div>
          <div className="chat-status"><span className="dot" />{t('agent.status')}</div>
        </div>
      </div>

      <div className="chat-body" ref={bodyRef}>
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.from}`}>{m.text}</div>
        ))}
        {thinking && (
          <div className="msg agent">
            <div className="typing"><span/><span/><span/></div>
          </div>
        )}
      </div>

      <div className="quick-replies">
        {quickReplies.map((q, i) => (
          <button key={i} className="quick-reply" onClick={() => sendMessage(q)}>{q}</button>
        ))}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder={t('agent.placeholder')}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') sendMessage(input); }}
        />
        <button className="chat-send" onClick={() => sendMessage(input)} data-cursor="send">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

function AgentPage() {
  const [lang, setLang] = React.useState('es');
  const [tweaks, setTweak] = window.useTweaks(window.TWEAK_DEFAULTS || {
    accent: '#FF3D2E', accent2: '#F5FF3D', density: 1, heroMode: '3d'
  });
  const [seedMessage, setSeedMessage] = React.useState(null);

  React.useEffect(() => {
    window.__lang = lang;
    document.documentElement.lang = lang;
  }, [lang]);

  React.useEffect(() => {
    document.documentElement.style.setProperty('--accent', tweaks.accent);
    document.documentElement.style.setProperty('--accent-2', tweaks.accent2);
  }, [tweaks]);

  const templates = lang === 'es' ? [
    { title: 'Playeras corporativas', sub: '20+ piezas · logo pecho izq.', prompt: 'Necesito 30 playeras corporativas con logo en pecho izquierdo. Color negro. Para empresa de tecnología. ¿Cuál es el rango de precio?' },
    { title: 'Merch de banda', sub: 'hoodies + playeras · estética dark', prompt: 'Soy de una banda de rock, necesito hoodies y playeras con artwork oscuro. Tengo el logo. ¿Por dónde empezamos?' },
    { title: 'Termos de evento', sub: 'posada / boda / fiesta', prompt: 'Posada de empresa, 50 termos personalizados con frase chistosa y logo. ¿Qué me recomiendas?' },
    { title: 'Drop personal', sub: '5-10 piezas · diseño propio', prompt: 'Quiero hacer mi propio drop de 8 playeras anime. Ya tengo el arte. ¿Cómo le hacemos?' },
    { title: 'Uniforme de gym', sub: 'tank tops + shorts', prompt: 'Tengo un gym y quiero uniformar al staff. 15 personas, prenda dri-fit con logo bordado o DTF. ¿Qué onda?' },
    { title: 'Sin idea aún', sub: 'cuéntale tu marca', prompt: 'Apenas estoy lanzando mi marca, todavía no sé qué pedir. ¿Puedes ayudarme a aterrizar la idea?' },
  ] : [
    { title: 'Corporate tees', sub: '20+ pieces · chest left logo', prompt: 'I need 30 corporate tees with chest-left logo. Black. For a tech company. What\'s the price range?' },
    { title: 'Band merch', sub: 'hoodies + tees · dark aesthetic', prompt: 'I\'m in a rock band, need hoodies and tees with dark artwork. I have the logo. Where do we start?' },
    { title: 'Event flasks', sub: 'party / wedding / company', prompt: 'Company party, 50 custom flasks with a funny phrase and logo. What do you recommend?' },
    { title: 'Personal drop', sub: '5-10 pieces · own art', prompt: 'I want to drop 8 anime tees of my own. I have the art. How do we do it?' },
    { title: 'Gym uniform', sub: 'tanks + shorts', prompt: 'I run a gym and want to uniform the staff. 15 people, dri-fit with embroidered or DTF logo. What\'s up?' },
    { title: 'No idea yet', sub: 'tell us about your brand', prompt: 'I\'m just launching my brand, don\'t know what to order yet. Can you help me land the idea?' },
  ];

  const caps = [
    { icon: '💬', title: t('agent.card1.title'), text: t('agent.card1.text') },
    { icon: '🎨', title: t('agent.card2.title'), text: t('agent.card2.text') },
    { icon: '📦', title: t('agent.card3.title'), text: t('agent.card3.text') },
  ];

  return (
    <div className="page-shell">
      <AgentPageNav lang={lang} setLang={setLang} />
      <div className="agent-page-shell">
          {/* LEFT: templates */}
          <aside className="agent-rail">
            <div className="agent-rail-header">
              <div className="agent-rail-eyebrow">{t('agent.rail.templatesEyebrow')}</div>
              <div className="agent-rail-title">{t('agent.rail.templatesTitle')}</div>
            </div>
            <div className="agent-rail-body">
              {templates.map((tpl, i) => (
                <button
                  key={i}
                  className="agent-template"
                  onClick={() => setSeedMessage({ text: tpl.prompt, ts: Date.now() })}
                  data-cursor="send"
                >
                  <div className="agent-template-title">{tpl.title}</div>
                  <div className="agent-template-sub">{tpl.sub}</div>
                </button>
              ))}
            </div>
          </aside>

          {/* CENTER: chat */}
          <AgentPageChat lang={lang} initialMessage={seedMessage?.text} key={seedMessage?.ts} />

          {/* RIGHT: capabilities */}
          <aside className="agent-rail agent-rail-right">
            <div className="agent-rail-header">
              <div className="agent-rail-eyebrow">{t('agent.rail.capsEyebrow')}</div>
              <div className="agent-rail-title">{t('agent.rail.capsTitle')}</div>
            </div>
            <div className="agent-rail-body">
              {caps.map((c, i) => (
                <div key={i} className="agent-cap">
                  <div className="agent-cap-icon">{c.icon}</div>
                  <div className="agent-cap-title">{c.title}</div>
                  <div className="agent-cap-text">{c.text}</div>
                </div>
              ))}
              <div className="agent-cap" style={{ background: 'transparent', borderStyle: 'dashed' }}>
                <div className="agent-cap-icon">📱</div>
                <div className="agent-cap-title">{t('agent.rail.wa')}</div>
                <div className="agent-cap-text">+52 81 1778 4357</div>
              </div>
            </div>
          </aside>
        </div>
    </div>
  );
}

window.AgentPage = AgentPage;

function mountAgent() {
  if (!window.useTweaks) {
    setTimeout(mountAgent, 30);
    return;
  }
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(<AgentPage />);
}
mountAgent();
