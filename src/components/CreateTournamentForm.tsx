import { useState, type FormEvent } from 'react';
import { useTournament } from '../state/TournamentContext';

export function CreateTournamentForm() {
  const { dispatch } = useTournament();
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('O nome do torneio é obrigatório.');
      return;
    }
    setError(null);
    dispatch({ type: 'CREATE_TOURNAMENT', name: trimmed });
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-md space-y-4">
      <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
        Criar novo torneio
      </h2>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        Comece por dar um nome ao seu torneio. De seguida poderá adicionar as equipas.
      </p>
      <div>
        <label
          htmlFor="tournament-name"
          className="block text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          Nome do torneio
        </label>
        <input
          id="tournament-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
          className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          placeholder="Ex.: Torneio de Verão"
        />
        {error ? <p className="mt-1 text-sm text-rose-600">{error}</p> : null}
      </div>
      <button
        type="submit"
        className="w-full rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
      >
        Criar torneio
      </button>
    </form>
  );
}
