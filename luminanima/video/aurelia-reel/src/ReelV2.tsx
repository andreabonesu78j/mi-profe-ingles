import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig, Easing, spring} from 'remotion';

export const GOLD = '#d6af5b', GOLD_SOFT = '#f1d9a0', INK = '#0d1210', IVORY = '#f3ece0';
export const ease = Easing.bezier(0.22, 0.61, 0.36, 1);
export const fontCss = `
@font-face{font-family:Cormorant;src:url(${staticFile('fonts/cormorant-garamond-latin-600-normal.woff2')}) format('woff2');font-weight:600}
@font-face{font-family:Manrope;src:url(${staticFile('fonts/manrope-latin-400-normal.woff2')}) format('woff2');font-weight:400}`;
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ramp = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: ease});

export const goldText = (shift: number): React.CSSProperties => ({
  background: `linear-gradient(100deg, ${GOLD_SOFT} 0%, #fff6df 40%, ${GOLD} 55%, ${GOLD_SOFT} 100%)`,
  backgroundSize: '220% 100%', backgroundPosition: `${shift}% 0`,
  WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent',
});

// Chispas que suben; con "pull" se juntan hacia un punto (las almas se reúnen)
export const Motes: React.FC<{count: number; seed: string; pull?: number; cx?: number; cy?: number; speedMul?: number}> = ({count, seed, pull = 0, cx = 540, cy = 960, speedMul = 1}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {new Array(count).fill(0).map((_, i) => {
        const speed = (0.8 + random(`${seed}s${i}`) * 2.4) * speedMul;
        const size = 4 + random(`${seed}r${i}`) * 12;
        const x0 = random(`${seed}x${i}`) * width;
        const H = height + 200;
        let y = ((random(`${seed}y${i}`) * H - frame * speed) % H + H) % H - 100;
        let x = x0 + Math.sin(frame / 40 + i) * 22;
        x = x + (cx - x) * pull; y = y + (cy - y) * pull;
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame / 9 + i * 1.7));
        return <div key={i} style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,234,184,1) 0%, rgba(255,200,120,0.35) 45%, rgba(255,200,120,0) 70%)', opacity: tw}} />;
      })}
    </AbsoluteFill>
  );
};

