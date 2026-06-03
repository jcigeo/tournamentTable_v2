# Gestor de Eliminatórias de Torneios

Aplicação web single-page para gerir eliminatórias de torneios localmente, sem backend nem base de dados. Os dados são guardados no `localStorage` do browser.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Vitest + Testing Library

## Funcionalidades

- Criar torneio e registar equipas (mínimo 2).
- Fases de eliminatória sequenciais (oitavos, quartos, meias, final), com nomes derivados do número de confrontos.
- Registo de pontos por confronto, com vencedor automático.
- Resolução manual de empates.
- Apurados e eliminados derivados em cada fase.
- Campo de observações por ronda.
- Resumo final automático com vencedor, todas as fases, pontuações e observações.
- Tema claro / escuro com switch e persistência (sem flash inicial).
- Persistência automática em `localStorage` com versionamento de schema.

## Scripts

```bash
npm install
npm run dev        # arranca o servidor de desenvolvimento
npm run build      # build de produção (dist/)
npm run preview    # serve o build localmente
npm run typecheck  # verificação de tipos
npm test           # testes unitários
npm run test:watch # testes em modo watch
```

## Estrutura

```
src/
  components/   # UI (TeamsSetup, RoundView, MatchCard, Summary, ThemeSwitch, ...)
  state/        # tournamentReducer, TournamentContext, ThemeContext
  hooks/        # useLocalStorage
  utils/        # id, derive
  types/        # domain types
  test/         # vitest specs
```

## Limitações conhecidas

- **`localStorage`**: os dados ficam apenas no browser/origem onde foram criados. Limpar o site apaga o torneio.
- **Apenas um torneio ativo** de cada vez. Para iniciar outro, usar "Novo torneio" (apaga o existente).
- **Empates**: não há regra automática de desempate; o vencedor é escolhido manualmente.

## Reiniciar o torneio

No header da aplicação, botão **Novo torneio** → confirmar. Isto apaga os dados em `tt:tournament` no `localStorage`.
