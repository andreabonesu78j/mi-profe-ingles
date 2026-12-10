import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring} from 'remotion';
import {GOLD, GOLD_SOFT, IVORY, INK, clamp, ease, ramp, goldText, fontCss, Motes, Intro, Portrait, Outro, CardBack} from './ReelV2';

type Pick = {img: string; name: string; meaning: string};
export type ThreeProps = {brand: string; l1: string; l2: string; question: string; cards: [Pick, Pick, Pick]; closing: string; music: string};

const POS = ['Pasado', 'Presente', 'Futuro'];
// Escena: tirada de tres cartas que se voltean una a una
const Spread: React.FC<{question: string; cards: [Pick, Pick, Pick]}> = ({question, cards}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const W = 290, H = 493;
  const fadeIn = ramp(f, 0, 12);
  const head = ramp(f, 4, 26);
  const flipAt = [50, 95, 140];
  const out = 1 - ramp(f, 192, 204);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 0%, #4a1c3d 0%, #3a1530 35%, #0d1210 82%)', opacity: fadeIn * out}}>
      <AbsoluteFill style={{background: 'linear-gradient(100deg, rgba(255,214,140,0) 30%, rgba(255,226,170,0.26) 50%, rgba(255,214,140,0) 70%)', filter: 'blur(26px)', mixBlendMode: 'screen'}} />
      <Motes count={45} seed="t" />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 200, textAlign: 'center', padding: '200px 70px 0'}}>
        <div style={{fontFamily: 'Manrope', color: GOLD, letterSpacing: 10, fontSize: 28, textTransform: 'uppercase', opacity: head}}>Tu pregunta</div>
        <div style={{fontFamily: 'Cormorant', fontWeight: 600, fontSize: 78, lineHeight: 1.1, color: GOLD_SOFT, marginTop: 14, opacity: head, transform: `translateY(${(1 - head) * 24}px)`}}>“{question}”</div>
      </AbsoluteFill>
      {cards.map((c, k) => {
        const s = spring({frame: f - 10 - k * 7, fps, config: {damping: 14, mass: 0.8}});
        const cx = 540 + (k - 1) * 340;
        const flip = interpolate(f, [flipAt[k], flipAt[k] + 26], [0, 180], {...clamp, easing: ease});
        const lit = ramp(f, flipAt[k] + 10, flipAt[k] + 34);
        const y = 1030 - H / 2 + (1 - s) * 900;
        return (
          <React.Fragment key={k}>
            <div style={{position: 'absolute', left: cx - 200, top: 1030 - 200, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,214,140,.42), rgba(255,214,140,0) 62%)', opacity: lit}} />
            <div style={{position: 'absolute', left: cx - W / 2, top: y - 70, width: W, textAlign: 'center', fontFamily: 'Manrope', fontSize: 30, letterSpacing: 6, textTransform: 'uppercase', color: GOLD, opacity: s}}>{POS[k]}</div>
            <div style={{position: 'absolute', left: cx - W / 2, top: y, width: W, height: H, perspective: 1600, transform: `scale(${0.96 + 0.06 * lit})`}}>
              <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${flip}deg)`}}>
                <CardBack />
                <div style={{position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', boxShadow: '0 0 50px rgba(255,214,140,.5), 0 0 0 2px rgba(214,175,91,.8)'}}>
                  <Img src={staticFile(c.img)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                </div>
              </div>
            </div>
            <div style={{position: 'absolute', left: cx - 165, top: y + H + 26, width: 330, textAlign: 'center', opacity: lit, transform: `translateY(${(1 - lit) * 16}px)`}}>
              <div style={{fontFamily: 'Cormorant', fontWeight: 600, fontSize: 44, color: IVORY, lineHeight: 1.05}}>{c.name}</div>
              <div style={{fontFamily: 'Manrope', fontSize: 28, color: GOLD_SOFT, marginTop: 8, lineHeight: 1.25}}>{c.meaning}</div>
            </div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

// Escena: cómo funciona (tres pasos)
const Steps: React.FC = () => {
  const f = useCurrentFrame();
  const steps = ['Escribe tu pregunta', 'Elige tres cartas', 'Recibe tu lectura al momento'];
  const out = 1 - ramp(f, 80, 92);
  return (
    <AbsoluteFill style={{background: INK, opacity: ramp(f, 0, 10) * out, justifyContent: 'center', padding: '0 110px'}}>
      <Motes count={40} seed="st" speedMul={0.7} />
      <div style={{fontFamily: 'Cormorant', fontWeight: 600, fontSize: 84, color: GOLD_SOFT, marginBottom: 50, opacity: ramp(f, 10, 24)}}>Así de fácil</div>
      {steps.map((t, i) => { const a = ramp(f, 20 + i * 14, 36 + i * 14);
        return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 34, marginBottom: 44, opacity: a, transform: `translateX(${(1 - a) * -40}px)`}}>
          <div style={{width: 84, height: 84, borderRadius: '50%', border: `3px solid ${GOLD}`, display: 'grid', placeItems: 'center', fontFamily: 'Cormorant', fontSize: 52, color: GOLD}}>{i + 1}</div>
          <div style={{fontFamily: 'Manrope', fontSize: 46, color: IVORY}}>{t}</div>
        </div>; })}
    </AbsoluteFill>
  );
};

export const ThreeCards: React.FC<ThreeProps> = ({brand, l1, l2, question, cards, closing, music}) => (
  <AbsoluteFill style={{background: INK}}>
    <style>{fontCss}</style>
    <Audio src={staticFile(music)} />
    <Sequence from={0} durationInFrames={95}><Intro brand={brand} /></Sequence>
    <Sequence from={80} durationInFrames={190}><Portrait l1={l1} l2={l2} /></Sequence>
    <Sequence from={258} durationInFrames={210}><Spread question={question} cards={cards} /></Sequence>
    <Sequence from={460} durationInFrames={95}><Steps /></Sequence>
    <Sequence from={545} durationInFrames={75}><Outro brand={brand} line={closing} /></Sequence>
  </AbsoluteFill>
);
