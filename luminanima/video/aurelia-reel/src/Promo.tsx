import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring} from 'remotion';
import {GOLD, GOLD_SOFT, IVORY, INK, clamp, ease, ramp, goldText, fontCss, Motes, Intro, CardBack} from './ReelV2';

// Video promocional horizontal (16:9) para la ficha de Google Play, con voz.
const BG = 'radial-gradient(ellipse at 50% 0%, #4a1c3d 0%, #3a1530 38%, #0d1210 85%)';
const Beam: React.FC<{o?: number}> = ({o = 1}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: 'linear-gradient(110deg, rgba(255,214,140,0) 22%, rgba(255,226,170,0.30) 40%, rgba(255,214,140,0) 58%)',
    mixBlendMode: 'screen', filter: 'blur(30px)', opacity: o * (0.55 + 0.35 * Math.sin(f / 22)), transform: `translateX(${interpolate(f, [0, 300], [-160, 160])}px)`}} />;
};

// Escena 2: la guía a la izquierda, la pregunta a la derecha
const Guide: React.FC = () => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const zoom = interpolate(f, [0, durationInFrames], [1.04, 1.2], {easing: ease});
  const flick = 0.75 + 0.25 * Math.sin(f / 3.1) * Math.sin(f / 5.3 + 1) + 0.1 * (random(`fl${Math.floor(f / 2)}`) - 0.5);
  const l1 = '¿Tienes una pregunta'.split(' '), l2 = 'que no te deja dormir?'.split(' ');
  const out = 1 - ramp(f, durationInFrames - 14, durationInFrames);
  return (
    <AbsoluteFill style={{background: INK, opacity: ramp(f, 0, 14) * out}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 1080, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '46% 26%'}}>
          <Img src={staticFile('aurelia.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%'}} />
          <div style={{position: 'absolute', left: 560, top: 150, width: 320, height: 320, borderRadius: '50%', mixBlendMode: 'screen', opacity: flick,
            background: 'radial-gradient(circle, rgba(255,200,110,0.5) 0%, rgba(255,170,80,0) 65%)'}} />
        </div>
        <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(13,18,16,0) 55%, rgba(13,18,16,1) 100%)'}} />
        <div style={{position: 'absolute', left: 28, bottom: 22, color: 'rgba(243,236,224,0.65)', fontFamily: 'Manrope', fontSize: 20}}>Imagen ilustrativa (IA)</div>
      </div>
      <Beam o={0.7} />
      <Motes count={45} seed="g" />
      <AbsoluteFill style={{left: 900, width: 960, justifyContent: 'center'}}>
        <div style={{fontFamily: 'Cormorant', fontWeight: 600, fontSize: 96, lineHeight: 1.08, color: IVORY}}>
          {l1.map((w, i) => { const a = ramp(f, 18 + i * 6, 38 + i * 6);
            return <span key={i} style={{display: 'inline-block', marginRight: 24, opacity: a, transform: `translateY(${(1 - a) * 24}px)`, filter: `blur(${(1 - a) * 6}px)`}}>{w}</span>; })}
          <br />
          {l2.map((w, i) => { const a = ramp(f, 50 + i * 6, 70 + i * 6);
            return <span key={i} style={{display: 'inline-block', marginRight: 24, opacity: a, transform: `translateY(${(1 - a) * 24}px)`, filter: `blur(${(1 - a) * 6}px)`, color: GOLD_SOFT}}>{w}</span>; })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Escena 3: pregunta + tres cartas que se voltean (Pasado, Presente, Futuro)
const CARDS = [
  {img: 'cards/09-el-ermitano.webp', pos: 'Pasado', name: 'El Ermitaño', meaning: 'lo pensaste a solas'},
  {img: 'cards/10-la-rueda-de-la-fortuna.webp', pos: 'Presente', name: 'La Rueda', meaning: 'el cambio ya se mueve'},
  {img: 'cards/19-el-sol.webp', pos: 'Futuro', name: 'El Sol', meaning: 'claridad que llega'},
];
const Spread: React.FC = () => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const W = 250, H = 425, CY = 560;
  const typed = '¿Debo cambiar de trabajo?';
  const chars = Math.floor(interpolate(f, [48, 95], [0, typed.length], clamp));
  const flipAt = [252, 276, 300];
  const out = 1 - ramp(f, durationInFrames - 14, durationInFrames);
  return (
    <AbsoluteFill style={{background: BG, opacity: ramp(f, 0, 12) * out}}>
      <Beam />
      <Motes count={50} seed="s" />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 70, textAlign: 'center'}}>
        <div style={{fontFamily: 'Manrope', color: GOLD, letterSpacing: 10, fontSize: 24, textTransform: 'uppercase', opacity: ramp(f, 4, 20)}}>Tu pregunta</div>
        <div style={{fontFamily: 'Cormorant', fontWeight: 600, fontSize: 70, color: GOLD_SOFT, marginTop: 8, minHeight: 84}}>
          “{typed.slice(0, chars)}{chars < typed.length ? <span style={{opacity: Math.floor(f / 8) % 2}}>|</span> : '”'}
        </div>
      </AbsoluteFill>
      {CARDS.map((c, k) => {
        const s = spring({frame: f - 108 - k * 9, fps, config: {damping: 14, mass: 0.8}});
        const cx = 960 + (k - 1) * 420;
        const flip = interpolate(f, [flipAt[k], flipAt[k] + 24], [0, 180], {...clamp, easing: ease});
        const lit = ramp(f, flipAt[k] + 10, flipAt[k] + 32);
        const y = CY - H / 2 + (1 - s) * 800;
        return (
          <React.Fragment key={k}>
            <div style={{position: 'absolute', left: cx - 190, top: CY - 190, width: 380, height: 380, borderRadius: '50%', opacity: lit,
              background: 'radial-gradient(circle, rgba(255,214,140,.42), rgba(255,214,140,0) 62%)'}} />
            <div style={{position: 'absolute', left: cx - W / 2, top: y, width: W, height: H, perspective: 1600, transform: `scale(${0.96 + 0.06 * lit})`}}>
              <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${flip}deg)`}}>
                <CardBack />
                <div style={{position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)',
                  boxShadow: '0 0 50px rgba(255,214,140,.5), 0 0 0 2px rgba(214,175,91,.8)'}}>
                  <Img src={staticFile(c.img)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                </div>
              </div>
            </div>
            <div style={{position: 'absolute', left: cx - 200, top: y + H + 20, width: 400, textAlign: 'center', opacity: s}}>
              <div style={{fontFamily: 'Manrope', fontSize: 24, letterSpacing: 6, textTransform: 'uppercase', color: GOLD}}>{c.pos}</div>
              <div style={{opacity: lit, transform: `translateY(${(1 - lit) * 14}px)`}}>
                <div style={{fontFamily: 'Cormorant', fontWeight: 600, fontSize: 40, color: IVORY, marginTop: 4}}>{c.name}</div>
                <div style={{fontFamily: 'Manrope', fontSize: 24, color: GOLD_SOFT, marginTop: 2}}>{c.meaning}</div>
              </div>
            </div>
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', right: 30, bottom: 22, color: 'rgba(243,236,224,0.6)', fontFamily: 'Manrope', fontSize: 20}}>Lecturas escritas con ayuda de IA</div>
    </AbsoluteFill>
  );
};

// Escena 4: la app en el teléfono (pantallas reales)
const Phone: React.FC<{src: string; label: string; at: number; x: number}> = ({src, label, at, x}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - at, fps, config: {damping: 15, mass: 0.9}});
  const PW = 380, PH = 676;
  return (
    <>
      <div style={{position: 'absolute', left: x - PW / 2 - 12, top: 150 + (1 - s) * 700, width: PW + 24, height: PH + 24, borderRadius: 52,
        background: '#050706', boxShadow: '0 40px 90px -30px rgba(0,0,0,.95), 0 0 0 2px rgba(214,175,91,.5), 0 0 60px rgba(255,214,140,.15)', opacity: s}}>
        <div style={{position: 'absolute', inset: 12, borderRadius: 42, overflow: 'hidden'}}>
          <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: x - 260, top: 860 + (1 - s) * 60, width: 520, textAlign: 'center', opacity: ramp(f, at + 10, at + 26),
        fontFamily: 'Cormorant', fontWeight: 600, fontSize: 46, color: GOLD_SOFT}}>{label}</div>
    </>
  );
};
const AppScreens: React.FC = () => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const out = 1 - ramp(f, durationInFrames - 14, durationInFrames);
  return (
    <AbsoluteFill style={{background: BG, opacity: ramp(f, 0, 12) * out}}>
      <Beam o={0.6} />
      <Motes count={40} seed="a" speedMul={0.8} />
      <Phone src="screens/2-carta-del-dia.png" label="Tu carta del día" at={16} x={480} />
      <Phone src="screens/4-lectura.png" label="Tu diario de lecturas" at={100} x={960} />
      <Phone src="screens/6-cartas.png" label="Las 78 cartas" at={160} x={1440} />
    </AbsoluteFill>
  );
};

// Escena 5: cierre
const Close: React.FC = () => {
  const f = useCurrentFrame();
  const a = ramp(f, 0, 18), b = ramp(f, 14, 34), c = ramp(f, 120, 145), d = ramp(f, 200, 225);
  const pulse = 1 + 0.03 * Math.sin(f / 6);
  const sweep = interpolate(f % 60, [0, 36], [-140, 140], clamp);
  return (
    <AbsoluteFill style={{background: INK, opacity: a}}>
      <Beam o={0.5} />
      <Motes count={70} seed="o" speedMul={0.7} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>
        <div style={{fontFamily: 'Cormorant', fontWeight: 600, fontSize: 150, lineHeight: 1, opacity: b, ...goldText(interpolate(f, [0, 120], [110, -60]))}}>Lumia Tarot</div>
        <div style={{fontFamily: 'Manrope', color: GOLD, letterSpacing: 10, fontSize: 28, textTransform: 'uppercase', marginTop: 16, opacity: b}}>de Luminanima.com</div>
        <div style={{fontFamily: 'Cormorant', fontWeight: 600, fontSize: 52, color: IVORY, marginTop: 40, opacity: c, transform: `translateY(${(1 - c) * 16}px)`}}>
          Las cartas no predicen tu destino: <span style={{color: GOLD_SOFT}}>te ayudan a mirarlo con calma.</span>
        </div>
        <div style={{marginTop: 50, opacity: d, transform: `scale(${pulse})`, position: 'relative', overflow: 'hidden', borderRadius: 999,
          background: GOLD, color: '#1b1408', fontFamily: 'Manrope', fontSize: 38, padding: '22px 56px'}}>
          Descárgala gratis en Google Play
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(100deg, transparent 30%, rgba(255,255,255,.6) 50%, transparent 70%)', transform: `translateX(${sweep}%)`}} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const PROMO_FRAMES = 1170;
export const Promo: React.FC = () => (
  <AbsoluteFill style={{background: INK}}>
    <style>{fontCss}</style>
    <Audio src={staticFile('ambient-promo.wav')} volume={(f) => (f > 1130 ? interpolate(f, [1130, 1170], [0.22, 0], clamp) : 0.22)} />
    <Sequence from={95}><Audio src={staticFile('vo/a.mp3')} /></Sequence>
    <Sequence from={262}><Audio src={staticFile('vo/b.mp3')} /></Sequence>
    <Sequence from={622}><Audio src={staticFile('vo/c.mp3')} /></Sequence>
    <Sequence from={880}><Audio src={staticFile('vo/d.mp3')} /></Sequence>
    <Sequence from={0} durationInFrames={95}><Intro brand="Lumia Tarot" /></Sequence>
    <Sequence from={82} durationInFrames={175}><Guide /></Sequence>
    <Sequence from={245} durationInFrames={370}><Spread /></Sequence>
    <Sequence from={603} durationInFrames={275}><AppScreens /></Sequence>
    <Sequence from={866} durationInFrames={304}><Close /></Sequence>
  </AbsoluteFill>
);
