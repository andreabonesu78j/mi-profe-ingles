import React from 'react';
import {Composition} from 'remotion';
import {AureliaReel} from './AureliaReel';
export const Root: React.FC = () => (
  <Composition id="AureliaReel" component={AureliaReel} durationInFrames={300} fps={30} width={1080} height={1920} />
);
