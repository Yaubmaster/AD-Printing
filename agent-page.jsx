/* agent-page.jsx — Standalone AD Agent console page */

// ── Config ──────────────────────────────────────────────────────────────────
// Set this to your Yaub Platform agent embed URL when ready.
// Example: 'https://app.yaub.com/embed/agent/your-agent-id'
const YAUB_AGENT_EMBED_URL = '';

const WHATSAPP_NUMBER = '5218117784357';
// ─────────────────────────────────────────────────────────────────────────────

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

function buildWhatsAppURL(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function AgentEmbedChat({ lang }) {
  return (
    <div className="chat agent-page-chat agent-embed-chat">
      <div className="chat-header">
        <div className={`chat-avatar`}>AD</div>
        <div>
          <div className="chat-name">{t('agent.name')}</div>
          <div className="chat-status"><span className="dot" />{t('agent.status')}</div>
        </div>
      </div>
      <div className="agent-embed-frame">
        <iframe
          src={YAUB_AGENT_EMBED_URL}
          title="AD Agent"
          allow="microphone; clipboard-write"
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
            borderRadius: 'inherit',
            background: 'transparent',
          }}
        />
      </div>
    </div>
  );
}

function AgentWhatsAppChat({ lang, seedMessage }) {
  const [messages, setMessages] = React.useState([]);
  const [input, setInput] = React.useState('');
  const bodyRef = React.useRef(null);

  React.useEffect(() => {
    setMessages([{ from: 'agent', text: t('agent.welcome') }]);
  }, [lang]);

  React.useEffect(() => {
    if (seedMessage) {
      setMessages(prev => [
        ...prev,
        { from: 'user', text: seedMessage },
        { from: 'agent', text: lang === 'es'
          ? '¡Va! Te mando directo a WhatsApp para que platiquemos en vivo y te arme tu cotización al momento. Dale click al botón 👇'
          : 'Let\'s do it! I\'ll send you to WhatsApp so we can chat live and get your quote ready right away. Click below 👇',
          cta: true,
          waURL: buildWhatsAppURL(seedMessage),
        }
      ]);
    }
  }, [seedMessage]);

  React.useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    setMessages(prev => [
      ...prev,
      { from: 'user', text },
      { from: 'agent', text: lang === 'es'
        ? '¡Listo! Para darte la mejor atención, te paso a WhatsApp donde te respondo al instante con mockups, precios y todo.'
        : 'Got it! For the best experience, let me take you to WhatsApp where I can reply instantly with mockups, prices and everything.',
        cta: true,
        waURL: buildWhatsAppURL(text),
      }
    ]);
    setInput('');
  };

  const quickReplies = [
    t('agent.qr.1'), t('agent.qr.2'), t('agent.qr.3'), t('agent.qr.4')
  ];

  return (
    <div className="chat agent-page-chat">
      <div className="chat-header">
        <div className="chat-avatar">AD</div>
        <div>
          <div className="chat-name">{t('agent.name')}</div>
          <div className="chat-status"><span className="dot" />{t('agent.status')}</div>
        </div>
      </div>

      <div className="chat-body" ref={bodyRef}>
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.from}`}>
            {m.text}
            {m.cta && (
              <a
                href={m.waURL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary msg-wa-cta"
                style={{ marginTop: 12, display: 'inline-flex', gap: 8, fontSize: 13 }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11.6 11.6 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.7 6L0 24l6.2-1.6c1.7 1 3.7 1.5 5.8 1.5 6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.4ZM12 21.9c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.7 1 1-3.6-.2-.4a9.9 9.9 0 1 1 18.5-5.2c0 5.4-4.5 9.9-9.9 9.9Z"/></svg>
                {lang === 'es' ? 'Abrir WhatsApp' : 'Open WhatsApp'}
              </a>
            )}
          </div>
        ))}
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
    { title: 'Playeras corporativas', sub: '20+ piezas · logo pecho izq.', prompt: 'Hola! Necesito 30 playeras corporativas con logo en pecho izquierdo. Color negro. Para empresa de tecnología. ¿Cuál es el rango de precio?' },
    { title: 'Merch de banda', sub: 'hoodies + playeras · estética dark', prompt: 'Hola! Soy de una banda de rock, necesito hoodies y playeras con artwork oscuro. Tengo el logo. ¿Por dónde empezamos?' },
    { title: 'Termos de evento', sub: 'posada / boda / fiesta', prompt: 'Hola! Posada de empresa, 50 termos personalizados con frase chistosa y logo. ¿Qué me recomiendas?' },
    { title: 'Drop personal', sub: '5-10 piezas · diseño propio', prompt: 'Hola! Quiero hacer mi propio drop de 8 playeras anime. Ya tengo el arte. ¿Cómo le hacemos?' },
    { title: 'Uniforme de gym', sub: 'tank tops + shorts', prompt: 'Hola! Tengo un gym y quiero uniformar al staff. 15 personas, prenda dri-fit con logo. ¿Qué onda?' },
    { title: 'Sin idea aún', sub: 'cuéntale tu marca', prompt: 'Hola! Apenas estoy lanzando mi marca, todavía no sé qué pedir. ¿Puedes ayudarme a aterrizar la idea?' },
  ] : [
    { title: 'Corporate tees', sub: '20+ pieces · chest left logo', prompt: 'Hi! I need 30 corporate tees with chest-left logo. Black. For a tech company. What\'s the price range?' },
    { title: 'Band merch', sub: 'hoodies + tees · dark aesthetic', prompt: 'Hi! I\'m in a rock band, need hoodies and tees with dark artwork. I have the logo. Where do we start?' },
    { title: 'Event flasks', sub: 'party / wedding / company', prompt: 'Hi! Company party, 50 custom flasks with a funny phrase and logo. What do you recommend?' },
    { title: 'Personal drop', sub: '5-10 pieces · own art', prompt: 'Hi! I want to drop 8 anime tees of my own. I have the art. How do we do it?' },
    { title: 'Gym uniform', sub: 'tanks + shorts', prompt: 'Hi! I run a gym and want to uniform the staff. 15 people, dri-fit with logo. What\'s up?' },
    { title: 'No idea yet', sub: 'tell us about your brand', prompt: 'Hi! I\'m just launching my brand, don\'t know what to order yet. Can you help me land the idea?' },
  ];

  const caps = [
    { icon: '💬', title: t('agent.card1.title'), text: t('agent.card1.text') },
    { icon: '🎨', title: t('agent.card2.title'), text: t('agent.card2.text') },
    { icon: '📦', title: t('agent.card3.title'), text: t('agent.card3.text') },
  ];

  const useEmbed = !!YAUB_AGENT_EMBED_URL;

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
                  onClick={() => {
                    if (useEmbed) {
                      setSeedMessage({ text: tpl.prompt, ts: Date.now() });
                    } else {
                      setSeedMessage({ text: tpl.prompt, ts: Date.now() });
                    }
                  }}
                  data-cursor="send"
                >
                  <div className="agent-template-title">{tpl.title}</div>
                  <div className="agent-template-sub">{tpl.sub}</div>
                </button>
              ))}
            </div>
          </aside>

          {/* CENTER: chat or embed */}
          {useEmbed ? (
            <AgentEmbedChat lang={lang} />
          ) : (
            <AgentWhatsAppChat lang={lang} seedMessage={seedMessage?.text} key={seedMessage?.ts} />
          )}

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
              <a
                href={buildWhatsAppURL(lang === 'es' ? 'Hola! Me interesa cotizar con AD Print' : 'Hi! I\'m interested in a quote from AD Print')}
                target="_blank"
                rel="noopener noreferrer"
                className="agent-cap agent-cap-wa"
                style={{ background: 'transparent', borderStyle: 'dashed', textDecoration: 'none', cursor: 'pointer' }}
              >
                <div className="agent-cap-icon">📱</div>
                <div className="agent-cap-title">{t('agent.rail.wa')}</div>
                <div className="agent-cap-text">+52 81 1778 4357</div>
              </a>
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
