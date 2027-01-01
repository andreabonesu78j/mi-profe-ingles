import { h, render, Fragment } from 'preact';
import { Ask, Reading, Journal } from './reading.jsx';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import {
  L, useRoute, href, onLink, navigate, useCards, savedDaily, drawDaily, loadMe, cardSubtitle, displayName,
  createReading, getReading, generateReading, listReadings,
} from './lib.js';

// ---------- icons (Lucide, ISC)
const P = {
  sun: [['circle', { cx: 12, cy: 12, r: 4 }], 'M12 2v2', 'M12 20v2', 'm4.93 4.93 1.41 1.41', 'm17.66 17.66 1.41 1.41', 'M2 12h2', 'M20 12h2', 'm6.34 17.66-1.41 1.41', 'm19.07 4.93-1.41 1.41'],
  sparkles: ['M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z', 'M20 2v4', 'M22 4h-4', ['circle', { cx: 4, cy: 20, r: 2 }]],
  book: ['M12 5v16', 'M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z'],
  cards: [['rect', { x: 3, y: 5, width: 11, height: 16, rx: 2, transform: 'rotate(-8 8.5 13)' }], ['rect', { x: 10, y: 3, width: 11, height: 16, rx: 2, transform: 'rotate(8 15.5 11)' }]],
  user: ['M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2', ['circle', { cx: 12, cy: 7, r: 4 }]],
  moon: ['M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401'],
  flame: ['M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4'],
  left: ['m15 18-6-6 6-6'],
  right: ['m9 18 6-6-6-6'],
  search: [['circle', { cx: 11, cy: 11, r: 8 }], 'm21 21-4.3-4.3'],
};
export function Icon({ name, size = 22 }) {
  return (
    <svg class="ico" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      {P[name].map((p) => (typeof p === 'string' ? <path d={p} /> : h(p[0], p[1])))}
    </svg>
  );
}

export const BACK = L.assets + 'cards/reverso-lumia.webp';
const TABS = [
  ['hoy', 'Hoy', 'sun'],
  ['preguntar', 'Preguntar', 'sparkles'],
  ['diario', 'Diario', 'book'],
  ['cartas', 'Cartas', 'cards'],
  ['cuenta', 'Cuenta', 'user'],
];

// ---------- shell
function App() {
  const path = useRoute();
  const top = path.split('/')[0];
  const mainRef = useRef(null);
  const first = useRef(true);
  useEffect(() => {
    // after an in-app navigation, move focus to the page heading so screen readers announce it
    if (first.current) { first.current = false; return; }
    const h1 = mainRef.current && mainRef.current.querySelector('h1');
    if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
  }, [path]);
  useEffect(() => {
    if (path !== top) return; // card pages set their own title
    const t = document.querySelector('meta[name=description]');
    document.title = TITLES[top] ? TITLES[top] + ' · Lumia Tarot | Luminanima' : 'Lumia Tarot · Tarot y espiritualidad | Luminanima';
    if (t && top === '') t.setAttribute('content', 'Tu carta del día gratis y el significado de las 78 cartas del tarot.');
  }, [path]);

  let page;
  if (path === 'hoy' || path === '') page = <Home />;
  else if (path === 'carta-del-dia') page = <Daily />;
  else if (path === 'cartas') page = <Library />;
  else if (top === 'cartas' && path.split('/').length === 2) page = <CardPage slug={path.split('/')[1]} />;
  else if (path === 'preguntar') page = <Ask />;
  else if (top === 'lectura' && path.split('/').length === 2) page = <Reading token={path.split('/')[1]} />;
  else if (path === 'diario') page = <Journal />;
  else if (path === 'cuenta') page = <Account />;
  else if (path === 'entrar' && L.app) page = <SignIn />;
  else page = <NotFound />;

  return (
    <div class="shell" onClick={onLink}>
      <a class="skip" href="#luna-main">Saltar al contenido</a>
      <header class="top">
        <a class="brand" href={href('')}><Icon name="moon" size={20} /><span>Lumia Tarot</span></a>
        <nav class="tabs-top" aria-label="Secciones">
          {TABS.map(([p, label]) => <a href={href(p)} aria-current={top === p ? 'page' : undefined}>{label}</a>)}
        </nav>
        <a class="back-site" href={L.hub || L.site}>Espiritualidad</a>
      </header>
      <main id="luna-main" ref={mainRef} class={top === 'cartas' ? 'wide' : ''}>{page}</main>
      <footer class="foot">
        <p>Las cartas son una herramienta para reflexionar, no una predicción. Para decisiones de salud, dinero o legales, consulta a un profesional.</p>
        <p>Ilustraciones de las cartas: Pamela Colman Smith (1909), dominio público. Marco, nombres y colores: Luminanima.</p>
        <p><a href={L.site}>luminanima.com</a>{L.privacy ? <Fragment> · <a href={L.privacy}>Privacidad</a></Fragment> : null}</p>
      </footer>
      <nav class="tabbar" aria-label="Secciones">
        {TABS.map(([p, label, icon]) => (
          <a href={href(p)} aria-current={top === p ? 'page' : undefined}><Icon name={icon} /><span>{label}</span></a>
        ))}
      </nav>
    </div>
  );
}
const TITLES = { entrar: 'Entrar', lectura: 'Tu lectura', hoy: 'Hoy', 'carta-del-dia': 'Tu carta del día', cartas: 'Las 78 cartas', preguntar: 'Preguntar', diario: 'Diario', cuenta: 'Cuenta' };

