import { describe, expect, it } from 'vitest';
import { tournamentReducer, type TournamentAction } from '../state/tournamentReducer';
import type { Tournament } from '../types/tournament';

function run(actions: TournamentAction[]): Tournament | null {
  let state: Tournament | null = null;
  for (const a of actions) state = tournamentReducer(state, a);
  return state;
}

describe('tournamentReducer', () => {
  it('cria torneio com nome válido', () => {
    const s = run([{ type: 'CREATE_TOURNAMENT', name: 'Cup' }]);
    expect(s?.name).toBe('Cup');
    expect(s?.status).toBe('setup');
    expect(s?.schemaVersion).toBe(1);
  });

  it('rejeita criação com nome vazio', () => {
    const s = run([{ type: 'CREATE_TOURNAMENT', name: '   ' }]);
    expect(s).toBeNull();
  });

  it('adiciona equipas e bloqueia duplicados (case-insensitive)', () => {
    const s = run([
      { type: 'CREATE_TOURNAMENT', name: 'X' },
      { type: 'ADD_TEAM', name: 'Alpha' },
      { type: 'ADD_TEAM', name: 'Beta' },
      { type: 'ADD_TEAM', name: 'alpha' },
    ]);
    expect(s?.teams.map((t) => t.name)).toEqual(['Alpha', 'Beta']);
  });

  it('inicia torneio com 4 equipas e cria primeira ronda', () => {
    const s = run([
      { type: 'CREATE_TOURNAMENT', name: 'X' },
      { type: 'ADD_TEAM', name: 'A' },
      { type: 'ADD_TEAM', name: 'B' },
      { type: 'ADD_TEAM', name: 'C' },
      { type: 'ADD_TEAM', name: 'D' },
      { type: 'START_TOURNAMENT' },
    ]);
    expect(s?.status).toBe('in-progress');
    expect(s?.rounds.length).toBe(1);
    expect(s?.rounds[0]?.matches.length).toBe(2);
  });

  it('regista pontuações e marca vencedor automaticamente', () => {
    const s = run([
      { type: 'CREATE_TOURNAMENT', name: 'X' },
      { type: 'ADD_TEAM', name: 'A' },
      { type: 'ADD_TEAM', name: 'B' },
      { type: 'START_TOURNAMENT' },
    ]);
    const matchId = s!.rounds[0]!.matches[0]!.id;
    const next = tournamentReducer(s, {
      type: 'SET_MATCH_SCORE',
      matchId,
      scoreA: 3,
      scoreB: 1,
    });
    expect(next?.rounds[0]?.matches[0]?.winnerTeamId).toBe(s!.teams[0]!.id);
  });

  it('empate não define vencedor automaticamente', () => {
    const s = run([
      { type: 'CREATE_TOURNAMENT', name: 'X' },
      { type: 'ADD_TEAM', name: 'A' },
      { type: 'ADD_TEAM', name: 'B' },
      { type: 'START_TOURNAMENT' },
    ]);
    const matchId = s!.rounds[0]!.matches[0]!.id;
    const next = tournamentReducer(s, {
      type: 'SET_MATCH_SCORE',
      matchId,
      scoreA: 2,
      scoreB: 2,
    });
    expect(next?.rounds[0]?.matches[0]?.winnerTeamId).toBeNull();
  });

  it('rejeita pontuação negativa', () => {
    const s = run([
      { type: 'CREATE_TOURNAMENT', name: 'X' },
      { type: 'ADD_TEAM', name: 'A' },
      { type: 'ADD_TEAM', name: 'B' },
      { type: 'START_TOURNAMENT' },
    ]);
    const matchId = s!.rounds[0]!.matches[0]!.id;
    const next = tournamentReducer(s, {
      type: 'SET_MATCH_SCORE',
      matchId,
      scoreA: -1,
      scoreB: 0,
    });
    expect(next).toBe(s);
  });

  it('completa torneio quando final tem vencedor', () => {
    let s = run([
      { type: 'CREATE_TOURNAMENT', name: 'X' },
      { type: 'ADD_TEAM', name: 'A' },
      { type: 'ADD_TEAM', name: 'B' },
      { type: 'START_TOURNAMENT' },
    ]);
    const matchId = s!.rounds[0]!.matches[0]!.id;
    s = tournamentReducer(s, { type: 'SET_MATCH_SCORE', matchId, scoreA: 5, scoreB: 0 });
    expect(s?.status).toBe('completed');
    expect(s?.winnerTeamId).toBe(s!.teams[0]!.id);
  });

  it('cria ronda seguinte só quando atual está completa', () => {
    let s = run([
      { type: 'CREATE_TOURNAMENT', name: 'X' },
      { type: 'ADD_TEAM', name: 'A' },
      { type: 'ADD_TEAM', name: 'B' },
      { type: 'ADD_TEAM', name: 'C' },
      { type: 'ADD_TEAM', name: 'D' },
      { type: 'START_TOURNAMENT' },
    ]);
    const blocked = tournamentReducer(s, { type: 'CREATE_NEXT_ROUND' });
    expect(blocked?.rounds.length).toBe(1);

    for (const m of s!.rounds[0]!.matches) {
      s = tournamentReducer(s, {
        type: 'SET_MATCH_SCORE',
        matchId: m.id,
        scoreA: 1,
        scoreB: 0,
      });
    }
    s = tournamentReducer(s, { type: 'CREATE_NEXT_ROUND' });
    expect(s?.rounds.length).toBe(2);
    expect(s?.rounds[1]?.matches.length).toBe(1);
  });

  it('bloqueia alterações de equipas após iniciar', () => {
    let s = run([
      { type: 'CREATE_TOURNAMENT', name: 'X' },
      { type: 'ADD_TEAM', name: 'A' },
      { type: 'ADD_TEAM', name: 'B' },
      { type: 'START_TOURNAMENT' },
    ]);
    const before = s!.teams.length;
    s = tournamentReducer(s, { type: 'ADD_TEAM', name: 'C' });
    expect(s?.teams.length).toBe(before);
  });

  it('reset apaga o estado', () => {
    const s = run([
      { type: 'CREATE_TOURNAMENT', name: 'X' },
      { type: 'RESET_TOURNAMENT' },
    ]);
    expect(s).toBeNull();
  });

  it('guarda e atualiza observações da ronda', () => {
    let s = run([
      { type: 'CREATE_TOURNAMENT', name: 'X' },
      { type: 'ADD_TEAM', name: 'A' },
      { type: 'ADD_TEAM', name: 'B' },
      { type: 'START_TOURNAMENT' },
    ]);
    const roundId = s!.rounds[0]!.id;
    s = tournamentReducer(s, { type: 'SET_ROUND_NOTES', roundId, notes: 'jogo intenso' });
    expect(s?.rounds[0]?.notes).toBe('jogo intenso');
  });
});
