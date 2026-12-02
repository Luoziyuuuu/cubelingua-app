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
const CafeArtwork = lazy(() =>
  import('./CafeArtwork').then((m) => ({
    default: m.CafeArtwork,
  }))
);
const OfficeArtwork = lazy(() =>
  import('./OfficeArtwork').then((m) => ({
    default: m.OfficeArtwork,
  }))
);
const RestaurantArtwork = lazy(() =>
  import('./RestaurantArtwork').then((m) => ({
    default: m.RestaurantArtwork,
  }))
);
const HotelArtwork = lazy(() =>
  import('./HotelArtwork').then((m) => ({
    default: m.HotelArtwork,
  }))
);
const SubwayArtwork = lazy(() =>
  import('./SubwayArtwork').then((m) => ({
    default: m.SubwayArtwork,
  }))
);
const SupermarketArtwork = lazy(() =>
  import('./SupermarketArtwork').then((m) => ({
    default: m.SupermarketArtwork,
  }))
);
const GymArtwork = lazy(() =>
  import('./GymArtwork').then((m) => ({
    default: m.GymArtwork,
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
    if (sceneId === 'pharmacy') return <PharmacyArtwork className={className} />;
    if (sceneId === 'airport') return <AirportArtwork className={className} />;
    if (sceneId === 'cafe') return <CafeArtwork className={className} />;
    if (sceneId === 'office') return <OfficeArtwork className={className} />;
    if (sceneId === 'restaurant') return <RestaurantArtwork className={className} />;
    if (sceneId === 'hotel') return <HotelArtwork className={className} />;
    if (sceneId === 'subway') return <SubwayArtwork className={className} />;
    if (sceneId === 'supermarket') return <SupermarketArtwork className={className} />;
    if (sceneId === 'gym') return <GymArtwork className={className} />;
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
