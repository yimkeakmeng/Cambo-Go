'use client';

import React, {useEffect} from 'react';
import {useSearchParams} from 'next/navigation';
import {RotateCcw, Search, X} from 'lucide-react';
import {DestinationCard} from '@/components/DestinationCard';
import {KhmerLotusDivider} from '@/components/KhmerMotifs';
import {useDestinationExplorer} from '@/composables/useDestinationExplorer';
import {DESTINATION_CATEGORIES} from '@/data/destinations';
import {DestinationCategory, DiscoveryTier} from '@/types/destination';

export const DestinationsClient: React.FC = () => {
  const searchParams = useSearchParams();
  const explorer = useDestinationExplorer();

  const {
    allDestinations,
    provinces,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedProvince,
    setSelectedProvince,
    discoveryTier,
    setDiscoveryTier,
    filteredDestinations,
    hasActiveFilters,
    clearFilters,
  } = explorer;

  useEffect(() => {
    const q = searchParams.get('q');
    const cat = searchParams.get('category') as DestinationCategory | null;
    const tier = searchParams.get('tier') as DiscoveryTier | null;

    if (q !== null) setSearchQuery(q);
    if (cat && DESTINATION_CATEGORIES.some((c) => c.id === cat)) {
      setSelectedCategory(cat);
    }
    if (tier === 'Popular' || tier === 'Hidden Gem' || tier === 'All') {
      setDiscoveryTier(tier);
    }
  }, [searchParams, setSearchQuery, setSelectedCategory, setDiscoveryTier]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
      <div className="max-w-2xl space-y-2.5 mb-8">
        <p className="text-xs font-medium text-[#8A6826]">Destination Discovery</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1B18] tracking-tight text-balance">
          Explore Cambodia’s Provinces &amp; Landmarks
        </h1>
        <p className="text-sm sm:text-base text-[#5E5A50] leading-relaxed">
          Browse popular architectural icons and lesser-known hidden gems across the
          Kingdom. Filter by tourism category, geographical province, or search by
          keyword.
        </p>
      </div>

      <div className="bg-white border border-[#E3DDD0] rounded-xl p-4 sm:p-6 space-y-5 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-6 relative">
            <Search
              className="w-4 h-4 text-[#5E5A50] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search destination name, province, or keyword..."
              aria-label="Search destinations"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#F9F7F2] border border-[#E3DDD0] rounded-md text-[#1C1B18] placeholder:text-[#787366] focus:border-[#14533C] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5E5A50] hover:text-[#1C1B18] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="md:col-span-3">
            <label htmlFor="province-filter" className="sr-only">
              Filter by Province
            </label>
            <select
              id="province-filter"
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-[#F9F7F2] border border-[#E3DDD0] rounded-md text-[#1C1B18] focus:border-[#14533C] focus:outline-none cursor-pointer"
            >
              <option value="All">All Provinces ({provinces.length})</option>
              {provinces.map((prov) => (
                <option key={prov} value={prov}>
                  {prov}
                </option>
              ))}
            </select>
          </div>

          <div
            className="md:col-span-3 flex items-center gap-1 p-1 bg-[#F1EDE4] rounded-md"
            role="group"
            aria-label="Filter by landmark popularity"
          >
            {(['All', 'Popular', 'Hidden Gem'] as DiscoveryTier[]).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setDiscoveryTier(tier)}
                className={`flex-1 py-1.5 px-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  discoveryTier === tier
                    ? 'bg-white text-[#14533C] font-semibold shadow-xs'
                    : 'text-[#5E5A50] hover:text-[#1C1B18]'
                }`}
              >
                {tier === 'Hidden Gem' ? 'Hidden' : tier}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-[#F1EDE4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter by destination category"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-[#14533C] text-white'
                  : 'bg-[#F1EDE4] text-[#5E5A50] hover:text-[#1C1B18]'
              }`}
            >
              All Categories
            </button>
            {DESTINATION_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#14533C] text-white'
                    : 'bg-[#F1EDE4] text-[#5E5A50] hover:text-[#1C1B18]'
                }`}
              >
                {cat.id}
              </button>
            ))}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A6826] hover:text-[#1C1B18] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between mb-6 text-sm text-[#5E5A50]">
        <p className="font-mono tabular-nums text-xs">
          Showing {filteredDestinations.length} of {allDestinations.length} destinations
        </p>
        {selectedCategory !== 'All' && (
          <p className="text-xs text-[#14533C] font-medium">
            Category: {selectedCategory}
          </p>
        )}
      </div>

      {filteredDestinations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-[#E3DDD0] rounded-xl p-10 sm:p-14 text-center max-w-xl mx-auto my-8 space-y-4">
          <KhmerLotusDivider className="max-w-xs mx-auto" />
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1B18]">
            No Matching Destinations Found
          </h2>
          <p className="text-sm text-[#5E5A50] leading-relaxed">
            We could not find any Cambodian destinations matching your current search
            {searchQuery.trim() ? ` (“${searchQuery}”)` : ''} and filter selection. Try
            broadening your province or clearing active filters.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#0F3F2D] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset All Filters</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
