import React from 'react';
import { ConvenienceStoreArtwork } from './ConvenienceStoreArtwork';
import { PharmacyArtwork } from './PharmacyArtwork';
import { AirportArtwork } from './AirportArtwork';

interface SceneArtworkProps {
  sceneId: string;
  className?: string;
}

export const SceneArtwork: React.FC<SceneArtworkProps> = ({
  sceneId,
  className = 'w-full h-full',
}) => {
  if (sceneId === 'pharmacy') {
    return <PharmacyArtwork className={className} />;
  }
  if (sceneId === 'airport') {
    return <AirportArtwork className={className} />;
  }
  return <ConvenienceStoreArtwork className={className} />;
};
