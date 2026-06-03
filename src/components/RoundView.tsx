import { useTournament } from '../state/TournamentContext';
import type { Tournament } from '../types/tournament';
import { getCurrentRound, isFinalRound, isRoundComplete } from '../utils/derive';
import { MatchCard } from './MatchCard';
import { QualifiedList } from './QualifiedList';

interface Props {
  tournament: Tournament;
}

export function RoundView({ tournament }: Props) {
  const { dispatch } = useTournament();
  const current = getCurrentRound(tournament);
  if (!current) return null;

  const complete = isRoundComplete(current);
  const final = isFinalRound(current);

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <header>
        <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {tournament.name}
        </p>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          {current.name}
        </h2>
      </header>

      <div className="space-y-3">
        {current.matches.map((m) => (
          <MatchCard key={m.id} match={m} teams={tournament.teams} />
        ))}
      </div>

      <div>
        <label
          htmlFor={`notes-${current.id}`}
          className="block text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          Observações da ronda
        </label>
        <textarea
          id={`notes-${current.id}`}
          value={current.notes}
          onChange={(e) =>
            dispatch({ type: 'SET_ROUND_NOTES', roundId: current.id, notes: e.target.value })
          }
          rows={3}
          placeholder="Notas sobre esta fase…"
          className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        />
      </div>

      {complete ? (
        <>
          <QualifiedList round={current} teams={tournament.teams} />
          {!final ? (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => dispatch({ type: 'CREATE_NEXT_ROUND' })}
                className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
              >
                Avançar para a próxima fase →
              </button>
            </div>
          ) : null}
        </>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Registe o resultado de todos os confrontos para concluir esta fase.
        </p>
      )}
    </section>
  );
}
