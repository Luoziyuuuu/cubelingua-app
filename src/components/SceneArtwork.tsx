import React, { Suspense, lazy } from 'react';

const ConvenienceStoreArtwork = lazy(() =>
  import('./ConvenienceStoreArtwork').then((m) => ({
    default: m.ConvenienceStoreArtwork,
  }))
);
const PharmacyArtwork = lazy(() =>
  import('./PharmacyArtwork').then((m) => ({
    default: m.PharmacyArtwork,
  }))
);
const AirportArtwork = lazy(() =>
  import('./AirportArtwork').then((m) => ({
    default: m.AirportArtwork,
  }))
);

interface SceneArtworkProps {
  sceneId: string;
  className?: string;
}

export const SceneArtwork: React.FC<SceneArtworkProps> = ({
  sceneId,
  className = 'w-full h-full',
}) => {
  const renderScene = () => {
    if (sceneId === 'pharmacy') {
      return <PharmacyArtwork className={className} />;
    }
    if (sceneId === 'airport') {
      return <AirportArtwork className={className} />;
    }
    return <ConvenienceStoreArtwork className={className} />;
  };

  return (
    <Suspense
      fallback={
        <div
          style={{
            aspectRatio: '1000 / 1100',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#475569',
            fontWeight: 700,
          }}
        >
          載入場景插畫中...
        </div>
      }
    >
      {renderScene()}
    </Suspense>
  );
};
