<template>
  <span
    v-if="onFire"
    class="streak-fire"
    data-test="streak-fire"
    :data-player="name"
    :data-streak="streak.count"
    aria-hidden="true"
  >
    <span class="fire-glow"></span>
    <span
      v-for="edge in ['left', 'right', 'top', 'bottom']"
      :key="edge"
      class="fire-edge"
      :class="`fire-${edge}`"
    >
      <i
        v-for="n in 9"
        :key="n"
        :style="{ '--n': n, '--delay': `${-n * 0.19}s` }"
      ></i>
    </span>
  </span>
</template>
<script setup>
import { computed, inject } from 'vue';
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
  inset: 0;
  z-index: -1;
  pointer-events: none;
  border-radius: inherit;
}
.fire-glow {
  position: absolute;
  inset: 0;
  border: 2px solid #ffca38;
  box-shadow:
    0 0 9px #fff18b,
    0 0 22px #ff8a00,
    0 0 38px #f33b00;
  animation: fire-glow 1.1s ease-in-out infinite alternate;
}
.fire-edge {
  position: absolute;
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
}
.fire-top,
.fire-bottom {
  left: -4%;
  width: 108%;
  height: 12%;
  min-height: 12px;
}
.fire-top {
  top: -5%;
}
.fire-bottom {
  bottom: -5%;
}
.fire-left,
.fire-right {
  top: 0;
  width: 18%;
  height: 100%;
  flex-direction: column;
}
.fire-left {
  left: -8%;
}
.fire-right {
  right: -8%;
}
.fire-edge i {
  display: block;
  flex-shrink: 0;
  width: 14%;
  height: 100%;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 100'%3E%3Cpath d='M30 100C-4 100-6 68 13 44C10 62 22 65 23 48C24 28 43 20 37 0C65 24 45 45 48 60C52 67 58 56 56 46C70 80 56 100 30 100Z'/%3E%3C/svg%3E")
    center / 100% 100% no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 100'%3E%3Cpath d='M30 100C-4 100-6 68 13 44C10 62 22 65 23 48C24 28 43 20 37 0C65 24 45 45 48 60C52 67 58 56 56 46C70 80 56 100 30 100Z'/%3E%3C/svg%3E")
    center / 100% 100% no-repeat;
  background: linear-gradient(
    0deg,
    #fff6b2 0%,
    #ffda36 22%,
    #ff7600 55%,
    #e52e00 80%,
    #e52e0000 100%
  );
  transform-origin: center bottom;
  animation: streak-flame 0.85s ease-in-out infinite alternate;
  animation-delay: var(--delay);
}
.fire-edge i:nth-child(3n) {
  animation-duration: 1.25s;
}
.fire-edge i:nth-child(2n) {
  animation-direction: alternate-reverse;
}
.fire-left i,
.fire-right i {
  width: 100%;
  height: 18%;
}
@keyframes streak-flame {
  from {
    transform: scale(0.8, 0.65) skewX(-9deg);
    opacity: 0.75;
  }
  to {
    transform: scale(1.05, 1.25) skewX(9deg);
    opacity: 1;
  }
}
@keyframes fire-glow {
  from {
    opacity: 0.7;
  }
  to {
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .streak-fire * {
    animation: none !important;
  }
}
</style>
