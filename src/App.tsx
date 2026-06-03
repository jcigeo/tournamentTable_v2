import { useState } from 'react';
import { ConfirmDialog } from './components/ConfirmDialog';
import { CreateTournamentForm } from './components/CreateTournamentForm';
import { RoundView } from './components/RoundView';
import { Summary } from './components/Summary';
import { TeamsSetup } from './components/TeamsSetup';
import { ThemeSwitch } from './components/ThemeSwitch';
import { useTournament } from './state/TournamentContext';

function AppShell() {
  const { tournament, dispatch, unknownSchema, acknowledgeReset } = useTournament();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="min-h-full">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            🏆 Gestor de Eliminatórias
          </h1>
          <div className="flex items-center gap-3">
            {tournament ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-sm text-rose-600 hover:underline"
              >
                Novo torneio
              </button>
            ) : null}
            <ThemeSwitch />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        {unknownSchema ? (
          <div className="mx-auto max-w-md rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-700 dark:bg-amber-900/40 dark:text-amber-200">
            <p className="font-medium">Dados num formato mais recente</p>
            <p className="mt-1">
              Os dados guardados pertencem a uma versão mais nova da aplicação. Para continuar é
              necessário descartá-los.
            </p>
            <button
              type="button"
              onClick={acknowledgeReset}
              className="mt-3 rounded-md bg-amber-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-700"
            >
              Descartar e começar de novo
            </button>
          </div>
        ) : !tournament ? (
          <CreateTournamentForm />
        ) : tournament.status === 'setup' ? (
          <TeamsSetup tournament={tournament} />
        ) : tournament.status === 'in-progress' ? (
          <RoundView tournament={tournament} />
        ) : (
          <Summary tournament={tournament} />
        )}
      </main>

      <ConfirmDialog
        open={confirmReset}
        title="Iniciar novo torneio?"
        description="Esta ação apaga o torneio atual e os dados guardados. Não é possível recuperar."
        confirmLabel="Apagar e começar"
        onConfirm={() => {
          dispatch({ type: 'RESET_TOURNAMENT' });
          setConfirmReset(false);
        }}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  );
}

export default AppShell;
