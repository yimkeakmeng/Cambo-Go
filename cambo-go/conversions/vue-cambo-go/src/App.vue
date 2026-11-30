<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue';
import AppHeader from '@/components/AppHeader.vue';
import {useNavigation} from '@/composables/useNavigation';
import AboutView from '@/views/AboutView.vue';
import ContactView from '@/views/ContactView.vue';
import DestinationDetailView from '@/views/DestinationDetailView.vue';
import DestinationsView from '@/views/DestinationsView.vue';
import HomeView from '@/views/HomeView.vue';

const {route} = useNavigation();
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#F9F7F2] text-[#1C1B18]">
    <AppHeader />

    <main class="flex-1">
      <HomeView v-if="route === 'home'" />
      <DestinationsView v-else-if="route === 'destinations'" />
      <DestinationDetailView v-else-if="route === 'detail'" />
      <AboutView v-else-if="route === 'about'" />
      <ContactView v-else-if="route === 'contact'" />
    </main>

    <AppFooter />
  </div>
</template>
