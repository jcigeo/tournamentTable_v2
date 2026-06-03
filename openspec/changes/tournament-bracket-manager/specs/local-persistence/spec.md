## ADDED Requirements

### Requirement: Persistência automática do estado
O sistema DEVE persistir automaticamente o estado do torneio no `localStorage` do browser sempre que este é alterado.

#### Scenario: Persistir após alteração
- **WHEN** o utilizador realiza uma ação que altera o estado (criar torneio, adicionar equipa, registar pontuação, escrever observações, etc.)
- **THEN** o sistema grava o estado atualizado no `localStorage` na chave `tt:tournament`

#### Scenario: Restaurar ao carregar a aplicação
- **WHEN** o utilizador abre a aplicação e existe estado válido em `tt:tournament`
- **THEN** o sistema carrega esse estado e apresenta o torneio no ponto onde foi deixado

#### Scenario: Estado corrompido ou ausente
- **WHEN** o `localStorage` não contém estado ou contém JSON inválido
- **THEN** o sistema arranca com estado vazio e apresenta o ecrã inicial de criação de torneio

### Requirement: Versionamento do schema persistido
O sistema DEVE incluir um campo `schemaVersion` no objeto persistido para suportar futuras migrações.

#### Scenario: Schema desconhecido
- **WHEN** o `schemaVersion` no `localStorage` é superior ao suportado pela aplicação
- **THEN** o sistema apresenta um aviso e oferece a opção de descartar e iniciar um novo torneio

#### Scenario: Schema atual gravado em cada escrita
- **WHEN** o sistema grava o estado no `localStorage`
- **THEN** o objeto gravado inclui o campo `schemaVersion` com o valor suportado pela versão atual da aplicação
