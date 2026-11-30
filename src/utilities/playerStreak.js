import { reactive } from 'vue';

// Reuse the pages' existing reads: portraits never fetch or poll for fire.
export const streakData = reactive({});
function bucket(season) {
  return (streakData[season] ||= { players: [], records: [], finals: {} });
}
export function rememberStreakPlayers(season, players) {
  if (season && Array.isArray(players)) bucket(season).players = players;
}
export function rememberStreakRecords(season, records) {
  if (season && Array.isArray(records)) bucket(season).records = records;
}
export function rememberStreakFinal(season, gameId, winnerTeam) {
  if (season && Number.isFinite(Number(gameId)) && winnerTeam)
    bucket(season).finals[gameId] = { id: Number(gameId), wTeam: winnerTeam };
}
export function resolvePlayerStreak(records = [], players = []) {
  const unique = new Map();
  for (const record of records) {
    if (Number.isFinite(Number(record.id)))
      unique.set(Number(record.id), record);
  }
  const ordered = [...unique.values()].sort(
    (a, b) => Number(b.id) - Number(a.id)
  );
  const owner = (record) =>
    players.find((p) => p.teams?.includes(record.wTeam))?.name;
  const name = ordered.length ? owner(ordered[0]) : null;
  if (!name) return { name: null, count: 0 };
  let count = 0;
  for (const record of ordered) {
    if (owner(record) !== name) break;
    count++;
  }
  return { name, count };
}
export function currentPlayerStreak(season) {
  const data = streakData[season];
  return data
    ? resolvePlayerStreak(
        [...data.records, ...Object.values(data.finals)],
        data.players
      )
    : { name: null, count: 0 };
}
