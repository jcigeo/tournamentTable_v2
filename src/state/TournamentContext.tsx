import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from 'react';
import type { PersistedState, Tournament } from '../types/tournament';
import { SCHEMA_VERSION } from '../types/tournament';
import { tournamentReducer, type TournamentAction, type TournamentState } from './tournamentReducer';

const STORAGE_KEY = 'tt:tournament';

interface TournamentContextValue {
  tournament: Tournament | null;
  dispatch: (action: TournamentAction) => void;
  unknownSchema: boolean;
  acknowledgeReset: () => void;
}

const TournamentContext = createContext<TournamentContextValue | null>(null);

function loadInitial(): { state: TournamentState; unknownSchema: boolean } {
  if (typeof window === 'undefined') return { state: null, unknownSchema: false };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return { state: null, unknownSchema: false };
    const parsed = JSON.parse(raw) as Partial<PersistedState> & { tournament?: Tournament | null };
    const version = parsed.schemaVersion ?? parsed.tournament?.schemaVersion;
    if (typeof version === 'number' && version > SCHEMA_VERSION) {
      return { state: null, unknownSchema: true };
    }
    return { state: parsed.tournament ?? null, unknownSchema: false };
  } catch {
    return { state: null, unknownSchema: false };
  }
}

export function TournamentProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(loadInitial, []);
  const [state, dispatch] = useReducer(tournamentReducer, initial.state);
  const [unknownSchema, setUnknownSchema] = useState(initial.unknownSchema);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const payload: PersistedState = { tournament: state, schemaVersion: SCHEMA_VERSION };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }
  }, [state]);

  const acknowledgeReset = useCallback(() => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
    }
    setUnknownSchema(false);
    dispatch({ type: 'RESET_TOURNAMENT' });
  }, []);

  const value = useMemo<TournamentContextValue>(
    () => ({ tournament: state, dispatch, unknownSchema, acknowledgeReset }),
    [state, unknownSchema, acknowledgeReset],
  );

  return <TournamentContext.Provider value={value}>{children}</TournamentContext.Provider>;
}

export function useTournament(): TournamentContextValue {
  const ctx = useContext(TournamentContext);
  if (!ctx) throw new Error('useTournament must be used within TournamentProvider');
  return ctx;
}
