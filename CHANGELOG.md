# Changelog

## 0.6.1

- O Gerenciador de Soluções cria controles para as linhas visíveis e uma pequena reserva. A navegação foi testada com 20 mil entradas simuladas.
- A prévia detecta alterações de horário em cada dicionário de recursos, inclusive ao restaurar uma versão mais antiga.
- A validação de argumentos identifica o parâmetro inválido. O editor preserva a propriedade das tarefas de análise ao cancelar consultas substituídas.
- O processamento de Git e a análise de C# para inserção de eventos deixam a interface livre durante o trabalho em segundo plano.
- A barra de título usa o novo SVG. O executável, a janela e o instalador usam o ICO com nove tamanhos.
- O histórico verifica se o conteúdo ainda corresponde à edição antes de desfazer ou refazer.
- A reversão preserva a cópia original quando outro arquivo ocupa o caminho. As gravações do mesmo processo são serializadas por caminho.
- O catálogo exige a revisão anterior ao publicar uma nova versão.
- O modo seguro dispensa a criação do WebView2. Se a inicialização do editor não terminar em 30 segundos, o editor simples assume.
- Novos testes cobrem concorrência, recuperação, Unicode, recursos da marca e integração do Monaco. As 35 suítes .NET passaram no Windows ARM64, e o aplicativo abriu, editou e gravou documentos em ARM64 e em x64 por emulação.

## 0.5.0-preview.25

Entrega conjunta sobre a prévia 11. Os limites conhecidos estão no README.

- 13 • Dispositivos favoritos, orientação, simulação de escala, fonte, texto e JSON, edição de estados adaptativos e verificação de layout por largura e estado.
- 14 • Contexto de projeto no Monaco, completamento e correções de XAML, navegação, imagens e ordem opcional de atributos.
- 16 • Índice incremental local, BM25, vetores ONNX opcionais, .pincelignore, revisão de contexto e bloqueio de provedores externos.
- 17 • Histórico opcional, instruções e modelos por projeto e tarefa, orçamento estimado e planos de geração ou refatoração.
- 18 • Consultor com sete notas, regras, sugestões ignoradas, histórico e exportação Markdown.
- 20 • Edição de quadros e curvas, gravação de transformações, mapa de protótipo, cenários simulados e ações de captura PNG e MP4.
- 21 • Gerenciamento de projetos, referências, propriedades e transferências transacionais no explorador.
- 25 • Central com pesquisa, perfis, restauração, conflitos de atalhos e opções locais do projeto.

## 0.5.0-preview.11

Etapa 10 de alinhamento, espaçamento e navegação. A prévia 10 já continha a etapa anterior.

- Distribuição por centros e por intervalos em ambos os eixos, medidas com Alt e encaixe por centros e linhas de base.
- Edição visual de Margin, Padding e CornerRadius com desfazer agrupado.
- Área expansível, zoom suave opcional, ajuste de seleção múltipla e de todas as pranchetas, minimapa e histórico de enquadramentos.
- Comparação adaptativa da mesma página, prévia limpa e interação local com os controles.
- Suíte Pincel.Board.Tests e precisão de centésimos nos deslocamentos. Nenhuma dependência nova.

## 0.5.0-preview.10

## Manipulação direta na prévia 10

| Ação | Como usar |
| --- | --- |
| Girar | Selecione um objeto e arraste o círculo acima dele. Shift arredonda o giro em passos de 15°. |
| Redimensionar | Arraste qualquer uma das oito alças. Alt mantém o centro e Shift mantém a proporção. Combine as duas teclas se quiser. |
| Transformar sem mudar o tamanho de layout | Ctrl+T ativa a escala visual. Shift mantém a proporção. Arraste o ponto de origem, segurando Ctrl se ele coincidir com uma alça. Em Editar → Transformar, ajuste também inclinação, deslocamento e origem numérica. |
| Duplicar e repetir | Segure Alt antes de arrastar o corpo do objeto ou do grupo. Ctrl+R repete a última operação na seleção atual, inclusive a duplicação com deslocamento. |
| Bloquear e ocultar | Use o cadeado e o olho na árvore, ou Ctrl+Shift+L e Ctrl+Shift+H. O editor guarda as marcas localmente por caminho e conteúdo salvo. Alterações externas podem invalidá-las. |
| Isolar e escolher entre sobrepostos | Use Editar → Isolar seleção ou o menu de contexto. Clique com o botão direito na sobreposição e abra Objetos sob o cursor. Esc cancela o gesto, sai da transformação livre e depois do isolamento, uma etapa por vez. |
| Selecionar semelhantes | Compare tipo, propriedade ou cor local na página inteira, no mesmo contêiner ou dentro do isolamento. |
| Transferir | Em Editar, escolha Copiar propriedades e depois Colar propriedades. Para copiar um objeto completo use Ctrl+C e Ctrl+Shift+V. A posição é local ao Canvas, Grid ou RelativePanel de destino. |
| Trocar tipo | Em Editar → Trocar tipo de controle, confira os descartes antes de aplicar. Revise código C#, estilos e recursos externos que dependam do tipo anterior. |
| Desfazer | Ctrl+Z desfaz a operação inteira no designer. Ctrl+Y refaz. A cópia para a área de transferência e a ativação das ferramentas não alteram o documento. |

