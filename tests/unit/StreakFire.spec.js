import { mount } from '@vue/test-utils';
import { computed } from 'vue';
import { it, expect } from 'vitest';
import StreakFire from '@/components/arcade/StreakFire.vue';
import {
  rememberStreakPlayers,
  rememberStreakRecords,
} from '@/utilities/playerStreak';
it('shows fire at three wins, stays at five, and hides below threshold or for other players/seasons', async () => {
  rememberStreakPlayers('season3', [{ name: 'Boz', teams: ['COL'] }]);
  const render = (name, id = 'season3') =>
    mount(StreakFire, {
      props: { name },
      global: {
        provide: { streakSeason: computed(() => ({ id, status: 'active' })) },
      },
    });
  for (const count of [0, 2, 3, 5]) {
    rememberStreakRecords(
      'season3',
      Array.from({ length: count }, (_, i) => ({ id: 100 + i, wTeam: 'COL' }))
    );
    const wrapper = render('Boz');
    expect(wrapper.find('[data-test="streak-fire"]').exists()).toBe(count >= 3);
    expect(render('Ryan').find('[data-test="streak-fire"]').exists()).toBe(
      false
    );
    expect(
      render('Boz', 'season2').find('[data-test="streak-fire"]').exists()
    ).toBe(false);
    wrapper.unmount();
  }
});
