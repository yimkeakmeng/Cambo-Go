import React, {useState} from 'react';
import {ArrowRight, Compass, MapPin, Search} from 'lucide-react';
import {DESTINATION_CATEGORIES, DESTINATIONS} from '../data/destinations';
import {Destination, DestinationCategory, PageRoute} from '../types/destination';
import {DestinationMedia} from './DestinationMedia';
import {KhmerLotusDivider} from './KhmerMotifs';

interface HomePageProps {
  onSelectDestination: (destination: Destination) => void;
  onExploreWithFilters: (options: {
    search?: string;
    category?: DestinationCategory | 'All';
    onlyHiddenGems?: boolean;
  }) => void;
  onNavigate: (route: PageRoute) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectDestination,
  onExploreWithFilters,
  onNavigate,
}) => {
  const [heroSearch, setHeroSearch] = useState('');

  const featuredDestinations = DESTINATIONS.filter((d) => d.isFeatured);
  const hiddenGemSpotlights = DESTINATIONS.filter((d) => d.isHiddenGem && !d.isFeatured).slice(
    0,
    3,
  );
  const primaryFeatured = featuredDestinations[0];
  const secondaryFeatured = featuredDestinations.slice(1, 3);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onExploreWithFilters({search: heroSearch.trim(), category: 'All'});
  };

  const getCategoryCount = (category: DestinationCategory) =>
    DESTINATIONS.filter((d) => d.category === category).length;

  return (
    <div>
      {/* FR-01: Hero Showcase — Modern + Khmer Classic Editorial */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="relative rounded-xl overflow-hidden border border-[#DDD5C4] bg-[#1C1B18]">
          <div className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/10] w-full relative">
            <img
              src="/src/assets/images/angkor_wat_sunrise_1795963539553.jpg"
              alt="Angkor Wat temple towers reflecting in the lotus pond at golden sunrise in Siem Reap, Cambodia"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            {/* Measured gradient scrim ensuring WCAG AA contrast across all frames */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15"
              aria-hidden="true"
            />

            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 lg:p-14">
              <div className="max-w-2xl space-y-4">
                <p className="text-xs sm:text-sm font-medium tracking-wide text-[#E5D3A6]">
                  Kingdom of Cambodia · Landmarks &amp; Provincial Gems
                </p>

                <h1 className="font-display text-white font-semibold tracking-tight leading-[1.06] text-[clamp(2.25rem,4vw,3.75rem)] text-balance">
                  Journey Beyond the Familiar Across Cambodia
                </h1>

                <p className="text-sm sm:text-base text-[#EAE5DA] leading-relaxed max-w-xl">
                  Cambo-Go curates organized travel guides to Cambodia’s celebrated
                  heritage monuments alongside quiet mountain rivers, islands, and
                  lesser-known provincial treasures.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => onExploreWithFilters({category: 'All'})}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#19684B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore Destinations</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5EFE2] hover:text-white underline underline-offset-4 decoration-[#C8B27A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Our Agency Story</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Search Strip below the Hero */}
        <form
          onSubmit={handleQuickSearch}
          className="mt-5 bg-white border border-[#E3DDD0] rounded-lg p-3 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          role="search"
          aria-label="Quick destination search"
        >
          <div className="relative flex-1 flex items-center">
            <Search
              className="w-4 h-4 text-[#5E5A50] absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={heroSearch}
              onChange={(e) => setHeroSearch(e.target.value)}
              placeholder="Search by temple, island, province, or activity (e.g., Kampot, Waterfall, Koh Rong)..."
              aria-label="Search destinations by name or keyword"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F9F7F2] border border-[#E3DDD0] rounded-md text-[#1C1B18] placeholder:text-[#787366] focus:border-[#14533C] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#0F3F2D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Search Destinations
          </button>
        </form>
      </section>

      {/* FR-09: Featured Destinations Asymmetric Editorial Showcase */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#8A6826]">Featured Collection</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1B18] tracking-tight text-balance">
              Signature Cambodian Landmarks
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onExploreWithFilters({category: 'All'})}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14533C] hover:text-[#0F3F2D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View All {DESTINATIONS.length} Destinations</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Primary Asymmetric Marquee Card */}
          {primaryFeatured && (
            <article className="lg:col-span-7 group bg-white border border-[#E3DDD0] rounded-lg overflow-hidden flex flex-col hover:border-[#B08A3E] transition-colors">
              <button
                type="button"
                onClick={() => onSelectDestination(primaryFeatured)}
                className="text-left flex flex-col flex-1 cursor-pointer"
              >
                <DestinationMedia
                  destination={primaryFeatured}
                  aspectClass="aspect-[16/10]"
                  zoomOnHover
                  className="w-full border-b border-[#EFEAE0]"
                />
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E5A50]">
                      <span className="font-semibold text-[#14533C]">
                        {primaryFeatured.province}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{primaryFeatured.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {primaryFeatured.suggestedDuration}
                      </span>
                    </div>

                    <h3 className="font-display text-3xl font-semibold text-[#1C1B18] group-hover:text-[#14533C] transition-colors">
                      {primaryFeatured.name}
                    </h3>

                    <p className="text-sm sm:text-base text-[#5E5A50] leading-relaxed">
                      {primaryFeatured.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#F1EDE4] flex items-center justify-between text-xs font-semibold text-[#14533C]">
                    <span>Read Full Destination Guide</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </button>
            </article>
          )}

          {/* Stacked Secondary Featured Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondaryFeatured.map((dest) => (
              <article
                key={dest.id}
                className="group flex-1 bg-white border border-[#E3DDD0] rounded-lg overflow-hidden flex flex-col sm:flex-row lg:flex-row hover:border-[#B08A3E] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onSelectDestination(dest)}
                  className="text-left flex flex-col sm:flex-row w-full flex-1 cursor-pointer"
                >
                  <div className="sm:w-44 lg:w-44 shrink-0 border-b sm:border-b-0 sm:border-r border-[#EFEAE0]">
                    <DestinationMedia
                      destination={dest}
                      aspectClass="aspect-[4/3] sm:aspect-auto sm:h-full"
                      zoomOnHover
                      className="h-full w-full"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#5E5A50]">
                        <span className="font-medium text-[#14533C]">{dest.province}</span>
                        <span aria-hidden="true">·</span>
                        <span>{dest.category}</span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#1C1B18] leading-snug group-hover:text-[#14533C] transition-colors">
                        {dest.name}
                      </h3>
                      <p className="text-sm text-[#5E5A50] leading-relaxed line-clamp-2">
                        {dest.summary}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#14533C]">
                      <span>Explore Guide</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-16">
        <KhmerLotusDivider />
      </div>

      {/* FR-05: Destination Categories */}
      <section
        id="categories-section"
        className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-14"
      >
        <div className="max-w-2xl space-y-2 mb-8">
          <p className="text-xs font-medium text-[#8A6826]">Explore by Theme</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1B18] tracking-tight text-balance">
            Five Ways to Experience Cambodia
          </h2>
          <p className="text-sm sm:text-base text-[#5E5A50] leading-relaxed">
            Select a tourism category to filter our collection of historical citadels,
            royal heritage, coastal islands, and wilderness escapes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {DESTINATION_CATEGORIES.map((cat, index) => {
            const count = getCategoryCount(cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onExploreWithFilters({category: cat.id})}
                className="group text-left bg-white border border-[#E3DDD0] rounded-lg p-5 flex flex-col justify-between gap-4 hover:border-[#14533C] transition-colors cursor-pointer"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#8A6826]">
                    <span>0{index + 1}</span>
                    <span>
                      {count} {count === 1 ? 'Place' : 'Places'}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#1C1B18] group-hover:text-[#14533C] transition-colors">
                    {cat.label}
                  </h3>
                  <p className="text-xs text-[#5E5A50] leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#F1EDE4] flex items-center justify-between text-xs font-semibold text-[#14533C]">
                  <span>Browse {cat.id}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Lesser-Known & Hidden Gems Section */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        <div className="bg-[#F1EDE4] border border-[#DDD5C4] rounded-xl p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-medium text-[#8A6826]">Provincial Hidden Gems</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1B18] tracking-tight text-balance">
                Discover Lesser-Known Treasures
              </h2>
              <p className="text-sm sm:text-base text-[#5E5A50] leading-relaxed">
                Many travelers visit only Siem Reap and Phnom Penh. Cambo-Go brings
                spotlight to peaceful regional wonders across Kampong Thom, Kratie,
                Kampot, and Mondulkiri.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onExploreWithFilters({onlyHiddenGems: true, category: 'All'})}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#14533C] bg-white border border-[#D8D0C0] rounded-md hover:border-[#14533C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              <span>Filter Hidden Gems</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hiddenGemSpotlights.map((gem) => (
              <article
                key={gem.id}
                className="group bg-white border border-[#E3DDD0] rounded-lg overflow-hidden flex flex-col hover:border-[#B08A3E] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onSelectDestination(gem)}
                  className="text-left flex flex-col flex-1 cursor-pointer"
                >
                  <DestinationMedia
                    destination={gem}
                    aspectClass="aspect-[4/3]"
                    zoomOnHover
                    className="w-full border-b border-[#EFEAE0]"
                  />
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs text-[#5E5A50]">
                        <MapPin className="w-3.5 h-3.5 text-[#14533C]" aria-hidden="true" />
                        <span className="font-medium text-[#14533C]">{gem.province}</span>
                        <span aria-hidden="true">·</span>
                        <span>{gem.category}</span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#1C1B18] group-hover:text-[#14533C] transition-colors">
                        {gem.name}
                      </h3>
                      <p className="text-sm text-[#5E5A50] leading-relaxed line-clamp-2">
                        {gem.summary}
                      </p>
                    </div>
                    <div className="pt-2 flex items-center gap-1.5 text-xs font-semibold text-[#14533C]">
                      <span>Discover Details</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