As alças de transformação atuam sobre um objeto por vez. A rotação e a escala são compostas com a transformação anterior. Expressões como um Binding no próprio RenderTransform bloqueiam a composição para evitar perda de dados. Alterar RenderTransformOrigin muda a origem do conjunto inteiro. Em painéis de fluxo como StackPanel, o contêiner determina a posição final. Use Canvas para deslocamentos absolutos.

As edições interativas entram na fila de renderização sem a espera adaptativa usada durante a digitação.

## 0.5.0-preview.9

- Seleção incremental, painel de propriedades em etapas, seletor de cores sob demanda e listas de navegação carregadas ao abrir.
- Correções na seleção múltipla, identificação de elementos, troca de abas, monitor de desempenho e navegação pela solução.
- Leitura assíncrona de prévias e metadados de arquivos recentes. Abertura de mídia externa por duplo clique.
- Adicionados testes de regressão, medições no diagnóstico e teste de seleção na cópia temporária do Windows.

## 0.5.0-preview.8

Etapa 8: sistema de ícones.

- Catálogo único (Pincel.Core/Icons/icones.json, embutido no núcleo) com 98 desenhos próprios: ferramentas, Gerenciador de Soluções, arquivos, barra de ferramentas, estados, 56 controles e o logotipo (preservado como estava). O app, os testes e a folha de revisão leem a mesma fonte.
- Grade de 16 × 16 (controles em 14 × 14) e variantes ajustadas para 12, 14, 16, 20, 24 e 32 px: as extremidades encaixam na grade de pixels (meio pixel para traços ímpares, pixel inteiro para traços pares e preenchimentos) e o raio dos arcos acompanha o encaixe, então círculos continuam redondos em todos os tamanhos. Traços padronizados em 1 e 1,5 px.
- Estados normal, ativo, inativo, selecionado e desabilitado (Icons.Render).
- Ícones novos: compilar (martelo), Git, assistente de IA, linha do tempo e parar; propriedades redesenhado como controles deslizantes. Os controles desenhados em coordenadas inteiras ficaram nítidos em 14 px.
- Cores discretas por tipo de arquivo: XAML azul, C# verde, JSON areia, pastas âmbar, Git terracota.
- Ferramentas › Catálogo de ícones: pesquisa e mostra cada ícone em todas as escalas, no estado escolhido.
- Ferramentas › Inserir ícone Fluent: 125 glifos do Segoe Fluent Icons com nomes e busca em português (também por código, como E74E); insere FontIcon ou, quando existe, SymbolIcon no contêiner selecionado.

## 0.5.0-preview.7

Etapa 7: acabamento visual.

- Medidas padrão (Metrics): controles de 24, 28 e 32 px, com 20 px só para botões dentro de cabeçalhos de painel e abas, como no VS; espaçamentos de 4, 8, 12 e 16; fontes de 11, 12, 13, 14 e 18. Caixas de texto e listas suspensas passaram de 22 para 24 px; botões com texto de 26 para 28 px.
- Um só menu de contexto (PincelMenu, 24 menus) e um só componente de diálogo (PincelDialog, 27 diálogos): mesmo fundo, borda e respiro, controles com as cores do Visual Studio e a ordem fixa dos botões.
- Estados de passar o mouse, pressionado, ligado e desabilitado nos botões próprios usando recursos de tema; foco por teclado visível com a cor de destaque.
- Divisores entre painéis discretos (aparecem ao passar o mouse e ficam roxos ao arrastar) e barras de rolagem em cinza suave, com trilho invisível.
- Dicas com atalho no padrão "Comando (atalho)" e títulos de aba longos cortados com reticências (o caminho completo continua na dica).
- Alto contraste: com o tema de contraste do Windows ligado, fundos, textos, bordas e seleção passam a usar as cores do sistema, e voltam ao desligar (sem reiniciar). Os estilos próprios têm uma versão de alto contraste para cada cor.

## 0.5.0-preview.6

