<script setup lang="ts">
const paths = {
  package: 'M12 2 2 7v10l10 5 10-5V7L12 2ZM2 7l10 5 10-5M12 12v10M7 4.5l10 5v4',
  download: 'M12 3v12m-5-5 5 5 5-5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-5 5-5 15 0 20 5-5 5-15 0-20',
  down: 'm6 9 6 6 6-6',
  right: 'M4 12h16m-6-6 6 6-6 6',
  out: 'M6 18 18 6M7 6h11v11',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm5 5 14 14M5 19 19 5',
  notation: 'M9 17V5l12-3v12M9 9l12-3M9 17a3.5 2.8 -15 1 1-7 2 3.5 2.8 -15 1 1 7-2m12-3a3.5 2.8 -15 1 1-7 2 3.5 2.8 -15 1 1 7-2',
  mixer: 'M5 2v5m0 5v10M12 2v11m0 5v4M19 2v5m0 5v10M3 7h4v5H3zM10 13h4v5h-4zM17 7h4v5h-4z',
  trainer: 'M17 11l3 10H4L9 3h5l1 3M8 17h8m-5 0L21 2M15 7l4 3',
  files: 'M18 21H5a1 1 0 0 1-1-1V4a2 2 0 0 1 2-2h8l6 6v11a2 2 0 0 1-2 2M14 2v6h6M13 15v-5l3 1M13 15a2.5 2 0 1 1-5 0 2.5 2 0 1 1 5 0',
  expand: 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16'
}
defineProps<{ name: keyof typeof paths }>()
</script>

<template>
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
    stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="paths[name]" />
  </svg>
</template>
