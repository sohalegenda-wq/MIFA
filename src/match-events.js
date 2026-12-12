export function scoreDeltaForEvent(eventType, teamId, homeTeamId, awayTeamId) {
  if (teamId !== homeTeamId && teamId !== awayTeamId) {
    throw new TypeError('Event team must belong to the match');
  }

  const scoringTeamId = eventType === 'Автогол'
    ? (teamId === homeTeamId ? awayTeamId : homeTeamId)
    : teamId;

  if (!['Гол', 'Пенальти забит', 'Автогол'].includes(eventType)) {
    return { home: 0, away: 0 };
  }

  return {
    home: scoringTeamId === homeTeamId ? 1 : 0,
    away: scoringTeamId === awayTeamId ? 1 : 0
  };
}