Etapa 6: janelas, painéis e abas.

- Encaixe livre: arrastar o título ou a aba de um painel mostra indicadores de destino. Sobre cada região aparece uma bússola (centro = virar aba ali; esquerda, direita, cima e baixo = ir para a região daquele lado); sobre os documentos, os indicadores das bordas. Um contorno mostra onde a página vai ficar. Soltar o título fora dos indicadores destaca o painel, como antes. A distribuição das páginas é lembrada entre sessões.
- Maximizar temporariamente qualquer painel dentro da janela (menu do painel › Maximizar painel; Esc ou Janela › Restaurar painel maximizado volta). Ocultar automaticamente, fixar e destacar continuam como estavam.
- Grupos de documentos: Janela › Grupos de documentos (ou ⚙ nas abas) divide a área em dois, lado a lado ou um embaixo do outro, com divisor arrastável. O segundo grupo tem um editor de código próprio, sincronizado nos dois sentidos com o grupo principal; o designer visual fica no grupo principal.
- Abas: roda do mouse e setas para rolar quando não cabem; aba temporária em itálico ao clicar uma vez num arquivo do Gerenciador de Soluções (substituída pelo próximo arquivo; editar, fixar, duplo clique ou "Manter aberta" a tornam normal); cadeado de somente leitura; ⚠ e aviso no tooltip para alteração externa; caminho completo no tooltip; cor opcional por projeto (Preferências › Documentos ou ⚙ › Cores por projeto). A reordenação por arraste respeita as abas fixadas.
- Fechados recentemente: Arquivo › Fechados recentemente e o fim da lista ⋯ das abas, além do Ctrl+Shift+T.
- Modo sem distrações (Exibir › Modo sem Distrações): só os documentos, em tela cheia. Tela cheia com aviso de saída; Esc (sem seleção no designer) ou Shift+Alt+Enter saem.
- Perfis de layout guardam a distribuição das páginas, a divisão dos documentos e, para cada janela destacada, o monitor e a escala. Na restauração, a janela volta para a mesma tela com o tamanho ajustado à escala atual; se aquele monitor não existir mais, vai centralizada para a tela principal. Perfis antigos continuam válidos.
- Núcleo novo em Pincel.Core/Layout (perfis, destinos de encaixe, ordem das abas, fechados recentes, posicionamento por monitor e cores por projeto), com a suíte Pincel.Layout.Tests.

## 0.5.0-preview.5

Etapa 5: desempenho.

- Medição de desempenho com um projeto sintético de 5000 arquivos e uma página de 2000 elementos.
- Monitor interno (PerformanceMonitor): tempos de abrir documento, abrir solução, montar a prévia, consultor de design, resposta do editor e salvar, com média, percentil 95 e máximo. Aparece em Notificações e no diagnóstico exportado.
- Abrir solução em segundo plano e cancelável: a leitura das pastas roda fora da interface, e pedir outra solução cancela a anterior.
- Prévia com frequência adaptativa: depois de uma montagem demorada, a próxima espera proporcionalmente (até 1,5 s), para a digitação não travar em páginas grandes.
- Modo econômico (Preferências › Desempenho): prévia e consultor menos frequentes, verificação de arquivos a cada 20 s em vez de 8 s.
- Limite de memória dos caches (Preferências › Desempenho, padrão 512 MB): acima dele, os recursos do App.xaml, as geometrias dos ícones e a estrutura dos documentos inativos são liberados (no máximo uma vez por minuto).
- Listas grandes: o Gerenciador de Soluções mostra pastas em lotes de 400 itens com "Mostrar mais"; a Lista de Erros cria no máximo 1000 linhas e pede filtro; em Objetos e Linha do Tempo, contêineres com mais de 150 filhos começam recolhidos na primeira abertura da página.

## 0.5.0-preview.4

Etapa 4: extensões e separação entre interface e processamento.

