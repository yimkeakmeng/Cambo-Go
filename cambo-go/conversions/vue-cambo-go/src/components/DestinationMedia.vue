<script setup lang="ts">
import {computed, ref} from 'vue';
import type {Destination} from '@/types/destination';
import EditorialDestinationPlate from './EditorialDestinationPlate.vue';

const props = withDefaults(
  defineProps<{
    destination: Destination;
    className?: string;
    aspectClass?: string;
    zoomOnHover?: boolean;
  }>(),
  {
    className: '',
    aspectClass: 'aspect-[4/3]',
    zoomOnHover: false,
  },
);

const hasError = ref(false);
const showImage = computed(() => Boolean(props.destination.imageUrl) && !hasError.value);
</script>

<template>
  <div :class="['relative overflow-hidden bg-[#EFEAE0]', aspectClass, className]">
    <img
      v-if="showImage"
      :src="destination.imageUrl"
      :alt="`${destination.name} in ${destination.province}, Cambodia`"
      referrerpolicy="no-referrer"
      loading="lazy"
      @error="hasError = true"
      :class="[
        'h-full w-full object-cover',
        zoomOnHover
          ? 'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]'
          : '',
      ]"
    />
    <EditorialDestinationPlate
      v-else
      :plate-type="destination.svgPlateType"
      :title="destination.name"
      :province="destination.province"
      :class-name="
        zoomOnHover
          ? 'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]'
          : ''
      "
    />
  </div>
</template>
