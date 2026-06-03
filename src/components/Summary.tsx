import type { Tournament } from '../types/tournament';
import { getTeamById } from '../utils/derive';

interface Props {
  tournament: Tournament;
}

export function Summary({ tournament }: Props) {
  const winner = getTeamById(tournament.teams, tournament.winnerTeamId);

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <header className="rounded-lg bg-gradient-to-r from-indigo-600 to-emerald-500 p-6 text-white shadow">
        <p className="text-sm uppercase tracking-wider opacity-90">Torneio concluído</p>
        <h2 className="mt-1 text-3xl font-bold">{tournament.name}</h2>
        <p className="mt-3 text-lg">
          🏆 Vencedor: <strong>{winner?.name ?? '—'}</strong>
        </p>
      </header>

      <div className="space-y-4">
        {tournament.rounds.map((round) => (
          <article
            key={round.id}
            className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800"
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {round.name}
            </h3>
            <ul className="mt-3 space-y-1 text-sm text-slate-700 dark:text-slate-200">
              {round.matches.map((m) => {
                const a = getTeamById(tournament.teams, m.teamAId);
                const b = getTeamById(tournament.teams, m.teamBId);
                const winnerName = getTeamById(tournament.teams, m.winnerTeamId)?.name;
                return (
                  <li key={m.id} className="flex items-center justify-between">
                    <span>
                      {a?.name ?? '?'} <span className="text-slate-400">×</span> {b?.name ?? '?'}
                    </span>
                    <span className="tabular-nums text-slate-500 dark:text-slate-400">
                      {m.scoreA ?? '-'} : {m.scoreB ?? '-'}
                      {winnerName ? (
                        <span className="ml-2 text-emerald-600 dark:text-emerald-400">
                          → {winnerName}
                        </span>
                      ) : null}
                    </span>
                  </li>
                );
              })}
            </ul>
            {round.notes.trim() ? (
              <div className="mt-3 rounded-md bg-slate-50 p-3 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                <p className="font-medium">Observações</p>
                <p className="mt-1 whitespace-pre-wrap">{round.notes}</p>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
