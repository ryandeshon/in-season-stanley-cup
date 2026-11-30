import { describe, it, expect } from 'vitest';
import {
  resolvePlayerStreak,
  rememberStreakRecords,
  rememberStreakPlayers,
  rememberStreakFinal,
  currentPlayerStreak,
} from '@/utilities/playerStreak';
const players = [
  { name: 'Boz', teams: ['COL', 'CHI'] },
  { name: 'Ryan', teams: ['CAR'] },
];
const record = (id, wTeam = 'COL') => ({ id, wTeam });
describe('player winning streak', () => {
  it('counts consecutive player wins across teams, without duplicates', () => {
    expect(
      resolvePlayerStreak(
        [record(3), record(1), record(2, 'CHI'), record(3)],
        players
      )
    ).toEqual({ name: 'Boz', count: 3 });
  });
  it('ends on another owner winning and never counts lifetime wins', () => {
    expect(
      resolvePlayerStreak(
        [record(1), record(2), record(3, 'CAR'), record(4)],
        players
      )
    ).toEqual({ name: 'Boz', count: 1 });
  });
  it('does not skip unknown winners', () => {
    expect(
      resolvePlayerStreak([record(1), record(2, 'XXX'), record(3)], players)
        .count
    ).toBe(1);
    expect(resolvePlayerStreak([record(9, 'XXX')], players).count).toBe(0);
  });
  it('updates at final, deduplicates persisted results, and isolates seasons', () => {
    rememberStreakPlayers('season3', players);
    rememberStreakRecords('season3', [record(1), record(2)]);
    expect(currentPlayerStreak('season3').count).toBe(2);
    rememberStreakFinal('season3', 3, 'CHI');
    expect(currentPlayerStreak('season3').count).toBe(3);
    rememberStreakRecords('season3', [record(1), record(2), record(3, 'CHI')]);
    expect(currentPlayerStreak('season3').count).toBe(3);
    rememberStreakFinal('season3', 4, 'CAR');
    expect(currentPlayerStreak('season3')).toEqual({ name: 'Ryan', count: 1 });
    expect(currentPlayerStreak('season2').count).toBe(0);
  });
});
