import React from 'react';
import {Composition} from 'remotion';
import episode from '../../seasons/s01-cidade-aberta/ep01-caxias-do-sul/data.json';
import {Episode01Caxias} from './compositions/s01/Episode01Caxias';

export const Root: React.FC = () => {
  return (
    <Composition
      id="Episode01Caxias"
      component={Episode01Caxias}
      durationInFrames={episode.durationInFrames}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
