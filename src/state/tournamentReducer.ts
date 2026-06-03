import type { Match, Round, Team, Tournament } from '../types/tournament';
import { SCHEMA_VERSION } from '../types/tournament';
import { newId } from '../utils/id';
import {
  getCurrentRound,
  getQualifiedTeamIds,
  isFinalRound,
  isRoundComplete,
  namePhaseFromMatchCount,
} from '../utils/derive';

export type TournamentAction =
  | { type: 'CREATE_TOURNAMENT'; name: string }
  | { type: 'ADD_TEAM'; name: string }
  | { type: 'REMOVE_TEAM'; teamId: string }
  | { type: 'RENAME_TEAM'; teamId: string; name: string }
  | { type: 'START_TOURNAMENT' }
  | { type: 'SET_MATCH_SCORE'; matchId: string; scoreA: number | null; scoreB: number | null }
  | { type: 'SET_MATCH_WINNER'; matchId: string; winnerTeamId: string }
  | { type: 'CREATE_NEXT_ROUND' }
  | { type: 'SET_ROUND_NOTES'; roundId: string; notes: string }
  | { type: 'RESET_TOURNAMENT' };

export type TournamentState = Tournament | null;

function pairTeams(teams: Team[]): Match[] {
  const matches: Match[] = [];
  for (let i = 0; i + 1 < teams.length; i += 2) {
    const a = teams[i]!;
    const b = teams[i + 1]!;
    matches.push({
      id: newId(),
      teamAId: a.id,
      teamBId: b.id,
      scoreA: null,
      scoreB: null,
      winnerTeamId: null,
    });
  }
  return matches;
}

function makeRound(index: number, teams: Team[]): Round {
  const matches = pairTeams(teams);
  return {
    id: newId(),
    index,
    name: namePhaseFromMatchCount(matches.length),
    matches,
    notes: '',
    status: 'pending',
  };
}

function recomputeMatchWinner(match: Match): Match {
  if (match.scoreA === null || match.scoreB === null) {
    return { ...match, winnerTeamId: null };
  }
  if (match.scoreA === match.scoreB) {
    return { ...match, winnerTeamId: null };
  }
  const winnerTeamId = match.scoreA > match.scoreB ? match.teamAId : match.teamBId;
  return { ...match, winnerTeamId };
}

function updateRoundStatus(round: Round): Round {
  return { ...round, status: isRoundComplete(round) ? 'completed' : 'pending' };
}

function nameExists(teams: Team[], name: string, exceptId?: string): boolean {
  const lower = name.trim().toLowerCase();
  return teams.some((t) => t.id !== exceptId && t.name.trim().toLowerCase() === lower);
}

export function tournamentReducer(state: TournamentState, action: TournamentAction): TournamentState {
  switch (action.type) {
    case 'CREATE_TOURNAMENT': {
      const name = action.name.trim();
      if (!name) return state;
      const tournament: Tournament = {
        id: newId(),
        name,
        createdAt: new Date().toISOString(),
        teams: [],
        rounds: [],
        status: 'setup',
        winnerTeamId: null,
        schemaVersion: SCHEMA_VERSION,
      };
      return tournament;
    }

    case 'RESET_TOURNAMENT':
      return null;

    default:
      break;
  }

  if (state === null) return state;

  switch (action.type) {
    case 'ADD_TEAM': {
      if (state.status !== 'setup') return state;
      const name = action.name.trim();
      if (!name) return state;
      if (nameExists(state.teams, name)) return state;
      return { ...state, teams: [...state.teams, { id: newId(), name }] };
    }

    case 'REMOVE_TEAM': {
      if (state.status !== 'setup') return state;
      return { ...state, teams: state.teams.filter((t) => t.id !== action.teamId) };
    }

    case 'RENAME_TEAM': {
      if (state.status !== 'setup') return state;
      const name = action.name.trim();
      if (!name) return state;
      if (nameExists(state.teams, name, action.teamId)) return state;
      return {
        ...state,
        teams: state.teams.map((t) => (t.id === action.teamId ? { ...t, name } : t)),
      };
    }

    case 'START_TOURNAMENT': {
      if (state.status !== 'setup') return state;
      if (state.teams.length < 2) return state;
      const round = makeRound(0, state.teams);
      return { ...state, status: 'in-progress', rounds: [round] };
    }

    case 'SET_MATCH_SCORE': {
      if (state.status !== 'in-progress') return state;
      const current = getCurrentRound(state);
      if (!current) return state;
      const { scoreA, scoreB } = action;
      if (scoreA !== null && (!Number.isInteger(scoreA) || scoreA < 0)) return state;
      if (scoreB !== null && (!Number.isInteger(scoreB) || scoreB < 0)) return state;

      const newMatches = current.matches.map((m) =>
        m.id === action.matchId
          ? recomputeMatchWinner({ ...m, scoreA, scoreB })
          : m,
      );
      const newRound = updateRoundStatus({ ...current, matches: newMatches });
      const rounds = [...state.rounds.slice(0, -1), newRound];
      return maybeCompleteTournament({ ...state, rounds });
    }

    case 'SET_MATCH_WINNER': {
      if (state.status !== 'in-progress') return state;
      const current = getCurrentRound(state);
      if (!current) return state;
      const newMatches = current.matches.map((m) => {
        if (m.id !== action.matchId) return m;
        if (m.teamAId !== action.winnerTeamId && m.teamBId !== action.winnerTeamId) return m;
        return { ...m, winnerTeamId: action.winnerTeamId };
      });
      const newRound = updateRoundStatus({ ...current, matches: newMatches });
      const rounds = [...state.rounds.slice(0, -1), newRound];
      return maybeCompleteTournament({ ...state, rounds });
    }

    case 'CREATE_NEXT_ROUND': {
      if (state.status !== 'in-progress') return state;
      const current = getCurrentRound(state);
      if (!current) return state;
      if (!isRoundComplete(current)) return state;
      if (isFinalRound(current)) return state;
      const qualifiedIds = getQualifiedTeamIds(current);
      const qualifiedTeams = state.teams.filter((t) => qualifiedIds.includes(t.id));
      if (qualifiedTeams.length < 2) return state;
      const next = makeRound(current.index + 1, qualifiedTeams);
      return { ...state, rounds: [...state.rounds, next] };
    }

    case 'SET_ROUND_NOTES': {
      return {
        ...state,
        rounds: state.rounds.map((r) =>
          r.id === action.roundId ? { ...r, notes: action.notes } : r,
        ),
      };
    }

    default:
      return state;
  }
}

function maybeCompleteTournament(state: Tournament): Tournament {
  const current = getCurrentRound(state);
  if (!current) return state;
  if (!isFinalRound(current)) return state;
  if (!isRoundComplete(current)) return state;
  const finalMatch = current.matches[0]!;
  return { ...state, status: 'completed', winnerTeamId: finalMatch.winnerTeamId };
}
