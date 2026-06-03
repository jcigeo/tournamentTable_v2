## Why

Os organizadores de torneios amadores precisam de uma forma simples e rápida de acompanhar eliminatórias sem depender de serviços online ou bases de dados. Uma página web local, leve e amigável, permite gerir as fases do torneio, registar pontuações e equipas apuradas/eliminadas, e apresentar um resumo final com a equipa vencedora.

## What Changes

- Criar uma aplicação web single-page em React + TypeScript + Tailwind CSS para gestão de eliminatórias de torneios.
- Permitir registar as equipas participantes no início do torneio.
- Suportar criação e gestão de fases de eliminatória (ex.: oitavos, quartos, meias-finais, final), com registo de pontos por jogada.
- Marcar automaticamente equipas apuradas e eliminadas em cada fase com base nos resultados.
- Disponibilizar um campo de observações por ronda de qualificação.
- Persistir todos os dados localmente no browser (localStorage), sem backend nem base de dados.
- Apresentar um ecrã de resumo final do torneio quando a equipa vencedora estiver apurada (lista de fases, pontuações, equipa vencedora).
- Incluir um botão tipo switch para alternar entre tema claro (light) e escuro (dark), com a preferência persistida localmente.

## Capabilities

### New Capabilities
- `tournament-management`: gestão do ciclo de vida do torneio — criação, registo de equipas, fases de eliminatória, pontuações, apurados/eliminados, observações por ronda, e resumo final.
- `local-persistence`: persistência do estado do torneio e preferências do utilizador no `localStorage` do browser.
- `theme-switching`: alternância entre tema claro e escuro com persistência da escolha do utilizador.

### Modified Capabilities
<!-- Nenhuma — não existem specs prévias neste workspace. -->

## Impact

- Novo projeto frontend: scaffolding com React + TypeScript + Tailwind CSS (Vite recomendado).
- Novas dependências: `react`, `react-dom`, `typescript`, `tailwindcss`, `vite` e plugins associados.
- Estrutura de pastas inicial (`src/`, `src/components/`, `src/state/`, `src/types/`, etc.).
- Sem impacto em sistemas externos: tudo corre no browser e os dados ficam no `localStorage`.
