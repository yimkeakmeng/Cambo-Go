import React from 'react';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Compass,
  MapPin,
  Navigation,
} from 'lucide-react';
import {DESTINATIONS} from '../data/destinations';
import {Destination} from '../types/destination';
import {DestinationCard} from './DestinationCard';
import {DestinationMedia} from './DestinationMedia';
import {KhmerLotusDivider} from './KhmerMotifs';

interface DestinationDetailViewProps {
  destination: Destination;
  onBack: () => void;
  onSelectDestination: (destination: Destination) => void;
  onInquire: (destinationName: string) => void;
}

export const DestinationDetailView: React.FC<DestinationDetailViewProps> = ({
  destination,
  onBack,
  onSelectDestination,
  onInquire,
}) => {
  const relatedDestinations = DESTINATIONS.filter(
    (d) =>
      d.id !== destination.id &&
      (d.category === destination.category || d.province === destination.province),
  ).slice(0, 3);

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
      {/* Back Navigation */}
      <div className="mb-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#5E5A50] hover:text-[#14533C] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Destinations</span>
        </button>
      </div>

      {/* Header & Unboxed Metadata */}
      <div className="space-y-3 mb-7">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E5A50]">
          <span className="font-semibold text-[#14533C]">{destination.province}</span>
          <span aria-hidden="true">·</span>
          <span>{destination.region}</span>
          <span aria-hidden="true">·</span>
          <span>{destination.category}</span>
          {destination.isHiddenGem && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#8A6826] font-medium">Hidden Gem</span>
            </>
          )}
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1B18] tracking-tight text-balance">
          {destination.name}
        </h1>

        <p className="text-sm text-[#8A6826] font-medium">
          {destination.khmerTitle}
        </p>
      </div>

      {/* Hero Visual Plate */}
      <div className="rounded-xl overflow-hidden border border-[#DDD5C4] bg-white mb-10">
        <DestinationMedia
          destination={destination}
          aspectClass="aspect-[16/9] lg:aspect-[21/10]"
          className="w-full"
        />
      </div>

      {/* Asymmetric Two-Column Information Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Main Narrative, Activities & Highlights */}
        <div className="lg:col-span-8 space-y-10">
          <section className="space-y-4">
            <h2 className="font-display text-3xl font-semibold text-[#1C1B18]">
              Overview &amp; Heritage Context
            </h2>
            <div className="space-y-4 text-base text-[#36332D] leading-[1.7] max-w-[68ch]">
              {destination.description.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>

          <KhmerLotusDivider />

          {/* Available Activities */}
          <section className="space-y-4">
            <h2 className="font-display text-3xl font-semibold text-[#1C1B18]">
              Available Activities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {destination.activities.map((activity, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#E3DDD0] rounded-lg p-4 flex items-start gap-3"
                >
                  <span className="font-mono tabular-nums text-xs font-medium text-[#8A6826] pt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <p className="text-sm text-[#1C1B18] leading-relaxed">{activity}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Architectural & Natural Highlights */}
          <section className="space-y-4">
            <h2 className="font-display text-3xl font-semibold text-[#1C1B18]">
              Notable Highlights
            </h2>
            <ul className="space-y-3 border-t border-[#E3DDD0] pt-4">
              {destination.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#36332D] leading-relaxed"
                >
                  <Compass
                    className="w-4 h-4 text-[#14533C] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Organized Travel Information Sidebar */}
        <aside className="lg:col-span-4 bg-white border border-[#E3DDD0] rounded-xl p-6 space-y-6">
          <div className="space-y-1 border-b border-[#F1EDE4] pb-4">
            <p className="text-xs font-medium text-[#8A6826]">Travel Advisory</p>
            <h2 className="font-display text-2xl font-semibold text-[#1C1B18]">
              Visitor Information
            </h2>
          </div>

          <dl className="space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#14533C] mt-0.5 shrink-0" aria-hidden="true" />
              <div className="space-y-0.5">
                <dt className="text-xs font-medium text-[#5E5A50]">Location &amp; Coordinates</dt>
                <dd className="text-[#1C1B18] font-medium">
                  {destination.province}, {destination.region}
                </dd>
                <dd className="font-mono tabular-nums text-xs text-[#5E5A50]">
                  {destination.coordinates}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-[#14533C] mt-0.5 shrink-0" aria-hidden="true" />
              <div className="space-y-0.5">
                <dt className="text-xs font-medium text-[#5E5A50]">Best Time to Visit</dt>
                <dd className="text-[#1C1B18] font-medium">{destination.bestSeason}</dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#14533C] mt-0.5 shrink-0" aria-hidden="true" />
              <div className="space-y-0.5">
                <dt className="text-xs font-medium text-[#5E5A50]">Suggested Stay</dt>
                <dd className="text-[#1C1B18] font-medium font-mono tabular-nums">
                  {destination.suggestedDuration}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Navigation
                className="w-4 h-4 text-[#14533C] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="space-y-0.5">
                <dt className="text-xs font-medium text-[#5E5A50]">Getting There</dt>
                <dd className="text-[#36332D] leading-relaxed">
                  {destination.gettingThere}
                </dd>
              </div>
            </div>
          </dl>

          <div className="pt-4 border-t border-[#F1EDE4] space-y-3">
            <button
              type="button"
              onClick={() => onInquire(destination.name)}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#0F3F2D] transition-colors cursor-pointer"
            >
              Inquire About This Destination
            </button>
            <p className="text-xs text-[#5E5A50] leading-relaxed text-center">
              Questions on routes or local guides? Send an inquiry directly to our
              Phnom Penh travel desk.
            </p>
          </div>
        </aside>
      </div>

      {/* Related Destinations */}
      {relatedDestinations.length > 0 && (
        <section className="pt-16 mt-16 border-t border-[#E3DDD0]">
          <div className="space-y-1.5 mb-7">
            <p className="text-xs font-medium text-[#8A6826]">Continue Discovering</p>
            <h2 className="font-display text-3xl font-semibold text-[#1C1B18]">
              Related Places in Cambodia
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedDestinations.map((rel) => (
              <DestinationCard
                key={rel.id}
                destination={rel}
                onSelect={onSelectDestination}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