// ---------- primitives
export function TarotImg({ card, reversed, size = 'md', thumb }) {
  return (
    <img class={'tcard ' + size + (reversed ? ' rev' : '')} src={thumb ? card.thumb : card.img} alt={card.name + (reversed ? ', invertida' : '')}
      width="350" height="600" loading="lazy" decoding="async" />
  );
}
export function Empty({ title, children, action }) {
  return (
    <div class="empty">
      <svg class="empty-moon" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="M40 14a20 20 0 1 0 10 30A16 16 0 0 1 40 14z" fill="currentColor" opacity=".85" /><circle cx="14" cy="14" r="1.5" fill="currentColor" /><circle cx="52" cy="10" r="1" fill="currentColor" /><circle cx="54" cy="52" r="1.5" fill="currentColor" /></svg>
      <h2>{title}</h2>
      {children}
      {action}
    </div>
  );
}
function ErrorBox({ retry }) {
  return (
    <div class="error" role="alert">
      <p>No pudimos cargar las cartas. Revisa tu conexión e inténtalo de nuevo.</p>
      <button class="btn secondary" onClick={retry}>Reintentar</button>
    </div>
  );
}

// ---------- S02 Hoy
function greeting() {
  const hr = new Date().getHours();
  const name = displayName();
  const g = hr < 6 ? 'Buenas noches' : hr < 13 ? 'Buenos días' : hr < 20 ? 'Buenas tardes' : 'Buenas noches';
  return name ? g + ', ' + name : g;
}
function Home() {
  const daily = savedDaily();
  const { cards } = useCards();
  const [me, setMe] = useState(null);
  useEffect(() => { loadMe().then(setMe, () => {}); }, []);
  const card = daily && cards ? cards[daily.id] : null;
  const streak = me ? me.streak.current : daily && daily.streak ? daily.streak.current : 0;
  return (
    <Fragment>
      <div class="hello">
        <h1>{greeting()}</h1>
        {streak > 0 && <span class="badge"><Icon name="flame" size={14} /> {streak === 1 ? '1 día seguido' : streak + ' días seguidos'}</span>}
      </div>
      <p class="lead">¿Qué quieren contarte hoy las cartas?</p>

      <section class="velvet hero" aria-labelledby="h-daily">
        {card ? (
          <Fragment>
            <a href={href('carta-del-dia')} class="hero-card"><TarotImg card={card} reversed={daily.rev} size="sm" thumb /></a>
            <div>
              <p class="xs muted" id="h-daily">Tu carta de hoy</p>
              <h2 class="cardname">{card.name}{daily.rev && <span class="badge">Invertida</span>}</h2>
              <p class="kw">{daily.rev ? card.kw_rev : card.kw_up}</p>
              <a class="btn secondary" href={href('carta-del-dia')}>Leer su mensaje</a>
            </div>
          </Fragment>
        ) : (
          <Fragment>
            <a href={href('carta-del-dia')} class="hero-card" tabindex="-1" aria-hidden="true"><img class="tcard sm" src={BACK} alt="" width="350" height="600" /></a>
            <div>
              <p class="xs muted" id="h-daily">Tu carta del día</p>
              <h2 class="cardname">Una carta te espera</h2>
              <p class="kw">Respira, piensa en tu día y dale la vuelta.</p>
              <a class="btn primary lg" href={href('carta-del-dia')}>Sacar mi carta</a>
            </div>
          </Fragment>
        )}
      </section>

      <div class="tiles">
        <a class="tile" href={href('preguntar')}>
          <Icon name="sparkles" />
          <span><strong>Pregúntale a Lumia Tarot</strong><span class="muted">Una lectura de tres cartas para tu pregunta</span></span>
          {!L.ai_ready && <span class="badge">Muy pronto</span>}
        </a>
        <a class="tile" href={href('cartas')}>
          <Icon name="cards" />
          <span><strong>Las 78 cartas</strong><span class="muted">Qué significa cada una, al derecho e invertida</span></span>
        </a>
        <a class="tile" href={href('diario')}>
          <Icon name="book" />
          <span><strong>Tu diario</strong><span class="muted">Tus cartas y lecturas guardadas</span></span>
        </a>
      </div>
    </Fragment>
  );
}

