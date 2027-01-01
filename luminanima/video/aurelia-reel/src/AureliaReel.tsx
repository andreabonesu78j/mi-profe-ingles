import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

const GOLD = '#d6af5b', GOLD_SOFT = '#f1d9a0', INK = '#0d1210';
const fontCss = `
@font-face{font-family:Cormorant;src:url(${staticFile('fonts/cormorant-garamond-latin-600-normal.woff2')}) format('woff2');font-weight:600}
@font-face{font-family:Manrope;src:url(${staticFile('fonts/manrope-latin-400-normal.woff2')}) format('woff2');font-weight:400}`;

// Chispas doradas que suben ("las almas"); posiciones deterministas por semilla
const Motes: React.FC<{count: number}> = ({count}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {new Array(count).fill(0).map((_, i) => {
        const speed = 0.8 + random(`s${i}`) * 2.2;
        const size = 4 + random(`r${i}`) * 10;
        const x0 = random(`x${i}`) * width;
        const y = ((random(`y${i}`) * (height + 200)) - frame * speed + (height + 200) * 4) % (height + 200) - 100;
        const x = x0 + Math.sin(frame / 40 + i) * 22;
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(frame / 9 + i * 1.7));
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: size, height: size, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,232,180,1) 0%, rgba(255,200,120,0.35) 45%, rgba(255,200,120,0) 70%)',
          opacity: tw, filter: 'blur(0.5px)'}} />;
      })}
    </AbsoluteFill>
  );
};

export const AureliaReel: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const ease = Easing.bezier(0.22, 0.61, 0.36, 1);
  // Acercamiento lento hacia su rostro (Ken Burns)
  const scale = interpolate(frame, [0, durationInFrames], [1.02, 1.34], {easing: ease});
  const fadeIn = interpolate(frame, [0, 24], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [durationInFrames - 20, durationInFrames], [1, 0], {extrapolateLeft: 'clamp'});
  const beam = 0.45 + 0.35 * (0.5 + 0.5 * Math.sin(frame / 22));
  const t1 = interpolate(frame, [30, 60], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const t2 = interpolate(frame, [55, 90], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const t3 = interpolate(frame, [190, 225], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const shimmer = interpolate(frame, [60, 300], [120, -120]);

  return (
    <AbsoluteFill style={{background: INK, opacity: fadeIn * fadeOut}}>
      <style>{fontCss}</style>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img src={staticFile('aurelia.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover',
          transform: `scale(${scale})`, transformOrigin: '48% 28%'}} />
      </AbsoluteFill>
      {/* El Hilo de Luz */}
      <AbsoluteFill style={{background: 'linear-gradient(115deg, rgba(255,214,140,0) 18%, rgba(255,214,140,0.30) 34%, rgba(255,226,170,0.42) 38%, rgba(255,214,140,0) 52%)',
        mixBlendMode: 'screen', opacity: beam, filter: 'blur(30px)'}} />
      {/* viñeta para leer los textos */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(13,18,16,0.75) 0%, rgba(13,18,16,0) 22%, rgba(13,18,16,0) 55%, rgba(13,18,16,0.92) 85%, rgba(13,18,16,1) 100%)'}} />
      <Motes count={70} />
      <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 120, fontFamily: 'Manrope'}}>
        <div style={{opacity: t1, transform: `translateY(${(1 - t1) * 20}px)`, color: GOLD, letterSpacing: 14, fontSize: 30, textTransform: 'uppercase'}}>Luminanima</div>
      </AbsoluteFill>
      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 210, textAlign: 'center'}}>
        <div style={{opacity: t2, transform: `translateY(${(1 - t2) * 30}px)`, fontFamily: 'Cormorant', fontWeight: 600, fontSize: 112, lineHeight: 1,
          background: `linear-gradient(100deg, ${GOLD_SOFT} 0%, #fff6df 40%, ${GOLD} 55%, ${GOLD_SOFT} 100%)`, backgroundSize: '220% 100%',
          backgroundPosition: `${shimmer}% 0`, WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
          Tu carta te espera
        </div>
        <div style={{opacity: t3, transform: `translateY(${(1 - t3) * 20}px)`, marginTop: 34, fontFamily: 'Manrope', color: '#f3ece0', fontSize: 38}}>
          Tarot gratis cada día · luminanima.com
        </div>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 36, bottom: 30, color: 'rgba(243,236,224,0.6)', fontFamily: 'Manrope', fontSize: 22}}>Imagen ilustrativa (IA)</div>
    </AbsoluteFill>
  );
};
