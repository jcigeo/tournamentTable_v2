import { useState, type FormEvent } from 'react';
import { useTournament } from '../state/TournamentContext';
import type { Tournament } from '../types/tournament';

interface Props {
  tournament: Tournament;
}

export function TeamsSetup({ tournament }: Props) {
  const { dispatch } = useTournament();
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');

  function add(e: FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Nome obrigatório.');
      return;
    }
    const exists = tournament.teams.some(
      (t) => t.name.trim().toLowerCase() === trimmed.toLowerCase(),
    );
    if (exists) {
      setError('Já existe uma equipa com esse nome.');
      return;
    }
    dispatch({ type: 'ADD_TEAM', name: trimmed });
    setName('');
    setError(null);
  }

  function commitRename(teamId: string) {
    const trimmed = editingName.trim();
    if (trimmed) {
      dispatch({ type: 'RENAME_TEAM', teamId, name: trimmed });
    }
    setEditingId(null);
    setEditingName('');
  }

  const canStart = tournament.teams.length >= 2;

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          {tournament.name}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Adicione as equipas participantes. Mínimo 2 equipas para iniciar.
        </p>
      </div>

      <form onSubmit={add} className="flex gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nome da equipa"
          aria-label="Nome da equipa"
          className="flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        />
        <button
          type="submit"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Adicionar
        </button>
      </form>
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}

      <ul className="divide-y divide-slate-200 rounded-md border border-slate-200 dark:divide-slate-700 dark:border-slate-700">
        {tournament.teams.length === 0 ? (
          <li className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
            Ainda sem equipas registadas.
          </li>
        ) : (
          tournament.teams.map((team, idx) => (
            <li
              key={team.id}
              className="flex items-center gap-2 bg-white px-4 py-2 dark:bg-slate-800"
            >
              <span className="w-6 text-sm text-slate-400">{idx + 1}.</span>
              {editingId === team.id ? (
                <input
                  autoFocus
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  onBlur={() => commitRename(team.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') commitRename(team.id);
                    if (e.key === 'Escape') {
                      setEditingId(null);
                      setEditingName('');
                    }
                  }}
                  className="flex-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-slate-900 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
                />
              ) : (
                <span className="flex-1 text-slate-900 dark:text-slate-100">{team.name}</span>
              )}
              <button
                type="button"
                onClick={() => {
                  setEditingId(team.id);
                  setEditingName(team.name);
                }}
                className="text-sm text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Renomear
              </button>
              <button
                type="button"
                onClick={() => dispatch({ type: 'REMOVE_TEAM', teamId: team.id })}
                className="text-sm text-rose-600 hover:underline"
              >
                Remover
              </button>
            </li>
          ))
        )}
      </ul>

      <div className="flex justify-end">
        <button
          type="button"
          disabled={!canStart}
          onClick={() => dispatch({ type: 'START_TOURNAMENT' })}
          className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Iniciar torneio
        </button>
      </div>
      {!canStart ? (
        <p className="text-right text-xs text-slate-500 dark:text-slate-400">
          Adicione pelo menos 2 equipas para iniciar.
        </p>
      ) : null}
    </section>
  );
}