- API interna de extensões (versão 1) em Pincel.Core.Extensions: comandos, regras da inspeção, importadores, exportadores e painéis, com manifesto versionado (pincel-extension.json). Carregamento de %LOCALAPPDATA%\Pincel\Extensoes, desligado por padrão, com aviso de que extensões rodam com as permissões do Pincel. Novo Ferramentas › Extensões… (guia no README).
- Recursos internos convertidos para a API: a importação de HTML, Figma JSON e XAML WPF/UWP passou a ser um importador registrado, e a inspeção ganhou a regra "Nomes repetidos" (x:Name repetido fora de templates), registrada como extensão interna.
- Isolamento de painéis: quando a pilha de uma exceção aponta Objetos, Estados, Propriedades ou Gerenciador de Soluções, o painel é reconstruído (até três vezes por sessão) e a barra de status avisa.
- Relatório local de falha: a sessão marca o início e o fechamento normal. Se a sessão anterior terminou sem fechar o Pincel, a próxima abertura gera em Falhas um JSON com versão, sistema, contagens e as últimas mensagens do log, sem caminhos, nomes de arquivos, e-mails, endereços, chaves, trechos de XAML ou o nome do usuário. Falhas fatais em threads de fundo passam a ir para o log. Novo Arquivo › Relatórios de falha.
- Processamento fora da interface: o relatório de diferenças da tela de versões passou para Pincel.Core (DiffReport, com cancelamento); a auditoria e as regras da inspeção rodam juntas em segundo plano.
- Menos referências globais: os painéis do Git não usam mais App.Shell; recebem da janela uma interface (IGitPanelHost).
- Atalhos fixos Ctrl+S, Ctrl+Shift+S, Ctrl+O, Ctrl+Shift+O, Ctrl+F4 e Ctrl+Shift+T passam pelo registro de comandos (pendência da etapa 3).

## 0.5.0-preview.3

Etapa 3: comandos, estado, notificações e erros.

- Serviço de comandos (ICommandService): cada item de menu registra um comando com identificador "Menu › Título", atalho, ícone e condição. Menus, Ctrl+Q, botões Iniciar/Parar/Layouts da barra de ferramentas, F5, atalhos personalizados (Ctrl+Shift+2 a 9) e o menu de contexto do objeto (agrupar, ordem, alinhar, layout) executam pelo mesmo registro. Atalhos personalizados já gravados continuam valendo.
- Proteção contra clique repetido: um comando assíncrono em execução não roda de novo até terminar; a barra de status avisa. Ao abrir um menu, itens de comandos em execução ou indisponíveis aparecem desligados.
- Estado central (IAppState): documento ativo, seleção, modo de exibição, compilação, app em execução e solução, com evento de mudança.
- Central de notificações (INotificationService): barra de status, avisos e erros do log e falhas de comandos entram num histórico único de 200 mensagens. O sino acende só com erro; erros do log e de comandos também aparecem como aviso discreto no canto inferior direito (some em 8 s ou no X, no máximo três).
- Erros padronizados: PincelException e ErrorReport (mensagem em português por tipo de exceção e linha de log com contexto). Falhas de comando vão para o log com o nome do comando. Blocos catch que engoliam erros agora registram o motivo.
- Ciclo de vida: ao fechar a janela, o editor cancela análises e fecha o WebView2, e os temporizadores param. Ao fechar uma aba, os rascunhos de protótipo da página também saem da memória.
- Investigação de vazamento: documentos fechados são acompanhados por referência fraca. "Exportar diagnóstico" mostra quantos continuam na memória depois de uma coleta e o tamanho dos caches por documento.

## 0.5.0-preview.2

Etapa 2: serviços e injeção de dependências. O comportamento visível não muda.

- Contêiner de serviços (Microsoft.Extensions.DependencyInjection) criado em App.OnLaunched. A janela principal recebe os serviços pelo construtor.
- Pincel.Core/Services: FileTransaction (diário de operações em vários arquivos, reversão completa e recuperação de diários interrompidos), FileService, ProjectService e SettingsMigration.
- Pincel/Services: DocumentService (abrir, salvar, backups, guias fechadas e sessão de recuperação), SettingsService, Lixeira do Windows e o montador do contêiner.
- Criar página, duplicar página e renomear o par .xaml/.xaml.cs passam por transação: os dois arquivos mudam juntos ou nenhum muda, também depois de uma queda do processo.
- Abrir, recarregar e fechar soluções passam por ProjectService. Abrir, salvar e listar versões passam por DocumentService.
- settings.json ganha SchemaVersion com migração em cadeia. O arquivo antigo é copiado para settings.v0.json na primeira migração. Um settings.json de uma versão mais nova é lido, mas nunca regravado.
- Operações interrompidas por queda são desfeitas na abertura, com aviso na barra de status e em Notificações.
- Nova suíte Pincel.Services.Tests.

## 0.5.0-preview.1

Etapa 1 sem acesso ao Windows. A correção dos erros de compilação e de execução depende da primeira execução real e fica para a validação final.

- Barra de título: avatar genérico de "sem perfil" (20 px, botão plano de 32 × 24 com menu "Nenhuma conta conectada") no lugar das iniciais do usuário do Windows.
- Notificações: sino com ponto vermelho, visível só depois de um erro registrado no log; some ao abrir as notificações.
- Auditoria estática: versões de todos os pacotes NuGet confirmadas no nuget.org, arquivos referenciados pelos projetos conferidos, App.xaml validado como XML e estrutura de todos os arquivos C# conferida.

