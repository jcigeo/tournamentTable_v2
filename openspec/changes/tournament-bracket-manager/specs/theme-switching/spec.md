## ADDED Requirements

### Requirement: Alternância de tema claro/escuro
O sistema DEVE oferecer um controlo do tipo switch que permita alternar entre tema claro e escuro.

#### Scenario: Alternar para tema escuro
- **WHEN** o utilizador clica no switch estando o tema claro ativo
- **THEN** o sistema aplica o tema escuro à interface e adiciona a classe `dark` ao elemento raiz (`<html>`)

#### Scenario: Alternar para tema claro
- **WHEN** o utilizador clica no switch estando o tema escuro ativo
- **THEN** o sistema aplica o tema claro e remove a classe `dark` do elemento raiz

### Requirement: Persistência da preferência de tema
O sistema DEVE persistir a preferência de tema do utilizador entre sessões.

#### Scenario: Preferência guardada
- **WHEN** o utilizador alterna o tema
- **THEN** o sistema grava o valor (`'light'` ou `'dark'`) no `localStorage` na chave `tt:theme`

#### Scenario: Restaurar preferência ao carregar
- **WHEN** o utilizador abre a aplicação e existe preferência guardada em `tt:theme`
- **THEN** o sistema aplica esse tema antes da primeira renderização visível para evitar flash de tema incorreto

#### Scenario: Sem preferência guardada
- **WHEN** o utilizador abre a aplicação pela primeira vez e não existe valor em `tt:theme`
- **THEN** o sistema usa a preferência do sistema operativo (`prefers-color-scheme`) como valor inicial