// ---------- S03 Carta del día
function Daily() {
  const { cards, error, retry } = useCards();
  const [daily, setDaily] = useState(savedDaily());
  const [flipped, setFlipped] = useState(!!daily);
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState(false);
  const live = useRef(null);
  const flip = async () => {
    if (busy || flipped) return;
    setBusy(true); setFail(false);
    try {
      const d = await drawDaily();
      setDaily(d);
      requestAnimationFrame(() => setFlipped(true));
    } catch (e) { setFail(true); }
    setBusy(false);
  };
  if (error) return <Fragment><h1>Tu carta del día</h1><ErrorBox retry={retry} /></Fragment>;
  const card = daily && cards ? cards[daily.id] : null;
  return (
    <Fragment>
      <h1>Tu carta del día</h1>
      <p class="lead">{flipped ? 'Esta es la carta que te acompaña hoy.' : 'Respira hondo, piensa en el día que empieza y toca la carta.'}</p>
      <div class="velvet table">
        <button class={'flip' + (flipped && card ? ' on' : '')} onClick={flip} disabled={busy || flipped} aria-busy={busy ? 'true' : 'false'}
          aria-label={flipped && card ? card.name + (daily.rev ? ', invertida' : '') : 'Carta boca abajo. Toca para darle la vuelta'}>
          <span class="face back"><img src={BACK} alt="" width="350" height="600" /></span>
          <span class="face front">{card && <img class={daily.rev ? 'rev' : ''} src={card.img} alt="" width="350" height="600" />}</span>
        </button>
        {!flipped && <button class="btn primary lg" onClick={flip} disabled={busy}>{busy ? <span class="spin" aria-hidden="true" /> : null}Dar la vuelta</button>}
      </div>
      {fail && <p class="error" role="alert">No se pudo sacar la carta. Inténtalo otra vez en un momento.</p>}
      <div ref={live} aria-live="polite">
        {flipped && card && (
          <article class="meaning">
            <p class="xs muted">{cardSubtitle(card)}</p>
            <h2 class="cardname">{card.name}{daily.rev && <span class="badge">Invertida</span>}</h2>
            <p class="kw">{daily.rev ? card.kw_rev : card.kw_up}</p>
            <p>{daily.rev ? card.rev : card.up}</p>
            <div class="row">
              <a class="btn secondary" href={href('cartas/' + card.slug)}>Ver la carta completa</a>
            </div>
            <p class="muted small">Mañana te espera una carta nueva.{!L.user && ' Si creas tu cuenta, guardamos tus cartas y tu racha de días.'}</p>
            {!L.user && <p><a class="link" href={L.login}>Iniciar sesión</a> · <a class="link" href={L.register}>Crear cuenta</a></p>}
          </article>
        )}
      </div>
    </Fragment>
  );
}