## 0.4.0-preview.4

- Guias arrastáveis e numéricas com encaixe e recuperação por aba em DesignSurface.Guides, BoardGuides e MainWindow.Recovery.
- Seleção de semelhantes e repetição no Canvas em DesignerPattern. Propriedades com preferências persistentes, origem, filtros e cores recentes.
- Revisão do catálogo de ícones.
- Editor de múltiplos contornos em AnchorPath e MainWindow.Paths. Importação e exportação de arquivos em SvgDrawing, DesignSurface.Vector e MainWindow.Svg.
- Agendamento de análises e redução de mensagens redundantes em MonacoEditor e pincel-editor.js.
- Novos testes para âncoras, guias, preferências, repetição, SVG, ícones e fila do editor.

## 0.4.0-preview.3

- Adicionados histórico por documento, mesclagem de três vias e recuperação de rascunhos protegida por usuário.
- Integrados desfazer em lote, seleção parcial das propostas da IA, grupos de substituição e renomeação XAML local.
- Adicionados perfis de layout, ajustes para telas estreitas e restauração de seleção e rolagem.
- Ampliados comandos Git e testes automatizados, incluindo executor opcional para Windows.

## 0.4.0-preview.2

Comparação por blocos, referências e renomeação C#, revisão de compilação com IA, cliente de depuração DAP, sala compartilhada, gravação MP4 e varredura de larguras.

## 0.4.0-preview.1

Nova versão de desenvolvimento.

## 0.3.4 — revisão completa

Revisão de ponta a ponta do código (Core, IA, designer, janela principal, painéis, editor, compilação/Git).
Principais correções:

### Dados e arquivos
- Arquivos abertos em UTF-16, UTF-32 ou ANSI (Windows-1252) eram lidos como UTF-8 e regravados corrompidos: agora a
  codificação é detectada e mantida ao salvar (com fallback seguro pra UTF-8 com BOM se o texto não couber em ANSI).
- **Arquivo › Sair** fechava sem perguntar se queria salvar; o fechamento da janela agora passa sempre pelo mesmo fluxo.
- "Salvar como" por cima de um arquivo já aberto em outra aba é recusado (antes as duas abas gravavam uma sobre a outra).
- Compilar não roda mais com arquivos não salvos quando a gravação falha.
- Configurações, chaves de API (DPAPI) e memória do assistente gravam de forma atômica; arquivo corrompido não apaga os outros dados.
- Inserir trechos com `x:`/`d:` em documentos sem esses prefixos gerava XML inválido; Agrupar/Desagrupar dentro de
  `<Button.Content>` podia apagar o conteúdo.

### Cultura pt-BR
- Números digitados com vírgula (`12,5`) viravam `Width="12,5"` no XAML; agora o XAML sempre recebe ponto.
- Testes rodam em pt-BR.

### Designer
- Redimensionar/cancelar deixava tamanhos que não estavam no XAML; clicar numa alça fixava Width/Height.
- Storyboards `Forever` continuavam rodando em previews descartados; selecionar reiniciava a animação.
- Multitoque/caneta quebravam arrastes; erros de carregamento apontavam o elemento errado.
- "Visualização da transição" (painel Estados) agora anima as VisualTransitions.

### Editor (Monaco/WebView2)
- Se o Monaco ou o WebView2 falham, o editor simples assume com os documentos abertos (antes ficava "Carregando…").
- Queda do processo do navegador é recuperada; colar pelo menu de contexto funciona.
- Atalhos dentro do editor iguais aos da janela; AltGr (ABNT2) não dispara mais atalhos.

### Assistente de IA
- Provedores alinhados às APIs atuais (OpenAI `max_completion_tokens`, Anthropic `text_delta`, Gemini bloqueios/erros).
- Tempo limite conta inatividade, não a resposta inteira; erros no meio do stream aparecem.
- Extração de XAML com blocos de C#, `xmlns:local` e conversão de controles do WPF corrigidas.

### Interface
- Lista de Erros: filtro "Solução Inteira / Documentos Abertos / Documento Atual" funciona; erros do compilador de XAML aparecem.
- Pesquisa (Ctrl+Q) e Ativos: clicar num resultado agora executa/abre.
- Gerenciador de Soluções: observador de arquivos na thread certa, seleção preservada ao recarregar, liberado ao fechar.
- Git: nomes com acentos e renomeações (`git status -z`).
- Botão Parar aparece durante a compilação; "Redefinir layout" volta a proporção Design/XAML.
