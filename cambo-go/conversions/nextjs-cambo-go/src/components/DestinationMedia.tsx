'use client';

import React, {useState} from 'react';
import {Destination} from '@/types/destination';
import {EditorialDestinationPlate} from './KhmerMotifs';

interface DestinationMediaProps {
  destination: Destination;
  className?: string;
  aspectClass?: string;
  zoomOnHover?: boolean;
}

export const DestinationMedia: React.FC<DestinationMediaProps> = ({
  destination,
  className = '',
  aspectClass = 'aspect-[4/3]',
  zoomOnHover = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(destination.imageUrl) && !hasError;

  return (
    <div className={`relative overflow-hidden bg-[#EFEAE0] ${aspectClass} ${className}`}>
      {showImage ? (
        <img
          src={destination.imageUrl}
          alt={`${destination.name} in ${destination.province}, Cambodia`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${
            zoomOnHover
              ? 'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]'
              : ''
          }`}
        />
      ) : (
        <EditorialDestinationPlate
          plateType={destination.svgPlateType}
          title={destination.name}
          province={destination.province}
          className={
            zoomOnHover
              ? 'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]'
              : ''
          }
        />
      )}
    </div>
  );
};
