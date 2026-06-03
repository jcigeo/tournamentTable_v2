## Context

Trata-se de um novo projeto sem código existente. O objetivo é uma aplicação web single-page (SPA) que permite gerir eliminatórias de torneios localmente, sem backend. O utilizador-alvo é um organizador casual que quer registar equipas, fases, pontos e observações, com persistência entre sessões e suporte a tema claro/escuro.

Stack escolhida pelo utilizador: **React + TypeScript + Tailwind CSS**. Os dados são guardados em `localStorage`.

## Goals / Non-Goals

**Goals:**
- SPA simples, leve e responsiva, com UI amigável.
- Fluxo claro: criar torneio → registar equipas → gerir fases (pontos, apurados, eliminados, observações) → resumo final.
- Persistência automática em `localStorage` (estado do torneio + tema).
- Suporte a tema claro e escuro com toggle tipo switch.
- Tipagem forte (TypeScript) em todo o código.
- Build simples e rápido (Vite).

**Non-Goals:**
- Multiutilizador, autenticação, sincronização entre dispositivos.
- Backend, base de dados ou APIs externas.
- Suporte a múltiplos torneios em simultâneo (v1 mantém um torneio ativo de cada vez).
- Geração automática de chaveamento (bracket) com seeding avançado — v1 permite definir manualmente os confrontos da fase.
- Internacionalização (i18n) — v1 em português.
- Testes E2E exaustivos — v1 foca testes unitários da lógica de negócio.

## Decisions

### Decisão 1: Vite como build tool
- **Escolha**: Vite + plugin React.
- **Razão**: Arranque rápido, dev server moderno, output estático servível em qualquer lado.

### Decisão 2: Gestão de estado com React Context + useReducer
- **Escolha**: `useReducer` num `TournamentContext` para o estado do torneio; `ThemeContext` separado.
- **Alternativas**: Redux Toolkit, Zustand, Jotai.
- **Razão**: Estado é localizado e relativamente pequeno; evita dependências extra. Fácil de testar a função reducer isoladamente.

### Decisão 3: Persistência em `localStorage` via hook dedicado
- **Escolha**: Hook `useLocalStorage<T>(key, initial)` + sincronização automática quando o estado do reducer muda (via `useEffect`).
- **Chaves**: `tt:tournament` para o torneio, `tt:theme` para o tema.
- **Versionamento**: Incluir um campo `schemaVersion` no objeto persistido para futuras migrações.
- **Razão**: Simples, sem dependências; suficiente para o âmbito.

### Decisão 4: Modelo de dados
```
Tournament {
  id: string
  name: string
  createdAt: ISOString
  teams: Team[]                  // todas as equipas inscritas
  rounds: Round[]                // ordenadas por índice/fase
  status: 'setup' | 'in-progress' | 'completed'
  winnerTeamId?: string
  schemaVersion: number
}
Team { id: string; name: string }
Round {
  id: string
  index: number
  name: string                   // ex.: "Quartos", "Meias", "Final"
  matches: Match[]
  notes: string                  // campo de observações da ronda
  status: 'pending' | 'completed'
}
Match {
  id: string
  teamAId: string
  teamBId: string
  scoreA: number
  scoreB: number
  winnerTeamId?: string          // derivado quando ambos os scores definidos
}
```
A lista de equipas apuradas/eliminadas por fase é **derivada** dos `matches` da ronda anterior — evita duplicação e inconsistências.

### Decisão 5: Tema (light/dark) via classe `dark` no `<html>`
- **Escolha**: Configurar Tailwind com `darkMode: 'class'`. Toggle aplica/remove `dark` em `document.documentElement`.
- **Alternativas**: `prefers-color-scheme` puro (sem override do utilizador).
- **Razão**: Cumpre o requisito explícito de toggle controlado pelo utilizador. Inicializa a partir do `localStorage`, com fallback para `prefers-color-scheme`.

### Decisão 6: Estrutura de pastas
```
src/
  components/        # UI components (TeamList, RoundView, MatchCard, ThemeSwitch, Summary, ...)
  state/             # tournamentReducer.ts, TournamentContext.tsx, ThemeContext.tsx
  hooks/             # useLocalStorage.ts
  types/             # domain types
  utils/             # pure helpers (deriveQualifiedTeams, etc.)
  App.tsx
  main.tsx
  index.css          # tailwind directives
```

### Decisão 7: Validações e UX
- Nº de equipas numa ronda deve ser par; se ímpar, mostrar aviso e permitir bye manual.
- Pontuações são números não negativos.
- Empate: bloquear conclusão da ronda até desempate (input manual do vencedor ou novo score).
- Resumo final aparece automaticamente quando `status === 'completed'`.

## Risks / Trade-offs

- **`localStorage` tem limite (~5MB) e é por origem** → Mitigação: dados são pequenos; documentar no README; oferecer botão de export/reset.
- **Perda de dados ao limpar browser** → Mitigação: botão "Exportar JSON" para backup manual (pode entrar numa iteração futura; v1 documenta o risco).
- **Sem testes E2E** → Mitigação: cobertura unitária do reducer e funções puras de derivação.
- **Modelo monotorneio** → Mitigação: estrutura preparada para evoluir (campo `id` em `Tournament`, fácil migrar para lista no futuro).
- **Empates / desempates** → Mitigação: regra explícita no UI (bloquear avanço sem vencedor definido).

## Migration Plan

Não aplicável — projeto novo, sem dados a migrar. Inclui-se `schemaVersion: 1` no objeto persistido para suportar migrações futuras de forma segura.

## Open Questions

- Deve a v1 incluir export/import JSON do torneio? (Sugestão: incluir export manual; import opcional.)
- Deve haver um histórico de torneios concluídos no `localStorage` ou apenas o ativo? (Sugestão v1: apenas o ativo, com possibilidade de "arquivar" como JSON exportado.)
- Critério de desempate por defeito (ex.: golo de ouro, prolongamento, sorteio) ou apenas manual?
