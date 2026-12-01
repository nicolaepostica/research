import React from 'react';
import {Composition} from 'remotion';
import {Episode, totalFrames} from './Episode';
export const RemotionRoot: React.FC = () => (
  <Composition id="Teapa1" component={Episode} durationInFrames={totalFrames} fps={30} width={1080} height={1920} />
);