// Escena 1: las chispas se reúnen y aparece la marca
export const Intro: React.FC<{brand: string}> = ({brand}) => {
  const f = useCurrentFrame();
  const pull = interpolate(f, [0, 40], [0, 0.92], {...clamp, easing: Easing.in(Easing.cubic)});
  const burst = ramp(f, 38, 52);
  const title = ramp(f, 42, 70);
  const out = 1 - ramp(f, 78, 92);
  return (
    <AbsoluteFill style={{background: INK, opacity: out}}>
      <div style={{opacity: 1 - title * 0.85}}><Motes count={90} seed="intro" pull={pull * (1 - burst)} speedMul={0.6} /></div>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, rgba(255,220,150,${0.55 * burst * (1 - title * 0.6)}) 0%, rgba(255,200,120,0) ${20 + burst * 40}%)`}} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>
        <div style={{fontFamily: 'Manrope', color: GOLD, letterSpacing: 16, fontSize: 30, textTransform: 'uppercase', opacity: title}}>Luminanima</div>
        <div style={{fontFamily: 'Cormorant', fontWeight: 600, fontSize: 120, lineHeight: 1.02, marginTop: 24, padding: '0 60px',
          opacity: title, transform: `scale(${0.92 + 0.08 * title})`, filter: `blur(${(1 - title) * 12}px)`, ...goldText(interpolate(f, [40, 95], [120, -60]))}}>{brand}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Escena 2: la guía, con luz viva (lámpara que parpadea, humo, destellos)
const toFrame = (x: number, y: number) => ({x: x * 0.96 - 230.9, y: y * 0.96});
export const Portrait: React.FC<{l1?: string; l2?: string; l3?: string[]}> = ({l1 = 'Haz tu pregunta con calma…', l2 = 'las cartas te escuchan.', l3}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const scale = interpolate(f, [0, durationInFrames], [1.03, 1.28], {easing: ease});
  const pan = interpolate(f, [0, durationInFrames], [0, -18], {easing: ease});
  const flick = 0.75 + 0.25 * Math.sin(f / 3.1) * Math.sin(f / 5.3 + 1) + 0.1 * (random(`fl${Math.floor(f / 2)}`) - 0.5);
  const lamp = toFrame(1125, 480), neck = toFrame(868, 885), ring = toFrame(707, 770);
  const words = l1.split(' ');
  const words2 = l2.split(' ');
  const fadeIn = ramp(f, 0, 14);
  return (
    <AbsoluteFill style={{background: INK, opacity: fadeIn}}>
      <AbsoluteFill style={{transform: `scale(${scale}) translateY(${pan}px)`, transformOrigin: '48% 28%'}}>
        <Img src={staticFile('aurelia.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        {/* lámpara viva */}
        <div style={{position: 'absolute', left: lamp.x - 170, top: lamp.y - 170, width: 340, height: 340, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,200,110,0.55) 0%, rgba(255,170,80,0) 65%)', mixBlendMode: 'screen', opacity: flick}} />
        {/* destellos en joyas */}
        {[neck, ring].map((p, i) => {
          const s = Math.max(0, Math.sin((f - 40 - i * 55) / 14));
          return <div key={i} style={{position: 'absolute', left: p.x - 26, top: p.y - 26, width: 52, height: 52, opacity: s,
            background: 'radial-gradient(circle, #fff 0%, rgba(255,240,200,0.6) 18%, rgba(255,230,180,0) 55%)', transform: `rotate(${f * 2}deg) scale(${0.6 + s})`,
            clipPath: 'polygon(50% 0,56% 44%,100% 50%,56% 56%,50% 100%,44% 56%,0 50%,44% 44%)'}} />;
        })}
        {/* humo del incienso */}
        {new Array(6).fill(0).map((_, i) => {
          const life = ((f + i * 22) % 130) / 130;
          const p = toFrame(340 + Math.sin(life * 6 + i) * 30, 1430 - life * 520);
          return <div key={i} style={{position: 'absolute', left: p.x - 60, top: p.y - 60, width: 120, height: 120 + life * 80, borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(230,225,215,0.22) 0%, rgba(230,225,215,0) 65%)', filter: 'blur(8px)', opacity: Math.sin(life * Math.PI)}} />;
        })}
      </AbsoluteFill>
      {/* El Hilo de Luz que barre */}
      <AbsoluteFill style={{background: 'linear-gradient(115deg, rgba(255,214,140,0) 18%, rgba(255,214,140,0.28) 34%, rgba(255,226,170,0.42) 38%, rgba(255,214,140,0) 52%)',
        mixBlendMode: 'screen', opacity: 0.45 + 0.35 * (0.5 + 0.5 * Math.sin(f / 22)), filter: 'blur(30px)', transform: `translateX(${interpolate(f, [0, 240], [-120, 80])}px)`}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(13,18,16,0.65) 0%, rgba(13,18,16,0) 20%, rgba(13,18,16,0) 55%, rgba(13,18,16,0.9) 84%, rgba(13,18,16,1) 100%)'}} />
      <Motes count={55} seed="p" />
      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 230, textAlign: 'center'}}>
        <div style={{fontFamily: 'Cormorant', fontWeight: 600, fontSize: 92, color: IVORY, lineHeight: 1.1, padding: '0 70px'}}>
          {words.map((w, i) => { const a = ramp(f, 25 + i * 7, 45 + i * 7);
            return <span key={i} style={{display: 'inline-block', marginRight: 22, opacity: a, transform: `translateY(${(1 - a) * 26}px)`, filter: `blur(${(1 - a) * 6}px)`}}>{w}</span>; })}
          <br />
          {words2.map((w, i) => { const a = ramp(f, 95 + i * 7, 115 + i * 7);
            return <span key={i} style={{display: 'inline-block', marginRight: 22, opacity: a, transform: `translateY(${(1 - a) * 26}px)`, filter: `blur(${(1 - a) * 6}px)`, color: GOLD_SOFT}}>{w}</span>; })}
        </div>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 36, bottom: 30, color: 'rgba(243,236,224,0.6)', fontFamily: 'Manrope', fontSize: 22}}>Imagen ilustrativa (IA)</div>
    </AbsoluteFill>
  );
};

// Escena 3: tres cartas llegan; la del centro se voltea en la luz
export const CardBack: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, borderRadius: 18, backfaceVisibility: 'hidden', overflow: 'hidden',
    background: `radial-gradient(circle at 50% 50%, transparent 26%, rgba(214,175,91,.9) 26.6%, transparent 27.6%), radial-gradient(circle at 50% 50%, transparent 38%, rgba(214,175,91,.5) 38.6%, transparent 39.6%), linear-gradient(160deg,#18231d,#0b100d)`,
    boxShadow: '0 40px 70px -20px rgba(0,0,0,.9), 0 0 0 2px rgba(214,175,91,.55)'}}>
    <div style={{position: 'absolute', inset: 12, border: '2px solid rgba(214,175,91,.7)', borderRadius: 12}} />
    <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: GOLD, fontSize: 64}}>✦</div>
  </div>
);
const Cards: React.FC<{card: string; cardName: string; message: string}> = ({card, cardName, message}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const W = 300, H = 510;
  const flip = interpolate(f, [62, 92], [0, 180], {...clamp, easing: ease});
  const glow = ramp(f, 70, 100);
  const head = ramp(f, 4, 28);
  const label = ramp(f, 84, 100);
  const fadeIn = ramp(f, 0, 12);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 0%, #4a1c3d 0%, #3a1530 35%, #0d1210 82%)', opacity: fadeIn}}>
      <AbsoluteFill style={{background: 'linear-gradient(100deg, rgba(255,214,140,0) 36%, rgba(255,226,170,0.30) 49%, rgba(255,214,140,0) 62%)', filter: 'blur(26px)', mixBlendMode: 'screen', opacity: 0.6 + 0.4 * glow}} />
      <Motes count={50} seed="c" pull={glow * 0.15} cx={540} cy={1000} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 230, textAlign: 'center'}}>
        <div style={{fontFamily: 'Manrope', color: GOLD, letterSpacing: 12, fontSize: 28, textTransform: 'uppercase', opacity: head}}>Tu carta del día</div>
        <div style={{fontFamily: 'Cormorant', fontWeight: 600, fontSize: 96, color: GOLD_SOFT, marginTop: 14, opacity: head, transform: `translateY(${(1 - head) * 24}px)`}}>Elige con el corazón</div>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 540 - 380, top: 1000 - 380, width: 760, height: 760, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,214,140,.5), rgba(255,214,140,0) 60%)', opacity: glow}} />
      {[-1, 0, 1].map((k) => {
        const s = spring({frame: f - 14 - (k + 1) * 6, fps, config: {damping: 14, mass: 0.8}});
        const x = 540 + k * 330 * s - W / 2;
        const y = 1000 - H / 2 + (1 - s) * 900;
        const rot = k * 7 * s;
        const side = k !== 0 ? 1 - glow * 0.45 : 1;
        const lift = k === 0 ? -40 * glow : 0;
        return (
          <div key={k} style={{position: 'absolute', left: x, top: y + lift, width: W, height: H, perspective: 1600, opacity: side,
            transform: `rotate(${rot}deg) scale(${k === 0 ? 1 + 0.12 * glow : 1})`}}>
            <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${k === 0 ? flip : 0}deg)`}}>
              <CardBack />
              {k === 0 && <div style={{position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)',
                boxShadow: '0 0 60px rgba(255,214,140,.55), 0 0 0 2px rgba(214,175,91,.8)'}}>
                <Img src={staticFile(card)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              </div>}
            </div>
          </div>
        );
      })}
      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 300, textAlign: 'center'}}>
        <div style={{fontFamily: 'Cormorant', fontWeight: 600, fontSize: 64, color: IVORY, opacity: label, transform: `translateY(${(1 - label) * 20}px)`}}>
          {cardName} · <span style={goldText(20)}>{message}</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Escena 4: llamada a la acción
export const Outro: React.FC<{brand: string; line?: string}> = ({brand, line = 'Tu lectura gratis cada día'}) => {
  const f = useCurrentFrame();
  const a = ramp(f, 0, 18), b = ramp(f, 12, 32), c = ramp(f, 24, 44);
  const pulse = 1 + 0.035 * Math.sin(f / 5);
  const sweep = interpolate(f % 50, [0, 30], [-140, 140], clamp);
  const out = 1 - ramp(f, 52, 65);
  return (
    <AbsoluteFill style={{background: INK, opacity: a * out}}>
      <Motes count={60} seed="o" speedMul={0.8} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>
        <div style={{fontFamily: 'Cormorant', fontWeight: 600, fontSize: 104, lineHeight: 1.05, padding: '0 70px', opacity: b, ...goldText(interpolate(f, [0, 75], [100, -60]))}}>{brand}</div>
        <div style={{fontFamily: 'Manrope', fontSize: 40, color: IVORY, marginTop: 30, opacity: b}}>{line}</div>
        <div style={{marginTop: 70, opacity: c, transform: `scale(${pulse})`, position: 'relative', overflow: 'hidden', borderRadius: 999,
          background: GOLD, color: '#1b1408', fontFamily: 'Manrope', fontSize: 44, padding: '30px 64px'}}>
          luminanima.com
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(100deg, transparent 30%, rgba(255,255,255,.6) 50%, transparent 70%)', transform: `translateX(${sweep}%)`}} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export type DailyProps = {brand: string; card: string; cardName: string; message: string; l1?: string; l2?: string; music?: string};
export const ReelV2: React.FC<DailyProps> = ({brand, card, cardName, message, l1, l2, music = 'ambient.wav'}) => (
  <AbsoluteFill style={{background: INK}}>
    <style>{fontCss}</style>
    <Audio src={staticFile(music)} />
    <Sequence from={0} durationInFrames={95}><Intro brand={brand} /></Sequence>
    <Sequence from={80} durationInFrames={200}><Portrait l1={l1} l2={l2} /></Sequence>
    <Sequence from={268} durationInFrames={127}><Cards card={card} cardName={cardName} message={message} /></Sequence>
    <Sequence from={385} durationInFrames={65}><Outro brand={brand} /></Sequence>
  </AbsoluteFill>
);
