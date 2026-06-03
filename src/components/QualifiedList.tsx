import type { Round, Team } from '../types/tournament';
import { getEliminatedTeams, getQualifiedTeams } from '../utils/derive';

interface Props {
  round: Round;
  teams: Team[];
}

export function QualifiedList({ round, teams }: Props) {
  const qualified = getQualifiedTeams(round, teams);
  const eliminated = getEliminatedTeams(round, teams);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Column title="Apurados" tone="positive" items={qualified.map((t) => t.name)} />
      <Column title="Eliminados" tone="negative" items={eliminated.map((t) => t.name)} />
    </div>
  );
}

function Column({
  title,
  tone,
  items,
}: {
  title: string;
  tone: 'positive' | 'negative';
  items: string[];
}) {
  const accent =
    tone === 'positive'
      ? 'text-emerald-600 dark:text-emerald-400'
      : 'text-rose-600 dark:text-rose-400';
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
      <h4 className={`text-sm font-semibold ${accent}`}>{title}</h4>
      {items.length === 0 ? (
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">—</p>
      ) : (
        <ul className="mt-2 space-y-1 text-sm text-slate-700 dark:text-slate-200">
          {items.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
