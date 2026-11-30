<script setup lang="ts">
import {ArrowRight} from 'lucide-vue-next';
import type {Destination} from '@/types/destination';
import DestinationMedia from './DestinationMedia.vue';

defineProps<{
  destination: Destination;
}>();

defineEmits<{
  select: [destination: Destination];
}>();
</script>

<template>
  <article
    class="group bg-white border border-[#E3DDD0] rounded-lg overflow-hidden flex flex-col transition-colors duration-200 hover:border-[#B08A3E]"
  >
    <button
      type="button"
      @click="$emit('select', destination)"
      class="text-left flex flex-col flex-1 cursor-pointer focus-visible:outline-offset-[-2px]"
    >
      <DestinationMedia
        :destination="destination"
        aspect-class="aspect-[4/3]"
        :zoom-on-hover="true"
        class-name="w-full border-b border-[#EFEAE0]"
      />

      <div class="p-5 flex-1 flex flex-col justify-between gap-4">
        <div class="space-y-2">
          <div class="flex flex-wrap items-center gap-1.5 text-xs text-[#5E5A50]">
            <span class="font-medium text-[#14533C]">{{ destination.province }}</span>
            <span aria-hidden="true">·</span>
            <span>{{ destination.category }}</span>
            <template v-if="destination.isHiddenGem">
              <span aria-hidden="true">·</span>
              <span class="text-[#8A6826] font-medium">Hidden Gem</span>
            </template>
          </div>

          <h3
            class="font-display text-2xl font-semibold text-[#1C1B18] leading-snug group-hover:text-[#14533C] transition-colors"
          >
            {{ destination.name }}
          </h3>

          <p class="text-sm text-[#5E5A50] leading-relaxed line-clamp-3">
            {{ destination.summary }}
          </p>
        </div>

        <div
          class="pt-3 border-t border-[#F1EDE4] flex items-center justify-between text-xs font-semibold text-[#14533C]"
        >
          <span>View Destination Guide</span>
          <ArrowRight
            class="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
          />
        </div>
      </div>
    </button>
  </article>
</template>
