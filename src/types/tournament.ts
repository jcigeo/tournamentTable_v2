export const SCHEMA_VERSION = 1;

export type TournamentStatus = 'setup' | 'in-progress' | 'completed';
export type RoundStatus = 'pending' | 'completed';

export interface Team {
  id: string;
  name: string;
}

export interface Match {
  id: string;
  teamAId: string;
  teamBId: string;
  scoreA: number | null;
  scoreB: number | null;
  winnerTeamId: string | null;
}

export interface Round {
  id: string;
  index: number;
  name: string;
  matches: Match[];
  notes: string;
  status: RoundStatus;
}

export interface Tournament {
  id: string;
  name: string;
  createdAt: string;
  teams: Team[];
  rounds: Round[];
  status: TournamentStatus;
  winnerTeamId: string | null;
  schemaVersion: number;
}

export interface PersistedState {
  tournament: Tournament | null;
  schemaVersion: number;
}
