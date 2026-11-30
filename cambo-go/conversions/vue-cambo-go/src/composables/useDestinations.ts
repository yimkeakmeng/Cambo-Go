import {computed, ref} from 'vue';
import {DESTINATIONS, UNIQUE_PROVINCES} from '@/data/destinations';
import type {
  Destination,
  DestinationCategory,
  DiscoveryTier,
} from '@/types/destination';

export interface FilterPreset {
  search?: string;
  category?: DestinationCategory | 'All';
  province?: string;
  tier?: DiscoveryTier;
}

const searchQuery = ref('');
const selectedCategory = ref<DestinationCategory | 'All'>('All');
const selectedProvince = ref('All');
const discoveryTier = ref<DiscoveryTier>('All');

export function useDestinations() {
  const normalizedQuery = computed(() => searchQuery.value.trim().toLowerCase());

  const filteredDestinations = computed(() =>
    DESTINATIONS.filter((dest) => {
      const matchesCategory =
        selectedCategory.value === 'All' || dest.category === selectedCategory.value;

      const matchesProvince =
        selectedProvince.value === 'All' || dest.province === selectedProvince.value;

      const matchesTier =
        discoveryTier.value === 'All' ||
        (discoveryTier.value === 'Popular' && !dest.isHiddenGem) ||
        (discoveryTier.value === 'Hidden Gem' && dest.isHiddenGem);

      const q = normalizedQuery.value;
      const matchesSearch =
        q === '' ||
        dest.name.toLowerCase().includes(q) ||
        dest.khmerTitle.toLowerCase().includes(q) ||
        dest.province.toLowerCase().includes(q) ||
        dest.region.toLowerCase().includes(q) ||
        dest.category.toLowerCase().includes(q) ||
        dest.summary.toLowerCase().includes(q) ||
        dest.activities.some((a) => a.toLowerCase().includes(q));

      return matchesCategory && matchesProvince && matchesTier && matchesSearch;
    }),
  );

  const featuredDestinations = computed(() =>
    DESTINATIONS.filter((d) => d.isFeatured),
  );

  const hiddenGemSpotlights = computed(() =>
    DESTINATIONS.filter((d) => d.isHiddenGem && !d.isFeatured).slice(0, 3),
  );

  const hasActiveFilters = computed(
    () =>
      normalizedQuery.value !== '' ||
      selectedCategory.value !== 'All' ||
      selectedProvince.value !== 'All' ||
      discoveryTier.value !== 'All',
  );

  const getCategoryCount = (category: DestinationCategory) =>
    DESTINATIONS.filter((d) => d.category === category).length;

  const getRelatedDestinations = (current: Destination, limit = 3) =>
    DESTINATIONS.filter(
      (d) =>
        d.id !== current.id &&
        (d.category === current.category || d.province === current.province),
    ).slice(0, limit);

  const applyFilterPreset = (preset: FilterPreset) => {
    if (preset.search !== undefined) searchQuery.value = preset.search;
    if (preset.category !== undefined) selectedCategory.value = preset.category;
    selectedProvince.value = preset.province ?? 'All';
    discoveryTier.value = preset.tier ?? 'All';
  };

  const clearFilters = () => {
    searchQuery.value = '';
    selectedCategory.value = 'All';
    selectedProvince.value = 'All';
    discoveryTier.value = 'All';
  };

  return {
    allDestinations: DESTINATIONS,
    provinces: UNIQUE_PROVINCES,
    searchQuery,
    selectedCategory,
    selectedProvince,
    discoveryTier,
    filteredDestinations,
    featuredDestinations,
    hiddenGemSpotlights,
    hasActiveFilters,
    getCategoryCount,
    getRelatedDestinations,
    applyFilterPreset,
    clearFilters,
  };
}