// ---------- S13 Biblioteca
const FILTERS = [['all', 'Todas'], ['major', 'Arcanos mayores'], ['wands', 'Bastos'], ['cups', 'Copas'], ['swords', 'Espadas'], ['pentacles', 'Oros']];
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function Library() {
  const { cards, error, retry } = useCards();
  const [q, setQ] = useState('');
  const [f, setF] = useState(() => {
    const g = new URLSearchParams(location.search).get('grupo');
    if (g && FILTERS.some(([k]) => k === g)) return g;
    return sessionStorage.getItem('luna_filter') || 'all';
  });
  useEffect(() => { try { sessionStorage.setItem('luna_filter', f); } catch (e) { /* ignore */ } }, [f]);
  const list = useMemo(() => {
    if (!cards) return [];
    const n = norm(q.trim());
    return cards.filter((c) => (f === 'all' || (f === 'major' ? c.arcana === 'major' : c.suit === f))
      && (!n || norm(c.name).includes(n) || norm(c.kw_up).includes(n)));
  }, [cards, q, f]);
  const onKey = (e) => {
    // arrow keys move inside the radio group
    const i = FILTERS.findIndex(([k]) => k === f);
    let j = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % FILTERS.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + FILTERS.length) % FILTERS.length;
    if (j >= 0) { e.preventDefault(); setF(FILTERS[j][0]); e.currentTarget.children[j].focus(); }
  };
  return (
    <Fragment>
      <h1>Las 78 cartas</h1>
      <p class="lead">Toca una carta para leer qué significa al derecho e invertida.</p>
      <div class="tools">
        <label class="search">
          <span class="sr">Buscar una carta</span>
          <Icon name="search" size={18} />
          <input type="search" value={q} onInput={(e) => setQ(e.currentTarget.value)} placeholder="Busca por nombre o palabra: amor, cambio…" />
        </label>
        <div class="chips" role="radiogroup" aria-label="Filtrar por grupo" onKeyDown={onKey}>
          {FILTERS.map(([k, label]) => (
            <button class="chip" role="radio" aria-checked={f === k ? 'true' : 'false'} tabindex={f === k ? 0 : -1} onClick={() => setF(k)}>{label}</button>
          ))}
        </div>
      </div>
      {error && <ErrorBox retry={retry} />}
      {!cards && !error && <div class="grid" aria-busy="true" aria-label="Cargando cartas">{Array.from({ length: 12 }, () => <div class="skel" />)}</div>}
      {cards && list.length === 0 && (
        <Empty title="Ninguna carta coincide" action={<button class="btn secondary" onClick={() => { setQ(''); setF('all'); }}>Ver todas las cartas</button>}>
          <p class="muted">Prueba con otra palabra o quita el filtro.</p>
        </Empty>
      )}
      {cards && list.length > 0 && (
        <Fragment>
          <p class="muted small" aria-live="polite">{list.length === 78 ? '78 cartas' : list.length === 1 ? '1 carta' : list.length + ' cartas'}</p>
          <ul class="grid">
            {list.map((c) => (
              <li><a href={href('cartas/' + c.slug)} class="gcard"><TarotImg card={c} size="fill" thumb /><span>{c.name}</span></a></li>
            ))}
          </ul>
        </Fragment>
      )}
    </Fragment>
  );
}

