<script setup lang="ts">
import {computed, ref} from 'vue';
import {ArrowRight, Compass, MapPin, Search} from 'lucide-vue-next';
import DestinationMedia from '@/components/DestinationMedia.vue';
import KhmerLotusDivider from '@/components/KhmerLotusDivider.vue';
import {useDestinations} from '@/composables/useDestinations';
import {useNavigation} from '@/composables/useNavigation';
import {DESTINATION_CATEGORIES} from '@/data/destinations';
import type {DestinationCategory} from '@/types/destination';

const {
  allDestinations,
  featuredDestinations,
  hiddenGemSpotlights,
  getCategoryCount,
  applyFilterPreset,
} = useDestinations();

const {navigate, openDestinationDetail} = useNavigation();

const heroSearch = ref('');

const primaryFeatured = computed(() => featuredDestinations.value[0]);
const secondaryFeatured = computed(() => featuredDestinations.value.slice(1, 3));

const exploreWithFilters = (options: {
  search?: string;
  category?: DestinationCategory | 'All';
  onlyHiddenGems?: boolean;
}) => {
  applyFilterPreset({
    search: options.search,
    category: options.category,
    tier: options.onlyHiddenGems ? 'Hidden Gem' : 'All',
  });
  navigate('destinations');
};

const handleQuickSearch = () => {
  exploreWithFilters({search: heroSearch.value.trim(), category: 'All'});
};
</script>

