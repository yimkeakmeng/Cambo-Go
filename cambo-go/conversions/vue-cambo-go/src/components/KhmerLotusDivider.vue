<script setup lang="ts">
defineProps<{
  className?: string;
}>();
</script>

<template>
  <div
    :class="['flex items-center justify-center gap-4', className]"
    aria-hidden="true"
  >
    <div class="h-px flex-1 bg-[#DDD5C4]" />
    <svg
      width="52"
      height="18"
      viewBox="0 0 52 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="shrink-0 text-[#9B7732]"
    >
      <path
        d="M26 2L31 9L26 16L21 9L26 2Z"
        stroke="currentColor"
        stroke-width="1.2"
        fill="none"
      />
      <path
        d="M17 9C19.5 6 21.5 6 21.5 9C21.5 12 19.5 12 17 9Z"
        stroke="currentColor"
        stroke-width="1.1"
      />
      <path
        d="M35 9C32.5 6 30.5 6 30.5 9C30.5 12 32.5 12 35 9Z"
        stroke="currentColor"
        stroke-width="1.1"
      />
      <path d="M2 9H14" stroke="#C5B99E" stroke-width="1" />
      <path d="M38 9H50" stroke="#C5B99E" stroke-width="1" />
      <circle cx="26" cy="9" r="1.5" fill="currentColor" />
    </svg>
    <div class="h-px flex-1 bg-[#DDD5C4]" />
  </div>
</template>
