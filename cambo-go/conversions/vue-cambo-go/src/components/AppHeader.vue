<script setup lang="ts">
import {ref} from 'vue';
import {Menu, X} from 'lucide-vue-next';
import {useNavigation} from '@/composables/useNavigation';
import type {PageRoute} from '@/types/destination';

const {route, navigate} = useNavigation();
const mobileMenuOpen = ref(false);

const navItems: {label: string; route: PageRoute; section?: string; key: string}[] = [
  {label: 'Home', route: 'home', key: 'home'},
  {label: 'Destinations', route: 'destinations', key: 'destinations'},
  {label: 'Categories', route: 'home', section: 'categories-section', key: 'categories'},
  {label: 'About', route: 'about', key: 'about'},
  {label: 'Contact', route: 'contact', key: 'contact'},
];

const isCurrent = (itemKey: string, itemRoute: PageRoute) => {
  if (itemKey === 'destinations') {
    return route.value === 'destinations' || route.value === 'detail';
  }
  if (itemKey === 'categories') return false;
  return route.value === itemRoute;
};

const handleLinkClick = (nextRoute: PageRoute, section?: string) => {
  mobileMenuOpen.value = false;
  navigate(nextRoute, section);
};
</script>

<template>
  <header class="sticky top-0 z-40 bg-[#F9F7F2]/95 backdrop-blur-sm border-b border-[#E3DDD0]">
    <div
      class="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8"
    >
      <button
        type="button"
        @click="handleLinkClick('home')"
        class="font-display text-2xl font-bold tracking-tight text-[#1C1B18] hover:text-[#14533C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        Cambo-Go
      </button>

      <nav
        aria-label="Primary navigation"
        class="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E5A50]"
      >
        <button
          v-for="item in navItems"
          :key="item.key"
          type="button"
          @click="handleLinkClick(item.route, item.section)"
          :class="[
            'relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer',
            isCurrent(item.key, item.route)
              ? 'text-[#14533C] font-semibold'
              : 'text-[#5E5A50] hover:text-[#1C1B18]',
          ]"
        >
          {{ item.label }}
          <span
            v-if="isCurrent(item.key, item.route)"
            class="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#9B7732]"
            aria-hidden="true"
          />
        </button>
      </nav>

      <div class="flex items-center gap-3 shrink-0">
        <button
          type="button"
          @click="handleLinkClick('destinations')"
          class="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#0F3F2D] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Explore Gems
        </button>

        <button
          type="button"
          @click="mobileMenuOpen = !mobileMenuOpen"
          :aria-expanded="mobileMenuOpen"
          :aria-label="mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'"
          class="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#1C1B18] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
        >
          <X v-if="mobileMenuOpen" class="w-5 h-5" />
          <Menu v-else class="w-5 h-5" />
        </button>
      </div>
    </div>

    <nav
      v-if="mobileMenuOpen"
      aria-label="Mobile navigation"
      class="md:hidden border-t border-[#E3DDD0] bg-[#F9F7F2] px-4 py-4 space-y-1"
    >
      <button
        v-for="item in navItems"
        :key="item.key"
        type="button"
        @click="handleLinkClick(item.route, item.section)"
        :class="[
          'w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer',
          isCurrent(item.key, item.route)
            ? 'bg-[#EFEAE0] text-[#14533C] font-semibold'
            : 'text-[#1C1B18] hover:bg-[#F1EDE4]',
        ]"
      >
        {{ item.label }}
      </button>
      <div class="pt-2">
        <button
          type="button"
          @click="handleLinkClick('destinations')"
          class="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#0F3F2D] transition-colors cursor-pointer"
        >
          Explore Gems
        </button>
      </div>
    </nav>
  </header>
</template>
