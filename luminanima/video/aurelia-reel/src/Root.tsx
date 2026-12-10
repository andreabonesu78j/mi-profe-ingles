import React from 'react';
import {Composition} from 'remotion';
import {AureliaReel} from './AureliaReel';
import {ReelV2} from './ReelV2';
export const Root: React.FC = () => (
  <>
    <Composition id="AureliaReel" component={AureliaReel} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="ReelV2" component={ReelV2} durationInFrames={450} fps={30} width={1080} height={1920}
      defaultProps={{brand: 'Tarot de Luminanima'}} />
  </>
);