<template>
  <div>
    <!-- Hero Showcase -->
    <section class="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
      <div class="relative rounded-xl overflow-hidden border border-[#DDD5C4] bg-[#1C1B18]">
        <div class="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/10] w-full relative">
          <img
            src="/images/angkor_wat_sunrise_1795963539553.jpg"
            alt="Angkor Wat temple towers reflecting in the lotus pond at golden sunrise in Siem Reap, Cambodia"
            referrerpolicy="no-referrer"
            class="h-full w-full object-cover"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15"
            aria-hidden="true"
          />

          <div class="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 lg:p-14">
            <div class="max-w-2xl space-y-4">
              <p class="text-xs sm:text-sm font-medium tracking-wide text-[#E5D3A6]">
                Kingdom of Cambodia · Landmarks &amp; Provincial Gems
              </p>

              <h1
                class="font-display text-white font-semibold tracking-tight leading-[1.06] text-[clamp(2.25rem,4vw,3.75rem)] text-balance"
              >
                Journey Beyond the Familiar Across Cambodia
              </h1>

              <p class="text-sm sm:text-base text-[#EAE5DA] leading-relaxed max-w-xl">
                Cambo-Go curates organized travel guides to Cambodia’s celebrated
                heritage monuments alongside quiet mountain rivers, islands, and
                lesser-known provincial treasures.
              </p>

              <div class="pt-2 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  @click="exploreWithFilters({category: 'All'})"
                  class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#19684B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Destinations</span>
                  <ArrowRight class="w-4 h-4" />
                </button>

                <button
                  type="button"
                  @click="navigate('about')"
                  class="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5EFE2] hover:text-white underline underline-offset-4 decoration-[#C8B27A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Our Agency Story</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Search Bar -->
      <form
        @submit.prevent="handleQuickSearch"
        class="mt-5 bg-white border border-[#E3DDD0] rounded-lg p-3 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
        role="search"
        aria-label="Quick destination search"
      >
        <div class="relative flex-1 flex items-center">
          <Search
            class="w-4 h-4 text-[#5E5A50] absolute left-3.5 pointer-events-none"
            aria-hidden="true"
          />
          <input
            v-model="heroSearch"
            type="search"
            placeholder="Search by temple, island, province, or activity (e.g., Kampot, Waterfall, Koh Rong)..."
            aria-label="Search destinations by name or keyword"
            class="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F9F7F2] border border-[#E3DDD0] rounded-md text-[#1C1B18] placeholder:text-[#787366] focus:border-[#14533C] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          class="px-5 py-2.5 text-sm font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#0F3F2D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Search Destinations
        </button>
      </form>
    </section>

    <!-- Featured Collection -->
    <section class="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div class="space-y-1.5">
          <p class="text-xs font-medium text-[#8A6826]">Featured Collection</p>
          <h2
            class="font-display text-3xl sm:text-4xl font-semibold text-[#1C1B18] tracking-tight text-balance"
          >
            Signature Cambodian Landmarks
          </h2>
        </div>
        <button
          type="button"
          @click="exploreWithFilters({category: 'All'})"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14533C] hover:text-[#0F3F2D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>View All {{ allDestinations.length }} Destinations</span>
          <ArrowRight class="w-4 h-4" />
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <article
          v-if="primaryFeatured"
          class="lg:col-span-7 group bg-white border border-[#E3DDD0] rounded-lg overflow-hidden flex flex-col hover:border-[#B08A3E] transition-colors"
        >
          <button
            type="button"
            @click="openDestinationDetail(primaryFeatured)"
            class="text-left flex flex-col flex-1 cursor-pointer"
          >
            <DestinationMedia
              :destination="primaryFeatured"
              aspect-class="aspect-[16/10]"
              :zoom-on-hover="true"
              class-name="w-full border-b border-[#EFEAE0]"
            />
            <div class="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
              <div class="space-y-2.5">
                <div class="flex flex-wrap items-center gap-2 text-xs text-[#5E5A50]">
                  <span class="font-semibold text-[#14533C]">
                    {{ primaryFeatured.province }}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{{ primaryFeatured.category }}</span>
                  <span aria-hidden="true">·</span>
                  <span class="font-mono tabular-nums">
                    {{ primaryFeatured.suggestedDuration }}
                  </span>
                </div>

                <h3
                  class="font-display text-3xl font-semibold text-[#1C1B18] group-hover:text-[#14533C] transition-colors"
                >
                  {{ primaryFeatured.name }}
                </h3>

                <p class="text-sm sm:text-base text-[#5E5A50] leading-relaxed">
                  {{ primaryFeatured.summary }}
                </p>
              </div>

              <div
                class="pt-4 border-t border-[#F1EDE4] flex items-center justify-between text-xs font-semibold text-[#14533C]"
              >
                <span>Read Full Destination Guide</span>
                <ArrowRight
                  class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </div>
            </div>
          </button>
        </article>

        <div class="lg:col-span-5 flex flex-col gap-6">
          <article
            v-for="dest in secondaryFeatured"
            :key="dest.id"
            class="group flex-1 bg-white border border-[#E3DDD0] rounded-lg overflow-hidden flex flex-col sm:flex-row hover:border-[#B08A3E] transition-colors"
          >
            <button
              type="button"
              @click="openDestinationDetail(dest)"
              class="text-left flex flex-col sm:flex-row w-full flex-1 cursor-pointer"
            >
              <div
                class="sm:w-44 shrink-0 border-b sm:border-b-0 sm:border-r border-[#EFEAE0]"
              >
                <DestinationMedia
                  :destination="dest"
                  aspect-class="aspect-[4/3] sm:aspect-auto sm:h-full"
                  :zoom-on-hover="true"
                  class-name="h-full w-full"
                />
              </div>
              <div class="p-5 flex-1 flex flex-col justify-between gap-3">
                <div class="space-y-1.5">
                  <div class="flex flex-wrap items-center gap-1.5 text-xs text-[#5E5A50]">
                    <span class="font-medium text-[#14533C]">{{ dest.province }}</span>
                    <span aria-hidden="true">·</span>
                    <span>{{ dest.category }}</span>
                  </div>
                  <h3
                    class="font-display text-2xl font-semibold text-[#1C1B18] leading-snug group-hover:text-[#14533C] transition-colors"
                  >
                    {{ dest.name }}
                  </h3>
                  <p class="text-sm text-[#5E5A50] leading-relaxed line-clamp-2">
                    {{ dest.summary }}
                  </p>
                </div>
                <div class="flex items-center gap-1.5 text-xs font-semibold text-[#14533C]">
                  <span>Explore Guide</span>
                  <ArrowRight
                    class="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </button>
          </article>
        </div>
      </div>
    </section>

    <div class="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-16">
      <KhmerLotusDivider />
    </div>

    <!-- Categories -->
    <section
      id="categories-section"
      class="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-14"
    >
      <div class="max-w-2xl space-y-2 mb-8">
        <p class="text-xs font-medium text-[#8A6826]">Explore by Theme</p>
        <h2
          class="font-display text-3xl sm:text-4xl font-semibold text-[#1C1B18] tracking-tight text-balance"
        >
          Five Ways to Experience Cambodia
        </h2>
        <p class="text-sm sm:text-base text-[#5E5A50] leading-relaxed">
          Select a tourism category to filter our collection of historical citadels,
          royal heritage, coastal islands, and wilderness escapes.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <button
          v-for="(cat, index) in DESTINATION_CATEGORIES"
          :key="cat.id"
          type="button"
          @click="exploreWithFilters({category: cat.id})"
          class="group text-left bg-white border border-[#E3DDD0] rounded-lg p-5 flex flex-col justify-between gap-4 hover:border-[#14533C] transition-colors cursor-pointer"
        >
          <div class="space-y-2.5">
            <div
              class="flex items-center justify-between text-xs font-mono tabular-nums text-[#8A6826]"
            >
              <span>0{{ index + 1 }}</span>
              <span>
                {{ getCategoryCount(cat.id) }}
                {{ getCategoryCount(cat.id) === 1 ? 'Place' : 'Places' }}
              </span>
            </div>
            <h3
              class="font-display text-2xl font-semibold text-[#1C1B18] group-hover:text-[#14533C] transition-colors"
            >
              {{ cat.label }}
            </h3>
            <p class="text-xs text-[#5E5A50] leading-relaxed">
              {{ cat.description }}
            </p>
          </div>

          <div
            class="pt-2 border-t border-[#F1EDE4] flex items-center justify-between text-xs font-semibold text-[#14533C]"
          >
            <span>Browse {{ cat.id }}</span>
            <ArrowRight
              class="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
            />
          </div>
        </button>
      </div>
    </section>

    <!-- Hidden Gems -->
    <section class="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
      <div class="bg-[#F1EDE4] border border-[#DDD5C4] rounded-xl p-6 sm:p-10">
        <div
          class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div class="space-y-1.5 max-w-2xl">
            <p class="text-xs font-medium text-[#8A6826]">Provincial Hidden Gems</p>
            <h2
              class="font-display text-3xl sm:text-4xl font-semibold text-[#1C1B18] tracking-tight text-balance"
            >
              Discover Lesser-Known Treasures
            </h2>
            <p class="text-sm sm:text-base text-[#5E5A50] leading-relaxed">
              Many travelers visit only Siem Reap and Phnom Penh. Cambo-Go brings
              spotlight to peaceful regional wonders across Kampong Thom, Kratie,
              Kampot, and Mondulkiri.
            </p>
          </div>

          <button
            type="button"
            @click="exploreWithFilters({onlyHiddenGems: true, category: 'All'})"
            class="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#14533C] bg-white border border-[#D8D0C0] rounded-md hover:border-[#14533C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Compass class="w-4 h-4" />
            <span>Filter Hidden Gems</span>
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article
            v-for="gem in hiddenGemSpotlights"
            :key="gem.id"
            class="group bg-white border border-[#E3DDD0] rounded-lg overflow-hidden flex flex-col hover:border-[#B08A3E] transition-colors"
          >
            <button
              type="button"
              @click="openDestinationDetail(gem)"
              class="text-left flex flex-col flex-1 cursor-pointer"
            >
              <DestinationMedia
                :destination="gem"
                aspect-class="aspect-[4/3]"
                :zoom-on-hover="true"
                class-name="w-full border-b border-[#EFEAE0]"
              />
              <div class="p-5 flex-1 flex flex-col justify-between gap-3">
                <div class="space-y-1.5">
                  <div class="flex items-center gap-1.5 text-xs text-[#5E5A50]">
                    <MapPin class="w-3.5 h-3.5 text-[#14533C]" aria-hidden="true" />
                    <span class="font-medium text-[#14533C]">{{ gem.province }}</span>
                    <span aria-hidden="true">·</span>
                    <span>{{ gem.category }}</span>
                  </div>
                  <h3
                    class="font-display text-2xl font-semibold text-[#1C1B18] group-hover:text-[#14533C] transition-colors"
                  >
                    {{ gem.name }}
                  </h3>
                  <p class="text-sm text-[#5E5A50] leading-relaxed line-clamp-2">
                    {{ gem.summary }}
                  </p>
                </div>
                <div class="pt-2 flex items-center gap-1.5 text-xs font-semibold text-[#14533C]">
                  <span>Discover Details</span>
                  <ArrowRight
                    class="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </button>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>
