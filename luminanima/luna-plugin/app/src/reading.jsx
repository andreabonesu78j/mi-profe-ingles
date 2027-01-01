// S04 ask · S06 pick · S07 reveal · S08 reading (waiting + text) · S11 journal
import { h, Fragment } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { L, href, navigate, useCards, loadMe, createReading, getReading, generateReading, listReadings, reportReading } from './lib.js';
import { Icon, TarotImg, Empty, BACK } from './main.jsx';

const TOPICS = [['general', 'General'], ['love', 'Amor'], ['work', 'Trabajo'], ['money', 'Dinero'], ['spiritual', 'Espiritual']];
const POSITIONS = ['Pasado', 'Presente', 'Futuro'];
const MAXQ = 600;
const FAN = 21; // face-down cards shown to pick from (the server shuffles all 78)
const AI_NOTE = 'Lectura generada con inteligencia artificial · para reflexionar, no es una predicción';

function radioKeys(list, value, set) {
  return (e) => {
    const i = list.findIndex(([k]) => k === value);
    let j = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % list.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + list.length) % list.length;
    if (j >= 0) { e.preventDefault(); set(list[j][0]); e.currentTarget.children[j].focus(); }
  };
}

// ---------- S04 → S06 → S07
export function Ask() {
  const [me, setMe] = useState(undefined);
  const [step, setStep] = useState('question');
  const [q, setQ] = useState(() => sessionStorage.getItem('luna_q') || '');
  const [topic, setTopic] = useState('general');
  const [picks, setPicks] = useState([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [reading, setReading] = useState(null);
  const [shown, setShown] = useState(0);
  const [adNonce, setAdNonce] = useState('');
  const [adBusy, setAdBusy] = useState(false);
  const [adErr, setAdErr] = useState('');
  const { cards } = useCards();
  const live = useRef(null);

  useEffect(() => { if (L.user) loadMe().then(setMe, () => setMe(null)); }, []);
  useEffect(() => { try { sessionStorage.setItem('luna_q', q); } catch (e) { /* ignore */ } }, [q]);
  useEffect(() => {
    // reveal the cards one by one
    if (step !== 'reveal' || !reading || shown >= reading.cards.length) return;
    const t = setTimeout(() => setShown(shown + 1), shown === 0 ? 400 : 900);
    return () => clearTimeout(t);
  }, [step, reading, shown]);

  if (!L.user) {
    return (
      <Fragment>
        <h1>Pregúntale a Lumia Tarot</h1>
        <Empty title="Tu primera lectura es gratis" action={<div class="row center"><a class="btn primary lg" href={L.register}>Crear mi cuenta gratis</a><a class="btn secondary" href={L.login}>Ya tengo cuenta</a></div>}>
          <p class="muted">Con tu cuenta tienes una lectura de tres cartas gratis cada día, y tus lecturas quedan guardadas en tu diario. Sin tarjeta, sin suscripción.</p>
        </Empty>
      </Fragment>
    );
  }
  if (!L.ai_ready) {
    return (
      <Fragment>
        <h1>Pregúntale a Lumia Tarot</h1>
        <Empty title="Muy pronto" action={<a class="btn primary lg" href={href('carta-del-dia')}>Sacar mi carta del día</a>}>
          <p class="muted">Lumia Tarot está preparando sus lecturas personales. Mientras tanto, tu carta del día ya está aquí.</p>
        </Empty>
      </Fragment>
    );
  }
  if (me === undefined) return <Fragment><h1>Pregúntale a Lumia Tarot</h1><div class="skel line" /><div class="skel line" /></Fragment>;
  if (me && me.free_left < 1 && !adNonce && step === 'question') {
    const NA = window.LumiaNative || {};
    const canAd = NA.adsAvailable && NA.adsAvailable() && me.ads_left > 0;
    const watch = async () => {
      setAdBusy(true); setAdErr('');
      try { setAdNonce(await NA.watchAd()); } catch (e) { setAdErr((e && e.message) || 'No pudimos mostrar el anuncio. Inténtalo de nuevo.'); }
      setAdBusy(false);
    };
    return (
      <Fragment>
        <h1>Pregúntale a Lumia Tarot</h1>
        <Empty title="Ya hiciste tu lectura gratis de hoy"
          action={<div class="row center">
            {canAd && <button class="btn primary lg" onClick={watch} disabled={adBusy} aria-busy={adBusy ? 'true' : 'false'}>{adBusy && <span class="spin" aria-hidden="true" />}Ver un anuncio corto → 1 lectura más</button>}
            <a class={'btn ' + (canAd ? 'secondary' : 'primary')} href={href('diario')}>Releer mis lecturas</a>
            {!canAd && <a class="btn secondary" href={href('carta-del-dia')}>Mi carta del día</a>}
          </div>}>
          <p class="muted">{canAd
            ? 'Mira un anuncio corto y recibe otra lectura de tres cartas. Hoy puedes hacerlo ' + me.ads_left + (me.ads_left === 1 ? ' vez más.' : ' veces más.')
            : 'Tienes una lectura gratis cada día. Mañana te espera otra.'}</p>
          {adErr && <p class="error" role="alert">{adErr}</p>}
        </Empty>
      </Fragment>
    );
  }

  const tooLong = q.length > MAXQ;
  const ok = q.trim().length >= 5 && !tooLong;

  const togglePick = (i) => {
    if (picks.includes(i)) setPicks(picks.filter((p) => p !== i));
    else if (picks.length < 3) setPicks([...picks, i]);
  };
  const send = async () => {
    setBusy(true); setErr('');
    try {
      const r = await createReading({ question: q.trim(), topic, spread: 'pasado-presente-futuro', picks, ad_nonce: adNonce });
      setAdNonce('');
      setReading(r); setShown(0); setStep('reveal');
      try { sessionStorage.removeItem('luna_q'); } catch (e) { /* ignore */ }
    } catch (e) { setErr(e.message || 'No pudimos sacar tus cartas. Inténtalo de nuevo.'); }
    setBusy(false);
  };

  if (step === 'question') {
    return (
      <Fragment>
        <h1>Pregúntale a Lumia Tarot</h1>
        <p class="lead">Escribe con calma lo que quieres entender. Después elegirás tres cartas boca abajo.</p>
        <form class="ask" onSubmit={(e) => { e.preventDefault(); if (ok) setStep('pick'); }}>
          <label class="field" for="luna-q"><strong>Tu pregunta</strong></label>
          <textarea id="luna-q" value={q} onInput={(e) => setQ(e.currentTarget.value)} rows="4" aria-describedby="luna-q-count luna-q-tip"
            placeholder="Por ejemplo: ¿Qué necesito entender de mi situación en el trabajo?" aria-invalid={tooLong ? 'true' : 'false'} />
          <p id="luna-q-count" class={'counter small ' + (tooLong ? 'error' : 'muted')}>{q.length} / {MAXQ}</p>
          <p id="luna-q-tip" class="small muted">Las preguntas abiertas funcionan mejor que las de sí o no.</p>
          <p class="field"><strong>Tema</strong></p>
          <div class="chips wrap" role="radiogroup" aria-label="Tema de tu pregunta" onKeyDown={radioKeys(TOPICS, topic, setTopic)}>
            {TOPICS.map(([k, label]) => (
              <button type="button" class="chip" role="radio" aria-checked={topic === k ? 'true' : 'false'} tabindex={topic === k ? 0 : -1} onClick={() => setTopic(k)}>{label}</button>
            ))}
          </div>
          <div class="panel spread-info">
            <p class="xs muted">Tu tirada</p>
            <p><strong>Pasado, presente y futuro</strong> · 3 cartas</p>
            <ol class="slots">{POSITIONS.map((p) => <li class="slot"><span class="xs muted">{p}</span></li>)}</ol>
            <p class="small price-note"><Icon name="sparkles" size={16} /> {adNonce ? 'Lectura extra desbloqueada con tu anuncio. ¡Gracias!' : <Fragment>Gratis · {me && me.free_left > 1 ? 'te quedan ' + me.free_left + ' lecturas hoy' : '1 lectura al día con tu cuenta'}. No se cobra nada.</Fragment>}</p>
          </div>
          <button class="btn primary lg" type="submit" disabled={!ok}>Barajar las cartas</button>
        </form>
      </Fragment>
    );
  }

  if (step === 'pick') {
    return (
      <Fragment>
        <h1>Elige tres cartas</h1>
        <p class="lead">Concéntrate en tu pregunta y toca las tres cartas que te llamen.</p>
        <p class="pick-count" aria-live="polite" ref={live}>{picks.length < 3 ? `Carta ${picks.length + 1} de 3 · ${POSITIONS[picks.length]}` : 'Ya tienes tus tres cartas'}</p>
        <div class="velvet fan" role="group" aria-label="Cartas boca abajo">
          {Array.from({ length: FAN }, (_, i) => {
            const n = picks.indexOf(i);
            return (
              <button class={'fan-card' + (n >= 0 ? ' picked' : '')} aria-pressed={n >= 0 ? 'true' : 'false'}
                aria-label={n >= 0 ? `Carta ${i + 1}, elegida para ${POSITIONS[n]}` : `Carta ${i + 1} boca abajo`}
                disabled={picks.length >= 3 && n < 0} onClick={() => togglePick(i)}>
                <img src={BACK} alt="" width="350" height="600" />
                {n >= 0 && <span class="fan-n">{n + 1}</span>}
              </button>
            );
          })}
        </div>
        {err && <p class="error" role="alert">{err}</p>}
        <div class="row">
          <button class="btn primary lg" disabled={picks.length < 3 || busy} onClick={send} aria-busy={busy ? 'true' : 'false'}>
            {busy && <span class="spin" aria-hidden="true" />}Ver mis cartas
          </button>
          <button class="btn ghost" onClick={() => { setPicks([]); setStep('question'); }}>Cambiar la pregunta</button>
        </div>
      </Fragment>
    );
  }

  // reveal
  const done = reading && shown >= reading.cards.length;
  return (
    <Fragment>
      <h1>Tus cartas</h1>
      <p class="lead quote">“{reading.question}”</p>
      <ol class="velvet spread3" aria-live="polite">
        {reading.cards.map((c, i) => {
          const card = cards && cards[c.id];
          const on = i < shown && card;
          return (
            <li>
              <span class={'flip sm3' + (on ? ' on' : '')} aria-label={on ? `${c.position}: ${card.name}${c.reversed ? ', invertida' : ''}` : `${c.position}: boca abajo`}>
                <span class="face back"><img src={BACK} alt="" /></span>
                <span class="face front">{card && <img class={c.reversed ? 'rev' : ''} src={card.img} alt="" />}</span>
              </span>
              <span class="xs muted">{c.position}</span>
              {on && <span class="small">{card.name}{c.reversed ? ' · invertida' : ''}</span>}
            </li>
          );
        })}
      </ol>
      {done && <button class="btn primary lg" onClick={() => navigate('lectura/' + reading.token)}>Recibir mi lectura de Lumia Tarot</button>}
    </Fragment>
  );
}

// Lets the reader flag an AI reading that felt wrong or hurtful; a person at Luminanima reviews it.
function Report({ token }) {
  const [open, setOpen] = useState(false);
  const [why, setWhy] = useState('');
  const [state, setState] = useState('');
  if (state === 'sent') return <p class="small muted" role="status">Gracias. Recibimos tu reporte y una persona de Luminanima lo revisará.</p>;
  if (!open) return <button type="button" class="link small report-link" onClick={() => setOpen(true)}>Reportar esta lectura</button>;
  const send = async () => {
    setState('busy');
    try { await reportReading(token, why); setState('sent'); } catch (e) { setState('err'); }
  };
  return (
    <div class="panel report">
      <label class="field small" for="rep-why">¿Qué no estuvo bien en esta lectura? (opcional)</label>
      <textarea id="rep-why" maxLength={500} value={why} onInput={(e) => setWhy(e.target.value)} placeholder="Por ejemplo: dijo algo ofensivo o que no tiene sentido" />
      {state === 'err' && <p class="error small" role="alert">No pudimos enviar el reporte. Revisa tu internet e inténtalo de nuevo.</p>}
      <div class="row">
        <button type="button" class="btn secondary" disabled={state === 'busy'} onClick={send}>Enviar reporte</button>
        <button type="button" class="btn ghost" onClick={() => setOpen(false)}>Cancelar</button>
      </div>
    </div>
  );
}

// ---------- S08 reading
export function Reading({ token }) {
  const { cards } = useCards();
  const [r, setR] = useState(null);
  const [err, setErr] = useState('');
  const [tick, setTick] = useState(0);
  const started = useRef(Date.now());

  useEffect(() => {
    let alive = true;
    let timer;
    const poll = async () => {
      try {
        const x = await getReading(token);
        if (!alive) return;
        setR(x);
        if (x.status === 'generating') timer = setTimeout(poll, 3000);
      } catch (e) { if (alive) setErr(e.status === 404 ? 'notfound' : 'net'); }
    };
    (async () => {
      try {
        const x = await getReading(token);
        if (!alive) return;
        setR(x);
        if (x.status === 'drawn') {
          // generate runs on the server even if this tab closes; poll in parallel in case the request is cut
          timer = setTimeout(poll, 3000);
          const done = await generateReading(token);
          if (alive) { clearTimeout(timer); setR(done); }
        } else if (x.status === 'generating') {
          timer = setTimeout(poll, 3000);
        }
      } catch (e) { if (alive) { if (e.status === 404) setErr('notfound'); else timer = setTimeout(poll, 3000); } }
    })();
    return () => { alive = false; clearTimeout(timer); };
  }, [token, tick]);

  if (err === 'notfound') return <Empty title="No encontramos esta lectura" action={<a class="btn primary" href={href('diario')}>Ir a mi diario</a>}><p class="muted">Puede que sea de otra cuenta.</p></Empty>;
  if (!r || !cards) return <Fragment><div class="skel line" /><div class="skel line" /></Fragment>;

  const thumbs = (
    <ol class="read-cards">
      {r.cards.map((c) => (
        <li><TarotImg card={cards[c.id]} reversed={c.reversed} size="fill" thumb /><span class="xs muted">{c.position}</span></li>
      ))}
    </ol>
  );

  if (r.status === 'drawn' || r.status === 'generating') {
    return (
      <Fragment>
        <h1>Tu lectura</h1>
        <p class="lead quote">“{r.question}”</p>
        {thumbs}
        <Waiting reading={r} cards={cards} started={started.current} />
      </Fragment>
    );
  }
  if (r.status === 'failed') {
    return (
      <Fragment>
        <h1>Tu lectura</h1>
        {thumbs}
        <div class="error" role="alert">
          <p>No pudimos completar la lectura esta vez. No cuenta como tu lectura del día: tus cartas siguen guardadas.</p>
          <button class="btn secondary" onClick={() => { generateReading(token).then(setR, () => {}); setR({ ...r, status: 'generating' }); }}>Intentarlo de nuevo</button>
        </div>
      </Fragment>
    );
  }
  if (r.status === 'refused') {
    return (
      <Fragment>
        <h1>Tu lectura</h1>
        <div class="panel">
          <p>Lumia Tarot no puede leer las cartas sobre esta pregunta. No cuenta como tu lectura del día.</p>
          <p class="muted">Si estás pasando por un momento difícil, habla con alguien de confianza o con un profesional. En una emergencia, llama a los servicios de emergencia de tu país.</p>
          <a class="btn secondary" href={href('preguntar')}>Hacer otra pregunta</a>
        </div>
      </Fragment>
    );
  }

  const t = r.text || {};
  const date = new Date(r.created).toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <Fragment>
      <a class="back" href={href('diario')}><Icon name="left" size={18} />Mi diario</a>
      <h1>Tu lectura</h1>
      <p class="muted small">{date} · {r.spread}</p>
      <p class="lead quote">“{r.question}”</p>
      {t.safety_message && <div class="panel safety" role="note"><p>{t.safety_message}</p></div>}
      <article class="reading">
        {r.cards.map((c, i) => {
          const card = cards[c.id];
          const part = (t.cards || [])[i] || {};
          return (
            <section class="item">
              <a href={href('cartas/' + card.slug)} class="item-card"><TarotImg card={card} reversed={c.reversed} size="fill" thumb /></a>
              <div>
                <p class="xs muted">{c.position}</p>
                <h2>{card.name}{c.reversed && <span class="badge">Invertida</span>}</h2>
                <p>{part.reading}</p>
              </div>
            </section>
          );
        })}
        <section class="together">
          <h2>Lo que dicen juntas</h2>
          <p>{t.together}</p>
        </section>
        <section class="advice velvet">
          <h2>Un consejo de Lumia Tarot</h2>
          <p>{t.advice}</p>
        </section>
        <p class="foot-note small muted">{AI_NOTE}</p>
        <Report token={r.token} />
      </article>
      <div class="row">
        <a class="btn secondary" href={href('diario')}>Ver mi diario</a>
        <a class="btn ghost" href={href('carta-del-dia')}>Mi carta del día</a>
      </div>
    </Fragment>
  );
}

function Waiting({ reading, cards, started }) {
  const [i, setI] = useState(0);
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const a = setInterval(() => setI((x) => x + 1), 6000);
    const b = setTimeout(() => setSlow(true), Math.max(0, 60000 - (Date.now() - started)));
    return () => { clearInterval(a); clearTimeout(b); };
  }, []);
  const c = reading.cards[i % reading.cards.length];
  const card = cards[c.id];
  const kw = (c.reversed ? card.kw_rev : card.kw_up).split(',')[0];
  return (
    <div class="wait" role="status" aria-live="polite">
      <div class="flame" aria-hidden="true" /><div class="candle" aria-hidden="true" />
      <p><strong>Lumia Tarot está leyendo tus cartas.</strong></p>
      <p class="muted">{slow ? 'Casi está… Tu lectura se guardará en tu diario aunque cierres la app.' : 'Puede tardar hasta 60 segundos. No cierres esta pantalla.'}</p>
      <p class="small wait-line">{c.position}: {card.name}{c.reversed ? ' invertida' : ''} habla de {kw.trim()}…</p>
    </div>
  );
}

