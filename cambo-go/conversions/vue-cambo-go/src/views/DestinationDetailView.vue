<script setup lang="ts">
import {computed} from 'vue';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Compass,
  MapPin,
  Navigation,
} from 'lucide-vue-next';
import DestinationCard from '@/components/DestinationCard.vue';
import DestinationMedia from '@/components/DestinationMedia.vue';
import KhmerLotusDivider from '@/components/KhmerLotusDivider.vue';
import {useDestinations} from '@/composables/useDestinations';
import {useNavigation} from '@/composables/useNavigation';

const {
  selectedDestination,
  navigate,
  openDestinationDetail,
  inquireForDestination,
} = useNavigation();

const {getRelatedDestinations} = useDestinations();

const relatedDestinations = computed(() =>
  getRelatedDestinations(selectedDestination.value, 3),
);
</script>

<template>
  <div class="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
    <div class="mb-6">
      <button
        type="button"
        @click="navigate('destinations')"
        class="inline-flex items-center gap-2 text-sm font-medium text-[#5E5A50] hover:text-[#14533C] transition-colors cursor-pointer"
      >
        <ArrowLeft class="w-4 h-4" />
        <span>Back to Destinations</span>
      </button>
    </div>

    <div class="space-y-3 mb-7">
      <div class="flex flex-wrap items-center gap-2 text-xs text-[#5E5A50]">
        <span class="font-semibold text-[#14533C]">
          {{ selectedDestination.province }}
        </span>
        <span aria-hidden="true">·</span>
        <span>{{ selectedDestination.region }}</span>
        <span aria-hidden="true">·</span>
        <span>{{ selectedDestination.category }}</span>
        <template v-if="selectedDestination.isHiddenGem">
          <span aria-hidden="true">·</span>
          <span class="text-[#8A6826] font-medium">Hidden Gem</span>
        </template>
      </div>

      <h1
        class="font-display text-4xl sm:text-5xl font-semibold text-[#1C1B18] tracking-tight text-balance"
      >
        {{ selectedDestination.name }}
      </h1>

      <p class="text-sm text-[#8A6826] font-medium">
        {{ selectedDestination.khmerTitle }}
      </p>
    </div>

    <div class="rounded-xl overflow-hidden border border-[#DDD5C4] bg-white mb-10">
      <DestinationMedia
        :destination="selectedDestination"
        aspect-class="aspect-[16/9] lg:aspect-[21/10]"
        class-name="w-full"
      />
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div class="lg:col-span-8 space-y-10">
        <section class="space-y-4">
          <h2 class="font-display text-3xl font-semibold text-[#1C1B18]">
            Overview &amp; Heritage Context
          </h2>
          <div class="space-y-4 text-base text-[#36332D] leading-[1.7] max-w-[68ch]">
            <p v-for="(paragraph, idx) in selectedDestination.description" :key="idx">
              {{ paragraph }}
            </p>
          </div>
        </section>

        <KhmerLotusDivider />

        <section class="space-y-4">
          <h2 class="font-display text-3xl font-semibold text-[#1C1B18]">
            Available Activities
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div
              v-for="(activity, idx) in selectedDestination.activities"
              :key="idx"
              class="bg-white border border-[#E3DDD0] rounded-lg p-4 flex items-start gap-3"
            >
              <span
                class="font-mono tabular-nums text-xs font-medium text-[#8A6826] pt-0.5 shrink-0"
              >
                0{{ idx + 1 }}
              </span>
              <p class="text-sm text-[#1C1B18] leading-relaxed">{{ activity }}</p>
            </div>
          </div>
        </section>

        <section class="space-y-4">
          <h2 class="font-display text-3xl font-semibold text-[#1C1B18]">
            Notable Highlights
          </h2>
          <ul class="space-y-3 border-t border-[#E3DDD0] pt-4">
            <li
              v-for="(item, idx) in selectedDestination.highlights"
              :key="idx"
              class="flex items-start gap-3 text-sm sm:text-base text-[#36332D] leading-relaxed"
            >
              <Compass
                class="w-4 h-4 text-[#14533C] mt-1 shrink-0"
                aria-hidden="true"
              />
              <span>{{ item }}</span>
            </li>
          </ul>
        </section>
      </div>

      <aside class="lg:col-span-4 bg-white border border-[#E3DDD0] rounded-xl p-6 space-y-6">
        <div class="space-y-1 border-b border-[#F1EDE4] pb-4">
          <p class="text-xs font-medium text-[#8A6826]">Travel Advisory</p>
          <h2 class="font-display text-2xl font-semibold text-[#1C1B18]">
            Visitor Information
          </h2>
        </div>

        <dl class="space-y-5 text-sm">
          <div class="flex items-start gap-3">
            <MapPin class="w-4 h-4 text-[#14533C] mt-0.5 shrink-0" aria-hidden="true" />
            <div class="space-y-0.5">
              <dt class="text-xs font-medium text-[#5E5A50]">
                Location &amp; Coordinates
              </dt>
              <dd class="text-[#1C1B18] font-medium">
                {{ selectedDestination.province }}, {{ selectedDestination.region }}
              </dd>
              <dd class="font-mono tabular-nums text-xs text-[#5E5A50]">
                {{ selectedDestination.coordinates }}
              </dd>
            </div>
          </div>

          <div class="flex items-start gap-3">
            <Calendar class="w-4 h-4 text-[#14533C] mt-0.5 shrink-0" aria-hidden="true" />
            <div class="space-y-0.5">
              <dt class="text-xs font-medium text-[#5E5A50]">Best Time to Visit</dt>
              <dd class="text-[#1C1B18] font-medium">
                {{ selectedDestination.bestSeason }}
              </dd>
            </div>
          </div>

          <div class="flex items-start gap-3">
            <Clock class="w-4 h-4 text-[#14533C] mt-0.5 shrink-0" aria-hidden="true" />
            <div class="space-y-0.5">
              <dt class="text-xs font-medium text-[#5E5A50]">Suggested Stay</dt>
              <dd class="text-[#1C1B18] font-medium font-mono tabular-nums">
                {{ selectedDestination.suggestedDuration }}
              </dd>
            </div>
          </div>

          <div class="flex items-start gap-3">
            <Navigation
              class="w-4 h-4 text-[#14533C] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div class="space-y-0.5">
              <dt class="text-xs font-medium text-[#5E5A50]">Getting There</dt>
              <dd class="text-[#36332D] leading-relaxed">
                {{ selectedDestination.gettingThere }}
              </dd>
            </div>
          </div>
        </dl>

        <div class="pt-4 border-t border-[#F1EDE4] space-y-3">
          <button
            type="button"
            @click="inquireForDestination(selectedDestination.name)"
            class="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#0F3F2D] transition-colors cursor-pointer"
          >
            Inquire About This Destination
          </button>
          <p class="text-xs text-[#5E5A50] leading-relaxed text-center">
            Questions on routes or local guides? Send an inquiry directly to our
            Phnom Penh travel desk.
          </p>
        </div>
      </aside>
    </div>

    <section
      v-if="relatedDestinations.length > 0"
      class="pt-16 mt-16 border-t border-[#E3DDD0]"
    >
      <div class="space-y-1.5 mb-7">
        <p class="text-xs font-medium text-[#8A6826]">Continue Discovering</p>
        <h2 class="font-display text-3xl font-semibold text-[#1C1B18]">
          Related Places in Cambodia
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DestinationCard
          v-for="rel in relatedDestinations"
          :key="rel.id"
          :destination="rel"
          @select="openDestinationDetail"
        />
      </div>
    </section>
  </div>
</template>
