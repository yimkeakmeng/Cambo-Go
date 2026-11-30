import React from 'react';
import {ArrowRight} from 'lucide-react';
import {Destination} from '../types/destination';
import {DestinationMedia} from './DestinationMedia';

interface DestinationCardProps {
  destination: Destination;
  onSelect: (destination: Destination) => void;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({
  destination,
  onSelect,
}) => {
  return (
    <article className="group bg-white border border-[#E3DDD0] rounded-lg overflow-hidden flex flex-col transition-colors duration-200 hover:border-[#B08A3E]">
      <button
        type="button"
        onClick={() => onSelect(destination)}
        className="text-left flex flex-col flex-1 cursor-pointer focus-visible:outline-offset-[-2px]"
      >
        <DestinationMedia
          destination={destination}
          aspectClass="aspect-[4/3]"
          zoomOnHover
          className="w-full border-b border-[#EFEAE0]"
        />

        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            {/* Unboxed metadata with subtle typographic separators */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#5E5A50]">
              <span className="font-medium text-[#14533C]">{destination.province}</span>
              <span aria-hidden="true">·</span>
              <span>{destination.category}</span>
              {destination.isHiddenGem && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#8A6826] font-medium">Hidden Gem</span>
                </>
              )}
            </div>

            <h3 className="font-display text-2xl font-semibold text-[#1C1B18] leading-snug group-hover:text-[#14533C] transition-colors">
              {destination.name}
            </h3>

            <p className="text-sm text-[#5E5A50] leading-relaxed line-clamp-3">
              {destination.summary}
            </p>
          </div>

          <div className="pt-3 border-t border-[#F1EDE4] flex items-center justify-between text-xs font-semibold text-[#14533C]">
            <span>View Destination Guide</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </div>
        </div>
      </button>
    </article>
  );
};