// ---------- S11 journal
export function Journal() {
  const { cards } = useCards();
  const [list, setList] = useState(null);
  const [fail, setFail] = useState(false);
  useEffect(() => { if (L.user) listReadings().then(setList, () => setFail(true)); }, []);
  if (!L.user) {
    return (
      <Fragment>
        <h1>Tu diario</h1>
        <Empty title="Guarda tus lecturas" action={<div class="row center"><a class="btn primary" href={L.login}>Iniciar sesión</a><a class="btn secondary" href={L.register}>Crear cuenta</a></div>}>
          <p class="muted">Con tu cuenta, tus lecturas quedan guardadas aquí para releerlas cuando quieras. Gratis, siempre.</p>
        </Empty>
      </Fragment>
    );
  }
  return (
    <Fragment>
      <h1>Tu diario</h1>
      {fail && <p class="error" role="alert">No pudimos cargar tu diario. Recarga la página.</p>}
      {!list && !fail && <Fragment><div class="skel line" /><div class="skel line" /><div class="skel line" /></Fragment>}
      {list && list.length === 0 && (
        <Empty title="Tu diario está esperando tu primera pregunta" action={<a class="btn primary" href={href('preguntar')}>Hacer mi pregunta</a>}>
          <p class="muted">Aquí se guardarán tus lecturas, con su fecha, para releerlas cuando quieras.</p>
        </Empty>
      )}
      {list && list.length > 0 && cards && (
        <ul class="journal">
          {list.map((r) => (
            <li><a href={href('lectura/' + r.token)}>
              <span class="j-cards" aria-hidden="true">{r.cards.map((c) => <img class={c.reversed ? 'rev' : ''} src={cards[c.id].thumb} alt="" />)}</span>
              <span class="j-text">
                <span class="xs muted">{new Date(r.created).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                <span class="j-q">{r.question}</span>
                <span class="small muted">{r.cards.map((c) => cards[c.id].name).join(' · ')}</span>
              </span>
            </a></li>
          ))}
        </ul>
      )}
    </Fragment>
  );
}
