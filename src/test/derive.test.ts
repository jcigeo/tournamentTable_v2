import { describe, expect, it } from 'vitest';
import {
  getEliminatedTeamIds,
  getQualifiedTeamIds,
  isFinalRound,
  isRoundComplete,
  namePhaseFromMatchCount,
} from '../utils/derive';
import type { Round } from '../types/tournament';

function makeRound(matches: Round['matches']): Round {
  return {
    id: 'r',
    index: 0,
    name: 'R',
    matches,
    notes: '',
    status: 'pending',
  };
}

describe('derive', () => {
  it('isRoundComplete=true quando todos têm vencedor', () => {
    const r = makeRound([
      { id: 'm1', teamAId: 'a', teamBId: 'b', scoreA: 1, scoreB: 0, winnerTeamId: 'a' },
      { id: 'm2', teamAId: 'c', teamBId: 'd', scoreA: 2, scoreB: 1, winnerTeamId: 'c' },
    ]);
    expect(isRoundComplete(r)).toBe(true);
  });

  it('isRoundComplete=false quando algum sem vencedor', () => {
    const r = makeRound([
      { id: 'm1', teamAId: 'a', teamBId: 'b', scoreA: 1, scoreB: 0, winnerTeamId: 'a' },
      { id: 'm2', teamAId: 'c', teamBId: 'd', scoreA: null, scoreB: null, winnerTeamId: null },
    ]);
    expect(isRoundComplete(r)).toBe(false);
  });

  it('getQualifiedTeamIds e getEliminatedTeamIds', () => {
    const r = makeRound([
      { id: 'm1', teamAId: 'a', teamBId: 'b', scoreA: 3, scoreB: 0, winnerTeamId: 'a' },
      { id: 'm2', teamAId: 'c', teamBId: 'd', scoreA: 0, scoreB: 2, winnerTeamId: 'd' },
    ]);
    expect(getQualifiedTeamIds(r)).toEqual(['a', 'd']);
    expect(getEliminatedTeamIds(r)).toEqual(['b', 'c']);
  });

  it('isFinalRound=true quando há um único confronto', () => {
    const r = makeRound([
      { id: 'm', teamAId: 'a', teamBId: 'b', scoreA: null, scoreB: null, winnerTeamId: null },
    ]);
    expect(isFinalRound(r)).toBe(true);
  });

  it('namePhaseFromMatchCount cobre fases comuns', () => {
    expect(namePhaseFromMatchCount(1)).toBe('Final');
    expect(namePhaseFromMatchCount(2)).toBe('Meias-finais');
    expect(namePhaseFromMatchCount(4)).toBe('Quartos-de-final');
    expect(namePhaseFromMatchCount(8)).toBe('Oitavos-de-final');
    expect(namePhaseFromMatchCount(7)).toMatch(/Ronda/);
  });
});
