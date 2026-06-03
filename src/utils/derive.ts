import type { Match, Round, Team, Tournament } from '../types/tournament';

export function isMatchResolved(match: Match): boolean {
  return match.winnerTeamId !== null;
}

export function isRoundComplete(round: Round): boolean {
  return round.matches.length > 0 && round.matches.every(isMatchResolved);
}

export function getQualifiedTeamIds(round: Round): string[] {
  return round.matches
    .map((m) => m.winnerTeamId)
    .filter((id): id is string => id !== null);
}

export function getEliminatedTeamIds(round: Round): string[] {
  const eliminated: string[] = [];
  for (const m of round.matches) {
    if (m.winnerTeamId === null) continue;
    const loser = m.winnerTeamId === m.teamAId ? m.teamBId : m.teamAId;
    eliminated.push(loser);
  }
  return eliminated;
}

export function getQualifiedTeams(round: Round, teams: Team[]): Team[] {
  const ids = new Set(getQualifiedTeamIds(round));
  return teams.filter((t) => ids.has(t.id));
}

export function getEliminatedTeams(round: Round, teams: Team[]): Team[] {
  const ids = new Set(getEliminatedTeamIds(round));
  return teams.filter((t) => ids.has(t.id));
}

export function isFinalRound(round: Round): boolean {
  return round.matches.length === 1;
}

export function getCurrentRound(tournament: Tournament): Round | null {
  if (tournament.rounds.length === 0) return null;
  return tournament.rounds[tournament.rounds.length - 1] ?? null;
}

export function getTeamById(teams: Team[], id: string | null | undefined): Team | undefined {
  if (!id) return undefined;
  return teams.find((t) => t.id === id);
}

const PHASE_NAMES_BY_COUNT: Record<number, string> = {
  1: 'Final',
  2: 'Meias-finais',
  4: 'Quartos-de-final',
  8: 'Oitavos-de-final',
  16: 'Dezasseis-avos',
};

export function namePhaseFromMatchCount(matchCount: number): string {
  return PHASE_NAMES_BY_COUNT[matchCount] ?? `Ronda (${matchCount} jogos)`;
}
