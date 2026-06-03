## ADDED Requirements

### Requirement: Criação de torneio
O sistema DEVE permitir ao utilizador criar um novo torneio com um nome e iniciar o processo de inscrição de equipas.

#### Scenario: Criar novo torneio com nome válido
- **WHEN** o utilizador introduz um nome não vazio e confirma a criação
- **THEN** o sistema cria um torneio com `status: 'setup'`, lista de equipas vazia e armazena-o localmente

#### Scenario: Tentar criar torneio sem nome
- **WHEN** o utilizador submete o formulário de criação com nome vazio
- **THEN** o sistema bloqueia a submissão e apresenta uma mensagem de erro indicando que o nome é obrigatório

### Requirement: Gestão de equipas
O sistema DEVE permitir adicionar, renomear e remover equipas enquanto o torneio estiver em `status: 'setup'`.

#### Scenario: Adicionar equipa
- **WHEN** o utilizador introduz um nome de equipa único e confirma
- **THEN** a equipa é adicionada à lista de participantes do torneio

#### Scenario: Impedir nomes duplicados
- **WHEN** o utilizador tenta adicionar uma equipa cujo nome já existe (case-insensitive)
- **THEN** o sistema rejeita a adição e apresenta uma mensagem de erro

#### Scenario: Bloquear alterações depois do torneio iniciar
- **WHEN** o torneio está em `status: 'in-progress'` ou `'completed'`
- **THEN** as ações de adicionar/remover/renomear equipas estão desativadas

### Requirement: Criação e gestão de fases (rondas)
O sistema DEVE permitir ao utilizador criar fases de eliminatória sequenciais (ex.: oitavos, quartos, meias-finais, final), cada uma com os respetivos confrontos.

#### Scenario: Criar primeira ronda a partir das equipas inscritas
- **WHEN** o utilizador inicia o torneio com pelo menos 2 equipas
- **THEN** o sistema cria a primeira ronda contendo confrontos entre as equipas e muda o `status` do torneio para `'in-progress'`

#### Scenario: Criar ronda seguinte a partir das equipas apuradas
- **WHEN** todos os confrontos da ronda atual têm vencedor definido
- **THEN** o sistema permite gerar a próxima ronda usando apenas as equipas apuradas

#### Scenario: Bloquear criação de ronda com confrontos por concluir
- **WHEN** existem confrontos sem vencedor na ronda atual
- **THEN** o sistema impede a criação da ronda seguinte e indica os confrontos pendentes

### Requirement: Registo de pontos por confronto
O sistema DEVE permitir ao utilizador registar a pontuação de cada equipa em cada confronto da ronda atual.

#### Scenario: Registar pontuação válida
- **WHEN** o utilizador introduz pontuações inteiras não negativas para ambas as equipas e confirma
- **THEN** o sistema atualiza o confronto e, se as pontuações forem diferentes, marca o vencedor automaticamente

#### Scenario: Rejeitar pontuação inválida
- **WHEN** o utilizador introduz um valor negativo ou não numérico
- **THEN** o sistema rejeita a submissão e apresenta uma mensagem de erro

#### Scenario: Empate exige resolução manual
- **WHEN** as pontuações finais de um confronto são iguais
- **THEN** o sistema marca o confronto como pendente e exige que o utilizador defina manualmente o vencedor (ou ajuste a pontuação) antes de avançar

### Requirement: Equipas apuradas e eliminadas por fase
O sistema DEVE apresentar, em cada ronda, as equipas apuradas para a fase seguinte e as equipas eliminadas, derivadas dos resultados dos confrontos.

#### Scenario: Mostrar apurados após conclusão da ronda
- **WHEN** todos os confrontos da ronda têm vencedor definido
- **THEN** o sistema apresenta a lista de equipas apuradas (vencedoras) e a lista de eliminadas (perdedoras)

### Requirement: Observações por ronda
O sistema DEVE disponibilizar um campo de texto livre de observações em cada ronda, persistido com os restantes dados do torneio.

#### Scenario: Guardar observações
- **WHEN** o utilizador escreve texto no campo de observações de uma ronda e o foco sai do campo (ou clica em guardar)
- **THEN** o sistema persiste o texto associado a essa ronda

#### Scenario: Recuperar observações ao recarregar
- **WHEN** o utilizador recarrega a página
- **THEN** as observações previamente introduzidas em cada ronda continuam visíveis

### Requirement: Resumo final do torneio
O sistema DEVE apresentar automaticamente um ecrã de resumo final quando a equipa vencedora estiver apurada.

#### Scenario: Apurar vencedor na final
- **WHEN** a ronda final tem um único confronto e este tem vencedor definido
- **THEN** o sistema muda o `status` do torneio para `'completed'`, define o `winnerTeamId` e apresenta o ecrã de resumo

#### Scenario: Conteúdo do resumo
- **WHEN** o ecrã de resumo é apresentado
- **THEN** o sistema mostra: nome do torneio, equipa vencedora, lista de fases com respetivos confrontos e pontuações, e as observações de cada ronda

### Requirement: Reiniciar ou apagar torneio
O sistema DEVE permitir ao utilizador iniciar um novo torneio, apagando o estado anterior após confirmação explícita.

#### Scenario: Pedir confirmação antes de apagar
- **WHEN** o utilizador clica em "Novo torneio" / "Reiniciar"
- **THEN** o sistema apresenta uma confirmação antes de apagar os dados do torneio atual
