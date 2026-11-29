(function () {
    'use strict';

    const TRANSLATIONS = {
        // Identidade e navegação
        'Blood on the Clocktower Stats': 'Estatísticas de Blood on the Clocktower',
        'ELO Rankings & Game Statistics': 'Classificação ELO e estatísticas das partidas',
        'BOTC Analytics': 'Estatísticas de BOTC',
        'Analytics dashboard for Blood on the Clocktower games': 'Painel de estatísticas das partidas de Blood on the Clocktower',
        'ELO ratings and statistics for Blood on the Clocktower games': 'Classificações ELO e estatísticas das partidas de Blood on the Clocktower',
        'Game Statistics & Player Analysis': 'Estatísticas das partidas e análise dos jogadores',
        'Game Archive | Blood on the Clocktower': 'Arquivo de partidas | Blood on the Clocktower',
        'Game Archive & Session Stories': 'Arquivo de partidas e histórias das sessões',
        'Leaderboard': 'Classificação',
        'Analytics': 'Estatísticas',
        'Game Archive': 'Arquivo de partidas',
        'Blood on the Clocktower': 'Blood on the Clocktower',
        'Data tracked with love for the Town.': 'Dados registrados com carinho pela Cidade.',
        'Settings': 'Configurações',
        'Colorblind mode': 'Modo para daltônicos',
        'View on GitHub': 'Ver no GitHub',
        'View Game History': 'Ver histórico de partidas',

        // Estados gerais
        'Loading...': 'Carregando...',
        'Loading games...': 'Carregando partidas...',
        'Failed to load data': 'Falha ao carregar os dados',
        'Retry': 'Tentar novamente',
        'No games logged yet': 'Nenhuma partida registrada ainda',
        'No data available.': 'Nenhum dado disponível.',
        'No player data found.': 'Nenhum dado de jogador encontrado.',
        'No games found': 'Nenhuma partida encontrada',
        'No games found.': 'Nenhuma partida encontrada.',
        'No data yet': 'Ainda não há dados',
        'No wins yet': 'Ainda não há vitórias',
        'No losses yet': 'Ainda não há derrotas',
        'No players found': 'Nenhum jogador encontrado',
        'No storytellers found': 'Nenhum narrador encontrado',
        'Unknown': 'Desconhecido',
        'Unknown Script': 'Roteiro desconhecido',
        'Unknown script': 'Roteiro desconhecido',
        'Date unknown': 'Data desconhecida',
        'Not recorded': 'Não registrado',
        'All': 'Todos',
        'All Games': 'Todas as partidas',
        'Games': 'Partidas',
        'games': 'partidas',
        'games |': 'partidas |',
        'players': 'jogadores',
        'good wins': 'vitórias do Bem',
        'evil wins': 'vitórias do Mal',
        'wins': 'vitórias',
        'losses': 'derrotas',
        'Good': 'Bem',
        'Evil': 'Mal',

        // Classificação / página inicial
        'Win Percentages': 'Taxas de vitória',
        'Player Rankings': 'Classificação dos jogadores',
        'Games:': 'Partidas:',
        'Normal Only': 'Somente partidas normais',
        'Teensyville Only': 'Somente Teensyville',
        'Range:': 'Intervalo:',
        'e.g., 67-69': 'ex.: 67-69',
        'Clear': 'Limpar',
        '+ Add Game': '+ Adicionar partida',
        'Add Game': 'Adicionar partida',
        'Edit Game': 'Editar partida',
        'Rank': 'Posição',
        'Name': 'Nome',
        'Rating': 'Pontuação',
        'Game Number': 'Número da partida',
        'Delta': 'Variação',
        'Overall Win %': '% de vitória geral',
        'Good Win %': '% de vitória do Bem',
        'Evil Win %': '% de vitória do Mal',
        'Player Name - Rating History': 'Nome do jogador - Histórico de pontuação',

        // Códigos e formulário de partidas
        'Enter Confirmation Code': 'Digite o código de confirmação',
        'Enter the code to add games': 'Digite o código para adicionar partidas',
        'Enter code...': 'Digite o código...',
        'Verify': 'Verificar',
        'Verifying...': 'Verificando...',
        'Invalid code. Please try again.': 'Código inválido. Tente novamente.',
        'Add New Game': 'Adicionar nova partida',
        'Enter game details below': 'Insira os detalhes da partida abaixo',
        'Input Format Help': 'Ajuda sobre o formato de entrada',
        'Player format:': 'Formato dos jogadores:',
        'One player per line. Autocomplete suggests names and roles as you type.': 'Um jogador por linha. O preenchimento automático sugere nomes e personagens enquanto você digita.',
        'Names:': 'Nomes:',
        'Names can be anything — just be consistent so stats track correctly. Use underscores for spaces.': 'Os nomes podem ser quaisquer um — basta manter a consistência para que as estatísticas sejam registradas corretamente. Use sublinhados no lugar dos espaços.',
        'First name only': 'Somente o primeiro nome',
        'Full name (underscore = space)': 'Nome completo (sublinhado = espaço)',
        'Nickname — whatever your group uses': 'Apelido — use aquele que seu grupo costuma utilizar',
        'Roles & team changes:': 'Personagens e mudanças de equipe:',
        'Multiple roles (use': 'Vários personagens (use',
        'Team change (use': 'Mudança de equipe (use',
        "Put team-changers in their FINAL team's section.": 'Coloque os jogadores que mudam de equipe na seção de sua equipe FINAL.',
        'Storyteller:': 'Narrador:',
        'Multiple storytellers? Use': 'Há vários narradores? Use',
        ').': ').',
        'Fabled & Lorics:': 'Fabled e Lorics:',
        'Optional comma-separated fields below the script. These are game-level modifiers, not player roles.': 'Campos opcionais, separados por vírgulas, abaixo do roteiro. São modificadores da partida, não personagens dos jogadores.',
        'Team 1 Players': 'Jogadores da equipe 1',
        'Team 2 Players': 'Jogadores da equipe 2',
        'Which team is Evil?': 'Qual equipe é do Mal?',
        'Which team won?': 'Qual equipe venceu?',
        'Team 1': 'Equipe 1',
        'Team 2': 'Equipe 2',
        'Script': 'Roteiro',
        'Storyteller': 'Narrador',
        'Fabled': 'Fabled',
        'Lorics': 'Lorics',
        'Loric': 'Loric',
        '(optional)': '(opcional)',
        'e.g., Alex_Rivera': 'ex.: Alex_Rivera',
        'e.g., Djinn, Angel': 'ex.: Djinn, Angel',
        'e.g., Bootlegger': 'ex.: Bootlegger',
        'Submit Game': 'Registrar partida',
        'Delete Game': 'Excluir partida',
        'Enter Edit Code': 'Digite o código de edição',
        'Edit access requires a special code': 'O acesso à edição exige um código especial',
        'Enter edit code...': 'Digite o código de edição...',
        'Invalid code. Edit access required.': 'Código inválido. É necessário ter acesso de edição.',
        'Search for Game to Edit': 'Procurar partida para editar',
        'Search by game number, storyteller, or script': 'Pesquisar por número da partida, narrador ou roteiro',
        'Search by game number, script, or storyteller': 'Pesquisar por número da partida, roteiro ou narrador',
        'Search': 'Pesquisar',
        'Add New Script': 'Adicionar novo roteiro',
        '+ Add New Script...': '+ Adicionar novo roteiro...',
        'Add a custom script to the database': 'Adicionar um roteiro personalizado ao banco de dados',
        'Script Name': 'Nome do roteiro',
        'Category': 'Categoria',
        'Normal (7+ players)': 'Normal (7 ou mais jogadores)',
        'Teensyville (5-6 players)': 'Teensyville (5–6 jogadores)',
        'Save Script': 'Salvar roteiro',
        'Existing Scripts': 'Roteiros existentes',
        'Modify the game details below': 'Modifique os detalhes da partida abaixo',

        // Estatísticas: filtros, abas e tabelas
        'Storyteller:': 'Narrador:',
        'Game Type:': 'Tipo de partida:',
        'Modifiers:': 'Modificadores:',
        'No Modifiers': 'Sem modificadores',
        'Has Any Modifier': 'Com algum modificador',
        'Has Fabled': 'Com Fabled',
        'Has Lorics': 'Com Lorics',
        'Scripts': 'Roteiros',
        'Characters': 'Personagens',
        'Players': 'Jogadores',
        'Head-to-Head': 'Confronto direto',
        'Modifiers': 'Modificadores',
        'Game Size': 'Tamanho da partida',
        'Storytellers': 'Narradores',
        'Streaks': 'Sequências',
        'Category': 'Categoria',
        'Good Wins': 'Vitórias do Bem',
        'Evil Wins': 'Vitórias do Mal',
        'w/ Modifiers': 'c/ modificadores',
        'Script:': 'Roteiro:',
        'All Scripts': 'Todos os roteiros',
        'Normal Total': 'Total de partidas normais',
        'Teensyville Total': 'Total de partidas Teensyville',
        'Role Type:': 'Tipo de personagem:',
        'Townsfolk': 'Cidadãos',
        'Outsiders': 'Forasteiros',
        'Minions': 'Lacaios',
        'Demons': 'Demônios',
        'Travellers': 'Viajantes',
        'Character': 'Personagem',
        'Role Type': 'Tipo de personagem',
        'ELO': 'ELO',
        'Win %': 'Taxa de vitória (%)',
        'Wins': 'Vitórias',
        'Losses': 'Derrotas',
        'Select Player:': 'Selecionar jogador:',
        '-- Choose a player --': '-- Escolha um jogador --',
        '-- Select player --': '-- Selecione um jogador --',
        'Total Games': 'Total de partidas',
        'Win / Loss Streaks': 'Sequências de vitórias e derrotas',
        'Current Streak': 'Sequência atual',
        'No recorded streak': 'Nenhuma sequência registrada',
        'Longest Winning Streak': 'Maior sequência de vitórias',
        'Longest Losing Streak': 'Maior sequência de derrotas',
        'consecutive wins': 'vitórias consecutivas',
        'consecutive losses': 'derrotas consecutivas',
        'Based on all recorded games, regardless of the active filters.': 'Com base em todas as partidas registradas, independentemente dos filtros ativos.',
        'Per-Script Breakdown': 'Desempenho por roteiro',
        'Good Games': 'Partidas do Bem',
        'Evil Games': 'Partidas do Mal',
        'Role History': 'Histórico de personagens',
        'Role': 'Personagem',
        'Type': 'Tipo',
        'Player 1:': 'Jogador 1:',
        'Player 2:': 'Jogador 2:',
        'VS': 'CONTRA',
        'Analyze': 'Analisar',
        'Player 1': 'Jogador 1',
        'Player 2': 'Jogador 2',
        'vs': 'contra',
        'games together': 'partidas juntos',
        'Same Team': 'Mesma equipe',
        'Overall': 'Geral',
        'Both Good': 'Ambos do Bem',
        'Both Evil': 'Ambos do Mal',
        'Opposite Teams': 'Equipes opostas',
        'games on opposite teams': 'partidas em equipes opostas',
        'As Good': 'Como Bem',
        'As Evil': 'Como Mal',
        'Select two players and click "Analyze" to see their matchup history.': 'Selecione dois jogadores e clique em "Analisar" para ver o histórico de confrontos entre eles.',
        'No games with Fabled or Lorics recorded yet.': 'Ainda não há partidas registradas com Fabled ou Lorics.',
        'Games with Modifiers': 'Partidas com modificadores',
        'Games with Fabled': 'Partidas com Fabled',
        'Games with Lorics': 'Partidas com Lorics',
        'Player:': 'Jogador:',
        'All Players': 'Todos os jogadores',
        'Expected': 'Esperado',
        'rates assume random executions, no character abilities, and optimal skip-at-4 strategy. Differences from expected reflect your group\'s skill, character choices, and meta.': 'As taxas pressupõem execuções aleatórias, ausência de habilidades de personagens e a estratégia ideal de pular a execução com quatro jogadores vivos. Diferenças em relação ao esperado refletem a habilidade do grupo, as escolhas de personagens e o metajogo.',
        'Methodology': 'Metodologia',
        'Evil Team': 'Equipe do Mal',
        'Expected Good %': 'Taxa esperada do Bem',
        'Expected Evil %': 'Taxa esperada do Mal',
        'Games Run': 'Partidas narradas',
        'Δ from 50%': 'Δ em relação a 50%',
        'Longest Winning Streak': 'Maior sequência de vitórias',
        'Players with the most consecutive victories': 'Jogadores com o maior número de vitórias consecutivas',
        'Players with the most consecutive defeats': 'Jogadores com o maior número de derrotas consecutivas',
        'Good Win % Over Time': 'Taxa de vitória do Bem ao longo do tempo',
        'Game History': 'Histórico de partidas',
        'Game': 'Partida',
        'Date': 'Data',
        'Winner': 'Vencedor',
        'Good Team': 'Equipe do Bem',
        'Player': 'Jogador',
        'Character Name': 'Nome do personagem',
        'ELO Rating': 'Classificação ELO',
        'Win Rate': 'Taxa de vitória',
        'W-L Record': 'Vitórias–derrotas',
        'Performance by Script': 'Desempenho por roteiro',
        'Played By': 'Jogadores',
        'Games Run': 'Partidas narradas',
        'Deaths by execution': 'Mortes por execução',
        'Deaths by Demon': 'Mortes causadas pelo Demônio',
        'Other deaths': 'Outras mortes',
        'Total recorded deaths': 'Total de mortes registradas',
        'Resurrections': 'Ressurreições',
        'Survived games': 'Partidas sobrevividas',
        'Survival rate': 'Taxa de sobrevivência',
        'Most executions': 'Mais execuções',
        'Executions that actually killed the player': 'Execuções que realmente mataram o jogador',
        'Most deaths by the Demon': 'Mais mortes causadas pelo Demônio',
        'Recorded deaths with cause “Demon”': 'Mortes registradas com causa “Demônio”',
        'Most other deaths': 'Mais mortes por outras causas',
        'Character abilities or other causes': 'Habilidades de personagens ou outras causas',
        'Most deaths overall': 'Mais mortes no total',
        'Executions + all other recorded deaths': 'Execuções + todas as outras mortes registradas',
        'Most resurrections': 'Mais ressurreições',
        'Recorded returns to life': 'Retornos à vida registrados',
        'Most games played': 'Mais partidas disputadas',
        'All games in the archive': 'Todas as partidas do arquivo',
        'Event Rankings': 'Classificação de eventos',
        'Game events': 'Eventos da partida',
        'Counts are based on manually recorded events. Survival is estimated only for games with at least one event recorded.': 'As contagens são baseadas em eventos registrados manualmente. A sobrevivência é estimada apenas para partidas com pelo menos um evento registrado.',
        'No events recorded yet.': 'Nenhum evento registrado ainda.',
        'Best survival rate': 'Maior taxa de sobrevivência',
        'Minimum 3 games with recorded event logs; estimated from the last death/resurrection event.': 'Mínimo de 3 partidas com registros de eventos; estimativa baseada no último evento de morte/ressurreição.',
        'Player event rankings': 'Classificação de eventos dos jogadores',
        'Rankings are calculated from the events recorded in Game Archive. Players with no recorded event are not included in event-count rankings.': 'As classificações são calculadas a partir dos eventos registrados no Arquivo de partidas. Jogadores sem eventos registrados não aparecem nas classificações por quantidade de eventos.',
        'Loading rankings...': 'Carregando classificações...',
        'Count': 'Quantidade',
        'Survival': 'Sobrevivência',
        'Survived / tracked': 'Sobreviveu / registrados',
        'At least 3 games with recorded events are required.': 'São necessárias pelo menos 3 partidas com eventos registrados.',
        'Consecutive Wins': 'Vitórias consecutivas',
        'Consecutive Losses': 'Derrotas consecutivas',
        '50% Balance Line': 'Linha de equilíbrio de 50%',
        'EDITING': 'EM EDIÇÃO',

        // Arquivo de partidas e eventos
        'Browse past games and revisit the stories behind them.': 'Consulte partidas anteriores e relembre as histórias por trás delas.',
        'Enter edit code': 'Inserir código de edição',
        'Search by game number, script, or storyteller': 'Pesquisar por número da partida, roteiro ou narrador',
        'Successful execution': 'Execução bem-sucedida',
        'Death': 'Morte',
        'Resurrection': 'Ressurreição',
        'Demon': 'Demônio',
        'Character ability': 'Habilidade de personagem',
        'Other': 'Outro',
        'Execution': 'Execução',
        'End of game': 'Fim da partida',
        'Day': 'Dia',
        'Night': 'Noite',
        'Players:': 'Jogadores:',
        'No summary has been added to this game yet.': 'Nenhum resumo foi adicionado a esta partida.',
        'Add summary': 'Adicionar resumo',
        'Edit summary': 'Editar resumo',
        'Delete summary': 'Excluir resumo',
        'Add event': 'Adicionar evento',
        'Delete': 'Excluir',
        'Delete this event?': 'Excluir este evento?',
        'Delete this summary?': 'Excluir este resumo?',
        'No events recorded yet.': 'Nenhum evento registrado ainda.',
        'When did it happen?': 'Quando aconteceu?',
        'Cause of death:': 'Causa da morte:',
        'Optional note (or leave blank):': 'Observação opcional (ou deixe em branco):',

        // Mensagens de interação e validação
        'Please select both players.': 'Selecione os dois jogadores.',
        'Please select two different players.': 'Selecione dois jogadores diferentes.',
        'Please enter a code': 'Insira um código.',
        'Please enter players for both teams': 'Insira os jogadores das duas equipes.',
        'Please select which team is Evil and which team won': 'Selecione qual equipe é do Mal e qual equipe venceu.',
        'Please enter the storyteller name': 'Insira o nome do narrador.',
        'Please enter at least one player per team': 'Insira pelo menos um jogador por equipe.',
        'Game submitted successfully!': 'Partida registrada com sucesso!',
        'Failed to submit game. Please try again.': 'Falha ao registrar a partida. Tente novamente.',
        'This code only allows adding games, not editing. Use the edit code.': 'Este código permite apenas adicionar partidas, não editá-las. Use o código de edição.',
        'Please enter a search term': 'Digite um termo para pesquisar.',
        'No games found matching your search': 'Nenhuma partida corresponde à sua pesquisa.',
        'Searching...': 'Pesquisando...',
        'Error searching games. Please try again.': 'Erro ao pesquisar partidas. Tente novamente.',
        'Error searching games. Please try again': 'Erro ao pesquisar partidas. Tente novamente.',
        'Please enter a script name': 'Insira o nome do roteiro.',
        'A script with this name already exists': 'Já existe um roteiro com esse nome.',
        'Access code required. Please enter a code via "Add Game" first.': 'É necessário um código de acesso. Primeiro insira um código em "Adicionar partida".',
        'Saving...': 'Salvando...',
        'Failed to add script. Please try again.': 'Falha ao adicionar o roteiro. Tente novamente.',
        'Failed to delete game.': 'Falha ao excluir a partida.',
        'Failed to delete script.': 'Falha ao excluir o roteiro.',
        'Delete Game': 'Excluir partida',
        'Invalid event type.': 'Tipo de evento inválido.',
        'Invalid phase.': 'Fase inválida.',
        'Enter a valid positive day/night number.': 'Insira um número positivo válido para o dia ou a noite.',
        'Invalid cause.': 'Causa inválida.',
        'This game has no player list to choose from.': 'Esta partida não tem uma lista de jogadores para selecionar.',
        'Player not found in this game. Check the spelling and try again.': 'Jogador não encontrado nesta partida. Confira a grafia e tente novamente.',
        'Edit access enabled on this browser.': 'Acesso de edição habilitado neste navegador.',
        'This code does not have edit permission.': 'Este código não tem permissão de edição.',
        'Could not validate the code.': 'Não foi possível validar o código.',
        'Could not save the summary.': 'Não foi possível salvar o resumo.',
        'Could not delete the summary.': 'Não foi possível excluir o resumo.',
        'Could not save the event.': 'Não foi possível salvar o evento.',
        'Could not delete the event.': 'Não foi possível excluir o evento.',

        // Erros de inicialização e Supabase
        'Site failed to load': 'Falha ao carregar o site',
        'The app didn\'t start. This is almost always a setup issue. Most common causes:': 'O aplicativo não iniciou. Quase sempre isso é um problema de configuração. As causas mais comuns são:',
        'Detected error:': 'Erro detectado:',
        'Typo in': 'Erro de digitação em',
        'a missing comma or quote around your Supabase URL/key breaks the whole site. Double-check that file.': 'uma vírgula ou aspas ausentes na URL/chave do Supabase podem impedir o funcionamento do site inteiro. Confira esse arquivo.',
        'Supabase project paused': 'Projeto Supabase pausado',
        'free Supabase projects pause after about a week of inactivity. Open your Supabase dashboard and resume it.': 'projetos gratuitos do Supabase podem ser pausados após cerca de uma semana de inatividade. Abra o painel do Supabase e reative o projeto.',
        'Wrong URL or key': 'URL ou chave incorreta',
        'confirm your Project URL and the': 'confirme se a URL do projeto e a',
        'key (from the Legacy tab) are pasted correctly.': 'chave (na aba Legacy) foram copiadas corretamente.',
        'For the exact error, open your browser console: press': 'Para ver o erro exato, abra o console do navegador: pressione',
        'then click': 'e clique em',
        'Reload': 'Recarregar',
        'Setup guide': 'Guia de configuração',
        'Demo Mode — showing sample data.': 'Modo de demonstração — exibindo dados de exemplo.',
        'Set up your own': 'Configure o seu próprio projeto',
        'Couldn\'t reach your Supabase project. Common causes:': 'Não foi possível acessar seu projeto Supabase. Causas comuns:',
        'Project paused': 'Projeto pausado',
        'free Supabase projects pause after ~1 week of inactivity. Open your Supabase dashboard and resume it.': 'projetos gratuitos do Supabase podem ser pausados após cerca de uma semana de inatividade. Abra o painel do Supabase e reative o projeto.',
        'Wrong URL or key': 'URL ou chave incorreta',
        'double-check your Project URL and anon key in': 'confira a URL do projeto e a chave anon em',
        'No player data found.': 'Nenhum dado de jogador encontrado.',
        'Could not load event statistics:': 'Não foi possível carregar as estatísticas de eventos:',
        'Could not load games:': 'Não foi possível carregar as partidas:',
        'Could not initialize event statistics:': 'Não foi possível inicializar as estatísticas de eventos:',
        'Please try again.': 'Tente novamente.',
        'Invalid confirmation code': 'Código de confirmação inválido.',
        'Supabase is not configured.': 'O Supabase não está configurado.',
        'Edit access required.': 'É necessário ter acesso de edição.',
        'Access code required to add scripts': 'É necessário um código de acesso para adicionar roteiros.',
        'Failed to fetch': 'Falha ao buscar os dados.',
        'NetworkError when attempting to fetch resource.': 'Erro de rede ao tentar buscar os dados.',
        'Edit access required. Use the edit code.': 'É necessário ter acesso de edição. Use o código de edição.',
        'Edit access required to delete scripts.': 'É necessário ter acesso de edição para excluir roteiros.',
        'Edit access required to delete games.': 'É necessário ter acesso de edição para excluir partidas.',
        'Demo mode: Configure Supabase in site-config.js to add games.': 'Modo de demonstração: configure o Supabase em site-config.js para adicionar partidas.',
        'Demo mode: Configure Supabase in site-config.js to edit games.': 'Modo de demonstração: configure o Supabase em site-config.js para editar partidas.',
        'Demo mode: Configure Supabase in site-config.js to delete games.': 'Modo de demonstração: configure o Supabase em site-config.js para excluir partidas.',
        'Demo mode: Configure Supabase in site-config.js to add scripts.': 'Modo de demonstração: configure o Supabase em site-config.js para adicionar roteiros.',
        'Demo mode: Configure Supabase in site-config.js to delete scripts.': 'Modo de demonstração: configure o Supabase em site-config.js para excluir roteiros.',
        'Demo mode: Configure Supabase in site-config.js to save summaries.': 'Modo de demonstração: configure o Supabase em site-config.js para salvar resumos.',
        'Failed to load game for editing. Please try again.': 'Falha ao carregar a partida para edição. Tente novamente.',
        'Failed to load game for editing.': 'Falha ao carregar a partida para edição.',
        'Error adding script:': 'Erro ao adicionar roteiro:',
        'Error deleting script:': 'Erro ao excluir roteiro:',
        'Error verifying code:': 'Erro ao verificar o código:',
        'Error loading game:': 'Erro ao carregar a partida:',
        'Error submitting game:': 'Erro ao registrar a partida:',
        'Error deleting game:': 'Erro ao excluir a partida:',

        // Textos de diálogo do arquivo de partidas
        'Enter the edit code to manage summaries and game events:': 'Digite o código de edição para gerenciar resumos e eventos das partidas:',
        'You can write multiple paragraphs.': 'Você pode escrever vários parágrafos.',
        'Player name (copy exactly from this list):': 'Nome do jogador (copie exatamente desta lista):',
        'Event type:': 'Tipo de evento:',
        '1 = Successful execution': '1 = Execução bem-sucedida',
        '2 = Other death': '2 = Outra morte',
        '3 = Resurrection': '3 = Ressurreição',
        'When did it happen?': 'Quando aconteceu?',
        '1 = Day': '1 = Dia',
        '2 = Night': '2 = Noite',
        '3 = End of game': '3 = Fim da partida',
        'Which day?': 'Qual dia?',
        'Which night?': 'Qual noite?',
        'Cause of death:': 'Causa da morte:',
        '1 = Demon': '1 = Demônio',
        '2 = Character ability': '2 = Habilidade de personagem',
        '3 = Other': '3 = Outra',
        'Delete this event?': 'Excluir este evento?',
        'Delete this summary?': 'Excluir este resumo?',

        // Estatísticas de eventos
        'Deaths by execution': 'Mortes por execução',
        'Deaths by Demon': 'Mortes causadas pelo Demônio',
        'Other deaths': 'Outras mortes',
        'Total recorded deaths': 'Total de mortes registradas',
        'Survived games': 'Partidas sobrevividas',
        'Survival rate': 'Taxa de sobrevivência',
        'Most executions': 'Mais execuções',
        'Executions that actually killed the player': 'Execuções que realmente mataram o jogador',
        'Most deaths by the Demon': 'Mais mortes causadas pelo Demônio',
        'Recorded deaths with cause “Demon”': 'Mortes registradas com causa “Demônio”',
        'Most other deaths': 'Mais mortes por outras causas',
        'Character abilities or other causes': 'Habilidades de personagens ou outras causas',
        'Most deaths overall': 'Mais mortes no total',
        'Executions + all other recorded deaths': 'Execuções + todas as outras mortes registradas',
        'Most resurrections': 'Mais ressurreições',
        'Recorded returns to life': 'Retornos à vida registrados',
        'Most games played': 'Mais partidas disputadas',
        'All games in the archive': 'Todas as partidas do arquivo',

        // Botões e rótulos adicionais gerados dinamicamente
        'Event Rankings': 'Classificação de eventos',
        'Edit': 'Editar',
        'Update Game': 'Atualizar partida',
        'Updating...': 'Atualizando...',
        'Submitting...': 'Enviando...',
        'Submit error:': 'Erro ao registrar:',
        'Delete error:': 'Erro ao excluir:',
        'Search error:': 'Erro na pesquisa:',
        'Save Script': 'Salvar roteiro',
        'Add New': 'Adicionar novo',
        'No events recorded yet.': 'Nenhum evento registrado ainda.'
    };

    // Padrões para textos que incluem valores variáveis (números, nomes, IDs etc.).
    // Também podem ser editados aqui, sem modificar os arquivos originais.
    const PATTERNS = [
        [/^(\d+) games$/i, '$1 partidas'],
        [/^(\d+) game$/i, '$1 partida'],
        [/^(\d+) players$/i, '$1 jogadores'],
        [/^(\d+) good wins$/i, '$1 vitórias do Bem'],
        [/^(\d+) evil wins$/i, '$1 vitórias do Mal'],
        [/^(\d+) wins$/i, '$1 vitórias'],
        [/^(\d+) losses$/i, '$1 derrotas'],
        [/^(\d+) consecutive wins$/i, '$1 vitórias consecutivas'],
        [/^(\d+) consecutive losses$/i, '$1 derrotas consecutivas'],
        [/^(\d+) games together$/i, '$1 partidas juntos'],
        [/^(\d+) games on opposite teams$/i, '$1 partidas em equipes opostas'],
        [/^(\d+) games with Modifiers$/i, '$1 partidas com modificadores'],
        [/^Good: (.+)$/i, 'Bem: $1'],
        [/^Evil: (.+)$/i, 'Mal: $1'],
        [/^ST: (.+)$/i, 'Narrador: $1'],
        [/^Storyteller: (.+)$/i, 'Narrador: $1'],
        [/^Are you sure you want to delete Game #(\d+)\? This cannot be undone\.$/i, 'Tem certeza de que deseja excluir a partida nº $1? Esta ação não pode ser desfeita.'],
        [/^Delete script "(.+)"\? This cannot be undone\.$/i, 'Excluir o roteiro "$1"? Esta ação não pode ser desfeita.'],
        [/^Game #(\d+) updated successfully!$/i, 'Partida nº $1 atualizada com sucesso!'],
        [/^Game #(\d+) deleted\.$/i, 'Partida nº $1 excluída.'],
        [/^Script "(.+)" added successfully!$/i, 'Roteiro "$1" adicionado com sucesso!'],
        [/^(.+?) — All Games$/i, '$1 — Todas as partidas'],
        [/^(.+?) as (.+)$/i, '$1 como $2'],
        [/^(Normal|Teensyville) Total$/i, (_, category) => category === 'Normal' ? 'Total de partidas normais' : 'Total de partidas Teensyville'],
        [/^Game #(\d+)$/i, 'Partida nº $1'],
        [/^Game #(\d+) (.+)$/i, 'Partida nº $1 — $2'],
        [/^(.+?) - Rating History$/i, '$1 - Histórico de pontuação'],
        [/^(.+?) Analytics$/i, '$1 — Estatísticas'],
        [/^(Good|Evil) Won$/i, (_, team) => (team.toLowerCase() === 'good' ? 'Bem venceu' : 'Mal venceu')],
        [/^Event added to game #(\d+)\.$/i, 'Evento adicionado à partida nº $1.'],
        [/^Summary for game #(\d+) saved\.$/i, 'Resumo da partida nº $1 salvo.'],
        [/^Summary for game #(\d+) deleted\.$/i, 'Resumo da partida nº $1 excluído.'],
        [/^Summary for game #(\d+):([\s\S]*)$/i, (_, id, tail) => 'Resumo da partida nº ' + id + ':' + tail.replace('You can write multiple paragraphs.', 'Você pode escrever vários parágrafos.')],
        [/^Could not load games: (.+)$/i, 'Não foi possível carregar as partidas: $1'],
        [/^Could not load event statistics: (.+)$/i, 'Não foi possível carregar as estatísticas de eventos: $1'],
        [/^Could not initialize event statistics: (.+)$/i, 'Não foi possível inicializar as estatísticas de eventos: $1'],
        [/^Could not save the summary\.$/i, 'Não foi possível salvar o resumo.'],
        [/^Could not delete the summary\.$/i, 'Não foi possível excluir o resumo.'],
        [/^Delete the summary for game #(\d+)\?$/i, 'Excluir o resumo da partida nº $1?'],
        [/^Which (day|night)\?$/i, (_, period) => period.toLowerCase() === 'day' ? 'Qual dia?' : 'Qual noite?'],
        [/^Player name \(copy exactly from this list\):\n([\s\S]*)$/i, 'Nome do jogador (copie exatamente desta lista):\n$1'],
        [/^Event type:\n([\s\S]*)$/i, (_, body) => 'Tipo de evento:\n' + body.split('\n').map(translate).join('\n')],
        [/^When did it happen\?\n([\s\S]*)$/i, (_, body) => 'Quando aconteceu?\n' + body.split('\n').map(translate).join('\n')],
        [/^Cause of death:\n([\s\S]*)$/i, (_, body) => 'Causa da morte:\n' + body.split('\n').map(translate).join('\n')],
        [/^Optional note \(or leave blank\):$/i, 'Observação opcional (ou deixe em branco):'],
        [/^Game #([0-9]+):$/i, 'Partida nº $1:']
    ];

    function translate(value) {
        if (typeof value !== 'string') return value;
        if (Object.prototype.hasOwnProperty.call(TRANSLATIONS, value)) {
            return TRANSLATIONS[value];
        }
        for (const [pattern, replacement] of PATTERNS) {
            if (pattern.test(value)) {
                return typeof replacement === 'function'
                    ? value.replace(pattern, (...args) => replacement(...args))
                    : value.replace(pattern, replacement);
            }
        }
        return value;
    }

    function translateTextNode(node) {
        if (!node || node.nodeType !== Node.TEXT_NODE) return;
        const parent = node.parentElement;
        if (!parent || parent.closest('script, style, code, pre, textarea, [contenteditable="true"]')) return;

        const original = node.nodeValue;
        const trimmed = original.trim();
        if (!trimmed) return;

        const translated = translate(trimmed);
        if (translated !== trimmed) {
            const leading = original.match(/^\s*/)[0];
            const trailing = original.match(/\s*$/)[0];
            node.nodeValue = leading + translated + trailing;
        }
    }

    function translateAttribute(element, attribute) {
        if (!element || !element.hasAttribute || !element.hasAttribute(attribute)) return;
        if (attribute === 'value' && !(element.tagName === 'INPUT' && /^(button|submit|reset)$/i.test(element.type))) return;
        if (attribute === 'content' && !(element.tagName === 'META' && element.name === 'description')) return;
        const original = element.getAttribute(attribute);
        const translated = translate(original);
        if (translated !== original) element.setAttribute(attribute, translated);
    }

    function translateElement(element) {
        if (!element || element.nodeType !== Node.ELEMENT_NODE) return;
        const attributes = ['placeholder', 'title', 'aria-label', 'alt', 'value', 'content'];
        attributes.forEach(attribute => translateAttribute(element, attribute));
        // Também percorre os atributos de todos os descendentes (placeholders,
        // títulos de botões, rótulos acessíveis etc.). Os valores internos dos
        // campos e das opções não são modificados.
        element.querySelectorAll('*').forEach(child => {
            attributes.forEach(attribute => translateAttribute(child, attribute));
        });
        // Textos das opções são traduzidos; seus atributos value permanecem intactos.
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                const parent = node.parentElement;
                if (!parent || parent.closest('script, style, code, pre, textarea, [contenteditable="true"]')) {
                    return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(translateTextNode);
    }

    function translateTree(node) {
        if (!node) return;
        if (node.nodeType === Node.TEXT_NODE) {
            translateTextNode(node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
            translateElement(node);
        }
    }

    // Tradução de textos desenhados em gráficos Chart.js.
    function translateObject(value, seen = new WeakSet()) {
        if (!value || typeof value !== 'object') return;
        if (seen.has(value)) return;
        seen.add(value);
        if (Array.isArray(value)) {
            for (let i = 0; i < value.length; i++) {
                if (typeof value[i] === 'string') value[i] = translate(value[i]);
                else translateObject(value[i], seen);
            }
            return;
        }
        for (const key of Object.keys(value)) {
            if (typeof value[key] === 'string') value[key] = translate(value[key]);
            else translateObject(value[key], seen);
        }
    }

    function patchChart() {
        const OriginalChart = window.Chart;
        if (typeof OriginalChart !== 'function' || OriginalChart.__ptBrTranslationPatched) return;

        if (OriginalChart.prototype && typeof OriginalChart.prototype.update === 'function') {
            const originalUpdate = OriginalChart.prototype.update;
            OriginalChart.prototype.update = function (...args) {
                if (this.config) translateObject(this.config);
                return originalUpdate.apply(this, args);
            };
        }

        const WrappedChart = new Proxy(OriginalChart, {
            construct(target, args, newTarget) {
                if (args[1]) translateObject(args[1]);
                return Reflect.construct(target, args, newTarget);
            }
        });
        Object.defineProperty(WrappedChart, '__ptBrTranslationPatched', { value: true });
        window.Chart = WrappedChart;
    }

    // Disponibiliza a função global para uso futuro, sem exigir alterações nos scripts atuais.
    window.t = translate;
    window.TRANSLATIONS = TRANSLATIONS;

    // Traduz alertas, confirmações e prompts nativos do navegador.
    ['alert', 'confirm', 'prompt'].forEach(method => {
        const original = window[method];
        if (typeof original !== 'function') return;
        window[method] = function (message, ...args) {
            return original.call(window, translate(message), ...args);
        };
    });

    function start() {
        translateTree(document.documentElement);
        patchChart();

        const observer = new MutationObserver(records => {
            for (const record of records) {
                if (record.type === 'characterData') {
                    translateTextNode(record.target);
                } else if (record.type === 'attributes') {
                    translateAttribute(record.target, record.attributeName);
                } else {
                    record.addedNodes.forEach(translateTree);
                }
            }
        });

        observer.observe(document.documentElement, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: ['placeholder', 'title', 'aria-label', 'alt', 'value', 'content']
        });

        // Torna o observador acessível para diagnóstico no console, se necessário.
        window.__ptBrTranslationObserver = observer;
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start, { once: true });
    } else {
        start();
    }
})();
