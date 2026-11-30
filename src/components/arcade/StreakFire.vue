<template>
  <span
    v-if="onFire"
    class="streak-fire"
    data-test="streak-fire"
    :data-player="name"
    :data-streak="streak.count"
    aria-hidden="true"
  >
    <img class="fire-strip" :src="fireSprite" alt="" />
  </span>
</template>
<script setup>
import { computed, inject } from 'vue';
import fireSprite from '@/assets/arcade/effects/streak-fire.svg';
import { currentPlayerStreak } from '@/utilities/playerStreak';
const props = defineProps({ name: String });
const season = inject(
  'streakSeason',
  computed(() => null)
);
const streak = computed(() => currentPlayerStreak(season.value?.id));
const onFire = computed(
  () =>
    season.value?.id === 'season3' &&
    season.value?.status !== 'preseason' &&
    streak.value.name === props.name &&
    streak.value.count >= 3
);
</script>
<style>
.fire-host {
  position: relative;
  isolation: isolate;
}
.streak-fire {
  position: absolute;
  inset: -16.6667%;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}
.streak-fire > .fire-strip {
  display: block;
  width: 800%;
  max-width: none;
  height: 100%;
  margin: 0;
  border: 0;
  object-fit: fill;
  image-rendering: pixelated;
  animation: streak-fire-frames 0.8s steps(8) infinite;
}
@keyframes streak-fire-frames {
  to {
    transform: translateX(-100%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .streak-fire > .fire-strip {
    animation: none;
  }
}
</style>
