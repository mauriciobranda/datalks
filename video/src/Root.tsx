import React from 'react';
import {Composition} from 'remotion';
import {Episode01Caxias} from './compositions/Episode01Caxias';

export const Root: React.FC = () => {
  return (
    <Composition
      id="Episode01Caxias"
      component={Episode01Caxias}
      durationInFrames={2550}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
