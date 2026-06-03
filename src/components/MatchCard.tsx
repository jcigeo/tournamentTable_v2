import { useEffect, useState } from 'react';
import { useTournament } from '../state/TournamentContext';
import type { Match, Team } from '../types/tournament';
import { getTeamById } from '../utils/derive';

interface Props {
  match: Match;
  teams: Team[];
  disabled?: boolean;
}

export function MatchCard({ match, teams, disabled = false }: Props) {
  const { dispatch } = useTournament();
  const teamA = getTeamById(teams, match.teamAId);
  const teamB = getTeamById(teams, match.teamBId);

  const [a, setA] = useState<string>(match.scoreA?.toString() ?? '');
  const [b, setB] = useState<string>(match.scoreB?.toString() ?? '');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setA(match.scoreA?.toString() ?? '');
    setB(match.scoreB?.toString() ?? '');
  }, [match.scoreA, match.scoreB]);

  function commit(nextA: string, nextB: string) {
    if (disabled) return;
    const parsedA = nextA === '' ? null : Number(nextA);
    const parsedB = nextB === '' ? null : Number(nextB);
    if (parsedA !== null && (!Number.isInteger(parsedA) || parsedA < 0)) {
      setError('Pontuação inválida.');
      return;
    }
    if (parsedB !== null && (!Number.isInteger(parsedB) || parsedB < 0)) {
      setError('Pontuação inválida.');
      return;
    }
    setError(null);
    dispatch({
      type: 'SET_MATCH_SCORE',
      matchId: match.id,
      scoreA: parsedA,
      scoreB: parsedB,
    });
  }

  const isTie =
    match.scoreA !== null &&
    match.scoreB !== null &&
    match.scoreA === match.scoreB;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <TeamSlot
          name={teamA?.name ?? '?'}
          isWinner={match.winnerTeamId === match.teamAId}
          align="right"
        />
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            inputMode="numeric"
            value={a}
            onChange={(e) => setA(e.target.value)}
            onBlur={() => commit(a, b)}
            disabled={disabled}
            aria-label={`Pontuação ${teamA?.name ?? 'equipa A'}`}
            className="w-16 rounded-md border border-slate-300 bg-white px-2 py-1 text-center text-slate-900 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
          />
          <span className="text-slate-400">×</span>
          <input
            type="number"
            min={0}
            inputMode="numeric"
            value={b}
            onChange={(e) => setB(e.target.value)}
            onBlur={() => commit(a, b)}
            disabled={disabled}
            aria-label={`Pontuação ${teamB?.name ?? 'equipa B'}`}
            className="w-16 rounded-md border border-slate-300 bg-white px-2 py-1 text-center text-slate-900 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
          />
        </div>
        <TeamSlot
          name={teamB?.name ?? '?'}
          isWinner={match.winnerTeamId === match.teamBId}
          align="left"
        />
      </div>

      {error ? <p className="mt-2 text-sm text-rose-600">{error}</p> : null}

      {isTie && !disabled ? (
        <div className="mt-3 rounded-md bg-amber-50 p-3 text-sm dark:bg-amber-900/30">
          <p className="font-medium text-amber-800 dark:text-amber-200">
            Empate — escolha o vencedor:
          </p>
          <div className="mt-2 flex gap-2">
            {teamA ? (
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'SET_MATCH_WINNER',
                    matchId: match.id,
                    winnerTeamId: teamA.id,
                  })
                }
                className="rounded-md bg-amber-600 px-3 py-1 text-xs font-medium text-white hover:bg-amber-700"
              >
                {teamA.name}
              </button>
            ) : null}
            {teamB ? (
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'SET_MATCH_WINNER',
                    matchId: match.id,
                    winnerTeamId: teamB.id,
                  })
                }
                className="rounded-md bg-amber-600 px-3 py-1 text-xs font-medium text-white hover:bg-amber-700"
              >
                {teamB.name}
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function TeamSlot({
  name,
  isWinner,
  align,
}: {
  name: string;
  isWinner: boolean;
  align: 'left' | 'right';
}) {
  return (
    <div
      className={`truncate font-medium ${
        align === 'right' ? 'text-right' : 'text-left'
      } ${isWinner ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-slate-100'}`}
    >
      {name}
      {isWinner ? ' ✓' : ''}
    </div>
  );
}
