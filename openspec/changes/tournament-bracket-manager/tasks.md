## 1. Setup do projeto

- [x] 1.1 Inicializar projeto Vite com template `react-ts` na raiz do workspace
- [x] 1.2 Instalar e configurar Tailwind CSS (`tailwindcss`, `postcss`, `autoprefixer`) com `darkMode: 'class'`
- [x] 1.3 Adicionar diretivas Tailwind em `src/index.css` e importar em `main.tsx`
- [x] 1.4 Configurar `tsconfig.json` em modo `strict` e ativar `noUncheckedIndexedAccess`
- [x] 1.5 Adicionar scripts de `dev`, `build`, `preview` e `typecheck` no `package.json`
- [x] 1.6 Criar `.gitignore` (node_modules, dist, .env*) e um `README.md` mínimo com instruções de execução

## 2. Modelo de domínio e tipos

- [x] 2.1 Criar `src/types/tournament.ts` com tipos `Tournament`, `Team`, `Round`, `Match` e estados
- [x] 2.2 Definir constante `SCHEMA_VERSION = 1` em `src/types/tournament.ts`
- [x] 2.3 Criar `src/utils/id.ts` com helper de geração de IDs (`crypto.randomUUID()`)

## 3. Estado e lógica de negócio

- [x] 3.1 Criar `src/state/tournamentReducer.ts` com ações: `CREATE_TOURNAMENT`, `ADD_TEAM`, `REMOVE_TEAM`, `RENAME_TEAM`, `START_TOURNAMENT`, `SET_MATCH_SCORE`, `SET_MATCH_WINNER`, `CREATE_NEXT_ROUND`, `SET_ROUND_NOTES`, `RESET_TOURNAMENT`
- [x] 3.2 Implementar guards no reducer: bloquear alterações de equipas quando `status !== 'setup'`; rejeitar pontuações inválidas; impedir criar próxima ronda com confrontos pendentes
- [x] 3.3 Implementar transição automática para `status: 'completed'` e definição de `winnerTeamId` quando a final tem vencedor
- [x] 3.4 Criar `src/utils/derive.ts` com funções puras: `getQualifiedTeams(round)`, `getEliminatedTeams(round)`, `isRoundComplete(round)`, `isFinalRound(round)`
- [x] 3.5 Criar `src/state/TournamentContext.tsx` (Provider + hook `useTournament()`)

## 4. Persistência local

- [x] 4.1 Criar `src/hooks/useLocalStorage.ts` (genérico, com try/catch para JSON inválido)
- [x] 4.2 Integrar `useLocalStorage` no `TournamentProvider` para chave `tt:tournament`, incluindo `schemaVersion`
- [x] 4.3 Tratar caso de schema desconhecido: mostrar aviso e oferecer reset
- [x] 4.4 Garantir gravação após cada ação do reducer (via `useEffect` sobre o estado)

## 5. Tema (light/dark)

- [x] 5.1 Criar `src/state/ThemeContext.tsx` com `theme: 'light' | 'dark'` e `toggleTheme()`
- [x] 5.2 Inicializar tema a partir de `tt:theme`; fallback para `prefers-color-scheme`
- [x] 5.3 Aplicar/remover classe `dark` em `document.documentElement` conforme tema
- [x] 5.4 Persistir alterações em `tt:theme`
- [x] 5.5 Adicionar script inline em `index.html` para aplicar tema antes da primeira renderização (evitar flash)

## 6. Componentes UI

- [x] 6.1 `ThemeSwitch.tsx`: switch acessível (role="switch", aria-checked) com ícone sol/lua
- [x] 6.2 `CreateTournamentForm.tsx`: input de nome + validação de nome obrigatório
- [x] 6.3 `TeamsSetup.tsx`: lista de equipas, adicionar/renomear/remover, validação de duplicados
- [x] 6.4 `RoundView.tsx`: lista de `MatchCard` da ronda atual + campo de observações + botões "Concluir ronda" / "Próxima fase"
- [x] 6.5 `MatchCard.tsx`: nomes das equipas, inputs de pontuação, indicação de vencedor, resolução manual de empate
- [x] 6.6 `QualifiedList.tsx`: mostra apurados e eliminados da ronda
- [x] 6.7 `Summary.tsx`: ecrã final com vencedor, todas as fases, pontuações e observações
- [x] 6.8 `ConfirmDialog.tsx`: diálogo de confirmação reutilizável (para reset)
- [x] 6.9 `App.tsx`: roteamento por estado do torneio (`setup` / `in-progress` / `completed`) com header (título + ThemeSwitch)

## 7. Estilo e responsividade

- [x] 7.1 Definir paleta base e tokens com classes Tailwind (cores neutras + acentos)
- [x] 7.2 Garantir responsividade mobile-first em todos os ecrãs
- [ ] 7.3 Verificar contraste AA em ambos os temas

## 8. Testes

- [x] 8.1 Configurar Vitest + `@testing-library/react`
- [x] 8.2 Testes unitários do reducer cobrindo todas as ações e guards
- [x] 8.3 Testes das funções puras de `derive.ts`
- [x] 8.4 Teste de smoke do `App` (renderiza ecrã inicial sem estado)

## 9. Polimento e entrega

- [x] 9.1 Executar `npm run typecheck` sem erros
- [x] 9.2 Executar `npm run build` com sucesso
- [ ] 9.3 Verificar manualmente o fluxo completo: criar torneio → equipas → várias fases → resumo
- [x] 9.4 Atualizar `README.md` com instruções de uso, limitações (`localStorage`) e como reiniciar o torneio
