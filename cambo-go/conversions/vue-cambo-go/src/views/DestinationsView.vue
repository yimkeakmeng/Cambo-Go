<script setup lang="ts">
import {RotateCcw, Search, X} from 'lucide-react';
import DestinationCard from '@/components/DestinationCard.vue';
import KhmerLotusDivider from '@/components/KhmerLotusDivider.vue';
import {useDestinations} from '@/composables/useDestinations';
import {useNavigation} from '@/composables/useNavigation';
import {DESTINATION_CATEGORIES} from '@/data/destinations';
import type {DiscoveryTier} from '@/types/destination';

const {
  allDestinations,
  provinces,
  searchQuery,
  selectedCategory,
  selectedProvince,
  discoveryTier,
  filteredDestinations,
  hasActiveFilters,
  clearFilters,
} = useDestinations();

const {openDestinationDetail} = useNavigation();
const tiers: DiscoveryTier[] = ['All', 'Popular', 'Hidden Gem'];
</script>

<template>
  <div class="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
    <div class="max-w-2xl space-y-2.5 mb-8">
      <p class="text-xs font-medium text-[#8A6826]">Destination Discovery</p>
      <h1
        class="font-display text-4xl sm:text-5xl font-semibold text-[#1C1B18] tracking-tight text-balance"
      >
        Explore Cambodia’s Provinces &amp; Landmarks
      </h1>
      <p class="text-sm sm:text-base text-[#5E5A50] leading-relaxed">
        Browse popular architectural icons and lesser-known hidden gems across the
        Kingdom. Filter by tourism category, geographical province, or search by
        keyword.
      </p>
    </div>

    <div class="bg-white border border-[#E3DDD0] rounded-xl p-4 sm:p-6 space-y-5 mb-8">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div class="md:col-span-6 relative">
          <Search
            class="w-4 h-4 text-[#5E5A50] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search destination name, province, or keyword..."
            aria-label="Search destinations"
            class="w-full pl-10 pr-9 py-2.5 text-sm bg-[#F9F7F2] border border-[#E3DDD0] rounded-md text-[#1C1B18] placeholder:text-[#787366] focus:border-[#14533C] focus:outline-none"
          />
          <button
            v-if="searchQuery"
            type="button"
            @click="searchQuery = ''"
            aria-label="Clear search query"
            class="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5E5A50] hover:text-[#1C1B18] cursor-pointer"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <div class="md:col-span-3">
          <label for="province-filter" class="sr-only">Filter by Province</label>
          <select
            id="province-filter"
            v-model="selectedProvince"
            class="w-full px-3.5 py-2.5 text-sm bg-[#F9F7F2] border border-[#E3DDD0] rounded-md text-[#1C1B18] focus:border-[#14533C] focus:outline-none cursor-pointer"
          >
            <option value="All">All Provinces ({{ provinces.length }})</option>
            <option v-for="prov in provinces" :key="prov" :value="prov">
              {{ prov }}
            </option>
          </select>
        </div>

        <div
          class="md:col-span-3 flex items-center gap-1 p-1 bg-[#F1EDE4] rounded-md"
          role="group"
          aria-label="Filter by landmark popularity"
        >
          <button
            v-for="tier in tiers"
            :key="tier"
            type="button"
            @click="discoveryTier = tier"
            :class="[
              'flex-1 py-1.5 px-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer',
              discoveryTier === tier
                ? 'bg-white text-[#14533C] font-semibold shadow-xs'
                : 'text-[#5E5A50] hover:text-[#1C1B18]',
            ]"
          >
            {{ tier === 'Hidden Gem' ? 'Hidden' : tier }}
          </button>
        </div>
      </div>

      <div
        class="pt-2 border-t border-[#F1EDE4] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div
          class="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter by destination category"
        >
          <button
            type="button"
            @click="selectedCategory = 'All'"
            :class="[
              'px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer',
              selectedCategory === 'All'
                ? 'bg-[#14533C] text-white'
                : 'bg-[#F1EDE4] text-[#5E5A50] hover:text-[#1C1B18]',
            ]"
          >
            All Categories
          </button>
          <button
            v-for="cat in DESTINATION_CATEGORIES"
            :key="cat.id"
            type="button"
            @click="selectedCategory = cat.id"
            :class="[
              'px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer',
              selectedCategory === cat.id
                ? 'bg-[#14533C] text-white'
                : 'bg-[#F1EDE4] text-[#5E5A50] hover:text-[#1C1B18]',
            ]"
          >
            {{ cat.id }}
          </button>
        </div>

        <button
          v-if="hasActiveFilters"
          type="button"
          @click="clearFilters"
          class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A6826] hover:text-[#1C1B18] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw class="w-3.5 h-3.5" />
          <span>Clear Filters</span>
        </button>
      </div>
    </div>

    <div class="flex items-center justify-between mb-6 text-sm text-[#5E5A50]">
      <p class="font-mono tabular-nums text-xs">
        Showing {{ filteredDestinations.length }} of {{ allDestinations.length }} destinations
      </p>
      <p v-if="selectedCategory !== 'All'" class="text-xs text-[#14533C] font-medium">
        Category: {{ selectedCategory }}
      </p>
    </div>

    <div
      v-if="filteredDestinations.length > 0"
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <DestinationCard
        v-for="destination in filteredDestinations"
        :key="destination.id"
        :destination="destination"
        @select="openDestinationDetail"
      />
    </div>

    <div
      v-else
      class="bg-white border border-[#E3DDD0] rounded-xl p-10 sm:p-14 text-center max-w-xl mx-auto my-8 space-y-4"
    >
      <KhmerLotusDivider class-name="max-w-xs mx-auto" />
      <h2 class="font-display text-2xl sm:text-3xl font-semibold text-[#1C1B18]">
        No Matching Destinations Found
      </h2>
      <p class="text-sm text-[#5E5A50] leading-relaxed">
        We could not find any Cambodian destinations matching your current search
        <template v-if="searchQuery.trim()"> (“{{ searchQuery }}”)</template>
        and filter selection. Try broadening your province or clearing active filters.
      </p>
      <div class="pt-2">
        <button
          type="button"
          @click="clearFilters"
          class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#0F3F2D] transition-colors cursor-pointer"
        >
          <RotateCcw class="w-4 h-4" />
          <span>Reset All Filters</span>
        </button>
      </div>
    </div>
  </div>
</template>
