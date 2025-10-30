<script setup lang="ts">
import NimTasks from './components/NimTasks.vue'
</script>

<template>
  <NimTasks />
</template>

<style>
  :root {
    color-scheme: light dark;
    --bg: #0f172a;
    --card: #111827;
    --text: #e5e7eb;
    --muted: #9ca3af;
    --accent: #22c55e;
  }
  body {
    margin: 0;
    font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji";
    background: var(--bg);
    color: var(--text);
  }
</style>
