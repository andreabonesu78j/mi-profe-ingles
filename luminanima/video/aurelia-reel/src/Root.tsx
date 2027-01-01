import React from 'react';
import {Composition} from 'remotion';
import {AureliaReel} from './AureliaReel';
import {ReelV2} from './ReelV2';
import {ThreeCards} from './ThreeCards';
import {BRAND, daily, three} from './series';
import {Promo, PROMO_FRAMES} from './Promo';
export const Root: React.FC = () => (
  <>
    <Composition id="AureliaReel" component={AureliaReel} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="ReelV2" component={ReelV2} durationInFrames={450} fps={30} width={1080} height={1920}
      defaultProps={{brand: BRAND, card: 'estrella.webp', cardName: 'La Estrella', message: 'la esperanza vuelve'}} />
    {daily.map((d) => (
      <Composition key={d.id} id={d.id} component={ReelV2} durationInFrames={450} fps={30} width={1080} height={1920}
        defaultProps={{brand: BRAND, card: d.card, cardName: d.cardName, message: d.message, l1: d.l1, l2: d.l2, music: 'ambient.wav'}} />
    ))}
    {three.map((t) => (
      <Composition key={t.id} id={t.id} component={ThreeCards} durationInFrames={620} fps={30} width={1080} height={1920}
        defaultProps={{brand: BRAND, l1: t.l1, l2: t.l2, question: t.question, cards: t.cards as any, closing: t.closing, music: 'ambient-3cartas.wav'}} />
    ))}
    <Composition id="PromoPlay" component={Promo} durationInFrames={PROMO_FRAMES} fps={30} width={1920} height={1080} />
  </>
);