// ---------- S14 Ficha de carta
function CardPage({ slug }) {
  const { cards, error, retry } = useCards();
  const [rev, setRev] = useState(false);
  useEffect(() => setRev(false), [slug]);
  const found = cards ? cards.find((x) => x.slug === slug) : null;
  useEffect(() => {
    if (found) document.title = found.name + ': significado en el tarot · Lumia Tarot | Luminanima';
  }, [found]);
  if (error) return <ErrorBox retry={retry} />;
  if (!cards) return <div class="detail"><div class="skel big" /><div class="skel line" /><div class="skel line" /></div>;
  const i = cards.findIndex((c) => c.slug === slug);
  if (i < 0) return <NotFound />;
  const c = cards[i];
  const prev = cards[(i + 77) % 78];
  const next = cards[(i + 1) % 78];
  return (
    <Fragment>
      <a class="back" href={href('cartas')}><Icon name="left" size={18} />Todas las cartas</a>
      <article class="detail">
        <div class="detail-img">
          <TarotImg card={c} reversed={rev} size="lg" />
          <button class="btn ghost" aria-pressed={rev ? 'true' : 'false'} onClick={() => setRev(!rev)}>{rev ? 'Ver al derecho' : 'Ver invertida'}</button>
        </div>
        <div class="detail-text">
          <p class="xs muted">{cardSubtitle(c)}</p>
          <h1>{c.name}</h1>
          <section class={'sense' + (rev ? '' : ' active')}>
            <h2>Al derecho</h2>
            <p class="kw">{c.kw_up}</p>
            <p>{c.up}</p>
          </section>
          <section class={'sense' + (rev ? ' active' : '')}>
            <h2>Invertida</h2>
            <p class="kw">{c.kw_rev}</p>
            <p>{c.rev}</p>
          </section>
        </div>
      </article>
      <nav class="pager" aria-label="Otras cartas">
        <a href={href('cartas/' + prev.slug)}><Icon name="left" size={18} /><span><span class="xs muted">Anterior</span>{prev.name}</span></a>
        <a href={href('cartas/' + next.slug)} class="next"><span><span class="xs muted">Siguiente</span>{next.name}</span><Icon name="right" size={18} /></a>
      </nav>
    </Fragment>
  );
}

// ---------- stubs (built in the next steps)
// Ask / Reading / Journal live in reading.jsx
function Account() {
  const [me, setMe] = useState(null);
  const [fail, setFail] = useState(false);
  useEffect(() => { loadMe().then(setMe, () => setFail(true)); }, []);
  if (!L.user) {
    return (
      <Fragment>
        <h1>Tu cuenta</h1>
        <div class="panel">
          <p>{L.app ? 'Entra con tu cuenta de Google. Si es tu primera vez, se crea gratis al momento.' : 'Entra con la misma cuenta de la tienda Luminanima. Si aún no tienes una, créala gratis.'}</p>
          {L.app
            ? <div class="row"><a class="btn primary" href={L.login}>Entrar o crear mi cuenta</a></div>
            : <div class="row"><a class="btn primary" href={L.login}>Iniciar sesión</a><a class="btn secondary" href={L.register}>Crear cuenta</a></div>}
        </div>
      </Fragment>
    );
  }
  return (
    <Fragment>
      <h1>Tu cuenta</h1>
      <div class="panel">
        <p class="xs muted">Sesión iniciada como</p>
        <p class="name">{L.user.name}</p>
        {fail && <p class="error" role="alert">No pudimos cargar tus datos. Recarga la página.</p>}
        {!me && !fail && <div class="skel line" />}
        {me && (
          <dl class="stats">
            <div><dt>Racha</dt><dd>{me.streak.current} {me.streak.current === 1 ? 'día' : 'días'}</dd></div>
            <div><dt>Mejor racha</dt><dd>{me.streak.best} {me.streak.best === 1 ? 'día' : 'días'}</dd></div>
            <div><dt>Créditos</dt><dd>{me.credits}</dd></div>
          </dl>
        )}
        {L.app ? <AppAccountActions /> : <div class="row"><a class="btn secondary" href={L.register}>Mi cuenta en Luminanima</a><a class="btn ghost" href={L.logout}>Cerrar sesión</a></div>}
      </div>
    </Fragment>
  );
}

