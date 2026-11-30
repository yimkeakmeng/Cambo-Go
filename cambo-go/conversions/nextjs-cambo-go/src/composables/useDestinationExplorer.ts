'use client';

import {useCallback, useMemo, useState} from 'react';
import {DESTINATIONS, UNIQUE_PROVINCES} from '@/data/destinations';
import {
  Destination,
  DestinationCategory,
  DiscoveryTier,
} from '@/types/destination';

export interface ExplorerPreset {
  search?: string;
  category?: DestinationCategory | 'All';
  province?: string;
  tier?: DiscoveryTier;
}

export function useDestinationExplorer(initial: ExplorerPreset = {}) {
  const [searchQuery, setSearchQuery] = useState(initial.search ?? '');
  const [selectedCategory, setSelectedCategory] = useState<
    DestinationCategory | 'All'
  >(initial.category ?? 'All');
  const [selectedProvince, setSelectedProvince] = useState<string>(
    initial.province ?? 'All',
  );
  const [discoveryTier, setDiscoveryTier] = useState<DiscoveryTier>(
    initial.tier ?? 'All',
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredDestinations = useMemo(() => {
    return DESTINATIONS.filter((dest) => {
      const matchesCategory =
        selectedCategory === 'All' || dest.category === selectedCategory;

      const matchesProvince =
        selectedProvince === 'All' || dest.province === selectedProvince;

      const matchesTier =
        discoveryTier === 'All' ||
        (discoveryTier === 'Popular' && !dest.isHiddenGem) ||
        (discoveryTier === 'Hidden Gem' && dest.isHiddenGem);

      const matchesSearch =
        normalizedQuery === '' ||
        dest.name.toLowerCase().includes(normalizedQuery) ||
        dest.khmerTitle.toLowerCase().includes(normalizedQuery) ||
        dest.province.toLowerCase().includes(normalizedQuery) ||
        dest.region.toLowerCase().includes(normalizedQuery) ||
        dest.category.toLowerCase().includes(normalizedQuery) ||
        dest.summary.toLowerCase().includes(normalizedQuery) ||
        dest.activities.some((a) => a.toLowerCase().includes(normalizedQuery));

      return matchesCategory && matchesProvince && matchesTier && matchesSearch;
    });
  }, [normalizedQuery, selectedCategory, selectedProvince, discoveryTier]);

  const hasActiveFilters =
    normalizedQuery !== '' ||
    selectedCategory !== 'All' ||
    selectedProvince !== 'All' ||
    discoveryTier !== 'All';

  const getRelatedDestinations = useCallback(
    (current: Destination, limit = 3) =>
      DESTINATIONS.filter(
        (d) =>
          d.id !== current.id &&
          (d.category === current.category || d.province === current.province),
      ).slice(0, limit),
    [],
  );

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedProvince('All');
    setDiscoveryTier('All');
  }, []);

  return {
    allDestinations: DESTINATIONS,
    provinces: UNIQUE_PROVINCES,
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
    getRelatedDestinations,
    clearFilters,
  };
}