// ---------- phone app: sign in with Google, unlock with fingerprint or face (window.LumiaNative comes from the app shell)
const N = () => window.LumiaNative || {};
function SignIn() {
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');
  const [askBio, setAskBio] = useState(null); // biometry label after a first sign-in
  const go = () => { location.href = href('hoy'); };
  const google = async () => {
    setErr(''); setBusy('google');
    try {
      await N().signInGoogle();
      const bio = await N().bioAvailable();
      if (bio && !N().bioEnabled()) { setAskBio(bio); setBusy(''); return; }
      go();
    } catch (e) { setErr(e && e.message ? e.message : 'No pudimos entrar con Google. Inténtalo de nuevo.'); setBusy(''); }
  };
  const unlock = async () => {
    setErr(''); setBusy('bio');
    try { await N().unlock(); go(); } catch (e) { setErr('No pudimos confirmar que eres tú. Inténtalo de nuevo.'); setBusy(''); }
  };
  if (askBio) {
    return (
      <Fragment>
        <h1>¡Ya estás dentro!</h1>
        <div class="panel">
          <p>¿Quieres entrar con tu {askBio} la próxima vez? Así nadie más podrá abrir tus lecturas en este teléfono.</p>
          <div class="row">
            <button class="btn primary" onClick={async () => { try { await N().enableBio(); } catch (e) { /* stays off */ } go(); }}>Sí, usar mi {askBio}</button>
            <button class="btn ghost" onClick={go}>Ahora no</button>
          </div>
        </div>
      </Fragment>
    );
  }
  return (
    <Fragment>
      <h1>Entra a Lumia Tarot</h1>
      <p class="lead">Con tu cuenta tienes una lectura de tres cartas gratis cada día y tu diario de lecturas.</p>
      <div class="panel">
        {L.locked && (
          <button class="btn primary lg" style="width:100%" disabled={!!busy} onClick={unlock}>
            {busy === 'bio' ? <span class="spin" /> : null}Entrar con tu huella o tu cara
          </button>
        )}
        <button class={'btn lg ' + (L.locked ? 'secondary' : 'primary')} style="width:100%;margin-top:12px" disabled={!!busy} onClick={google}>
          {busy === 'google' ? <span class="spin" /> : <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>}
          Continuar con Google
        </button>
        {err && <p class="error" role="alert" style="margin-top:12px">{err}</p>}
        <p class="small muted" style="margin-top:16px">Si es tu primera vez, se crea tu cuenta gratis con tu correo de Google. No publicamos nada en tu nombre. {L.privacy ? <a class="link" href={L.privacy}>Privacidad</a> : null}</p>
      </div>
    </Fragment>
  );
}
function AppAccountActions() {
  const [bio, setBio] = useState(null);
  const [on, setOn] = useState(N().bioEnabled ? N().bioEnabled() : false);
  const [msg, setMsg] = useState('');
  useEffect(() => { N().bioAvailable && N().bioAvailable().then(setBio, () => {}); }, []);
  const toggle = async () => {
    setMsg('');
    try { if (on) { await N().disableBio(); setOn(false); } else { await N().enableBio(); setOn(true); } } catch (e) { setMsg('No se pudo cambiar. Inténtalo de nuevo.'); }
  };
  const del = async () => {
    const t = window.prompt('Esto borra tu cuenta, tus lecturas y tu diario para siempre. Escribe BORRAR para confirmar.');
    if (t !== 'BORRAR') return;
    try { await N().deleteAccount(); location.href = href('hoy'); } catch (e) { setMsg(e && e.message ? e.message : 'No pudimos borrar la cuenta.'); }
  };
  return (
    <Fragment>
      {bio && (
        <div class="row">
          <button class="btn secondary" role="switch" aria-checked={on ? 'true' : 'false'} onClick={toggle}>
            {on ? 'Entrar con ' + bio + ': activado' : 'Entrar con mi ' + bio}
          </button>
        </div>
      )}
      <div class="row">
        <button class="btn ghost" onClick={async () => { await N().logout(); location.href = href('hoy'); }}>Cerrar sesión</button>
        <button class="btn ghost" style="color:var(--luna-danger)" onClick={del}>Borrar mi cuenta</button>
      </div>
      {N().adPrivacyOptions && (
        <p class="small"><button type="button" class="link" onClick={() => N().adPrivacyOptions().catch(() => setMsg('Las opciones de privacidad de anuncios no están disponibles ahora.'))}>Privacidad de anuncios</button></p>
      )}
      {msg && <p class="error" role="alert">{msg}</p>}
    </Fragment>
  );
}
function NotFound() {
  return (
    <Fragment>
      <h1>Esta página no existe</h1>
      <Empty title="Las cartas no encuentran este camino" action={<a class="btn primary" href={href('hoy')}>Ir a Hoy</a>}>
        <p class="muted">Quizá el enlace cambió. Vuelve al inicio y sigue desde allí.</p>
      </Empty>
    </Fragment>
  );
}

const root = document.getElementById('luna-app');
root.textContent = '';
render(<App />, root);
