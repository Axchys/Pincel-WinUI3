window.PINCEL_COURSES = [
 {
  "id": "start",
  "title": [
   "Primeiros passos",
   "Getting started"
  ],
  "description": [
   "Prepare o ambiente e crie sua primeira tela.",
   "Set up your environment and create your first screen."
  ],
  "lessons": [
   {
    "id": "install",
    "title": [
     "Instalar e abrir o Pincel",
     "Install and launch Pincel"
    ],
    "goal": [
     "Escolha a arquitetura correta e confirme que o aplicativo abre.",
     "Choose the correct architecture and verify that the app launches."
    ],
    "steps": [
     [
      "Baixe a versão 0.6.1 na página Releases do GitHub. Escolha x64 para Intel/AMD ou ARM64 para Snapdragon.",
      "Download version 0.6.1 from GitHub Releases. Choose x64 for Intel/AMD or ARM64 for Snapdragon."
     ],
     [
      "Execute o instalador oficial. Se houver aviso de assinatura, confira a origem do arquivo; se faltar Visual C++ Runtime, instale a versão oficial correspondente.",
      "Run the official installer. If an unsigned-app warning appears, verify its source; if the Visual C++ runtime is missing, install the matching official version."
     ],
     [
      "Abra o Pincel. Para compilar projetos, tenha o SDK .NET 10 e Visual Studio 2026 com a carga de trabalho WinUI.",
      "Launch Pincel. To build projects, install the .NET 10 SDK and Visual Studio 2026 with the WinUI workload."
     ],
     [
      "Se a abertura falhar, teste Pincel.exe --safe. Se funcionar, anote a falha e consulte Arquivo › Relatórios de falha.",
      "If startup fails, try Pincel.exe --safe. If it works, note the issue and check Arquivo › Relatórios de falha."
     ]
    ]
   },
   {
    "id": "first-project",
    "title": [
     "Criar meu primeiro aplicativo",
     "Create my first app"
    ],
    "goal": [
     "Gere um projeto WinUI 3 com uma janela inicial.",
     "Generate a WinUI 3 project with an initial window."
    ],
    "steps": [
     [
      "Abra Arquivo › Novo › Projeto WinUI 3….",
      "Open Arquivo › Novo › Projeto WinUI 3…."
     ],
     [
      "Digite um nome como MeuAplicativo e selecione uma pasta de destino vazia ou apropriada.",
      "Enter a name such as MeuAplicativo and select an empty or appropriate destination folder."
     ],
     [
      "Selecione Janela em branco; o outro modelo gera um cadastro local. Clique Criar e abrir.",
      "Select Janela em branco; the other template generates a local registration app. Click Criar e abrir."
     ],
     [
      "Confirme que MainWindow.xaml foi aberto e que o projeto aparece no Gerenciador de Soluções.",
      "Confirm that MainWindow.xaml opened and the project appears in the solution explorer."
     ]
    ]
   },
   {
    "id": "open-project",
    "title": [
     "Abrir um projeto existente",
     "Open an existing project"
    ],
    "goal": [
     "Trabalhe em uma solução sem recomeçar do zero.",
     "Work on an existing solution without starting over."
    ],
    "steps": [
     [
      "Use Arquivo › Abrir › Projeto/Solução… (Ctrl+Shift+O) para abrir o projeto ou solução.",
      "Use Arquivo › Abrir › Projeto/Solução… (Ctrl+Shift+O) to open a project or solution."
     ],
     [
      "Expanda as pastas no Gerenciador de Soluções e abra uma página .xaml.",
      "Expand folders in the solution explorer and open a .xaml page."
     ],
     [
      "Para navegar em um conjunto de arquivos sem solução, use Abrir › Pasta…. Para um único arquivo, use Ctrl+O.",
      "To browse files without a solution, use Abrir › Pasta…. For one file, use Ctrl+O."
     ],
     [
      "Salve uma cópia ou use controle de versões antes de modificar um projeto real.",
      "Save a copy or use version control before changing a real project."
     ]
    ]
   },
   {
    "id": "workspace",
    "title": [
     "Conhecer a área de trabalho",
     "Get to know the workspace"
    ],
    "goal": [
     "Entenda os painéis e alterne entre designer e código.",
     "Understand the panels and switch between design and code."
    ],
    "steps": [
     [
      "Abra uma página XAML e identifique prancheta, Objetos, Propriedades, Ativos e Gerenciador de Soluções.",
      "Open a XAML page and identify the canvas, Objects, Properties, Assets and solution explorer."
     ],
     [
      "Em Exibir › Modo de Exibição, alterne entre Design, Dividir e XAML. Pressione F7 e Shift+F7 para experimentar os atalhos.",
      "In Exibir › Modo de Exibição, switch between Design, Dividir and XAML. Try F7 and Shift+F7."
     ],
     [
      "Arraste um painel para encaixá-lo em outra região ou abra os painéis individuais pelo menu Exibir.",
      "Drag a panel to dock it elsewhere or open individual panels via Exibir."
     ],
     [
      "Use Janela › Espaço de trabalho › Salvar disposição; teste Janela › Recuperar disposição dentro desse submenu.",
      "Use Janela › Espaço de trabalho › Salvar disposição; try Recuperar disposição in that submenu."
     ]
    ]
   }
  ]
 },
 {
  "id": "project",
  "title": [
   "Projetos e soluções",
   "Projects and solutions"
  ],
  "description": [
   "Organize páginas, arquivos, dependências e sessões.",
   "Organize pages, files, dependencies and sessions."
  ],
  "lessons": [
   {
    "id": "pages",
    "title": [
     "Adicionar página, janela e controles",
     "Add a page, window and controls"
    ],
    "goal": [
     "Organize a arquitetura visual do aplicativo.",
     "Organize your app's visual architecture."
    ],
    "steps": [
     [
      "Com a solução aberta, use Arquivo › Novo › Página (Page)… ou Ctrl+N.",
      "With the solution open, use Arquivo › Novo › Página (Page)… or Ctrl+N."
     ],
     [
      "Informe o nome e o local quando solicitados. Use Novo › Controle de Usuário para um controle reutilizável ou Novo › Janela para outra janela.",
      "Enter the name and location when prompted. Choose Novo › Controle de Usuário for a reusable control or Novo › Janela for another window."
     ],
     [
      "Abra o novo arquivo e confira se o namespace e a classe correspondem ao projeto.",
      "Open the new file and check that the namespace and class match the project."
     ],
     [
      "Use Ctrl+Shift+S para salvar tudo. Revise o Gerenciador de Soluções.",
      "Use Ctrl+Shift+S to save all. Review the solution explorer."
     ]
    ]
   },
   {
    "id": "dependencies",
    "title": [
     "Gerenciar solução e dependências",
     "Manage the solution and dependencies"
    ],
    "goal": [
     "Organize referências, projetos e projeto de inicialização.",
     "Manage references, projects and the startup project."
    ],
    "steps": [
     [
      "Acesse Projeto › Gerenciar solução e dependências….",
      "Open Projeto › Gerenciar solução e dependências…."
     ],
     [
      "Selecione o projeto que precisa de alteração e confira referências e propriedades; adicione ou remova somente o necessário.",
      "Select the project to change and inspect references and properties; add or remove only what's needed."
     ],
     [
      "Selecione um projeto executável e use Projeto › Definir como Projeto de Inicialização.",
      "Select an executable project and use Projeto › Definir como Projeto de Inicialização."
     ],
     [
      "Salve e use Compilar › Compilar Solução. Corrija dependências ausentes antes de seguir.",
      "Save and use Compilar › Compilar Solução. Fix missing dependencies before moving on."
     ]
    ]
   },
   {
    "id": "files",
    "title": [
     "Organizar arquivos e documentos",
     "Organize files and documents"
    ],
    "goal": [
     "Use pastas, itens existentes e grupos de documentos.",
     "Use folders, existing items and document groups."
    ],
    "steps": [
     [
      "Em Projeto, use Nova Pasta, Adicionar Novo Item ou Adicionar Item Existente conforme a necessidade.",
      "In Projeto, use Nova Pasta, Adicionar Novo Item or Adicionar Item Existente as needed."
     ],
     [
      "No explorador, organize os arquivos e confira as referências após mover ou renomear itens.",
      "Organize files in the explorer and check references after moves or renames."
     ],
     [
      "Em Janela › Grupos de documentos › Dividir lado a lado, compare duas páginas abertas.",
      "Under Janela › Grupos de documentos › Dividir lado a lado, compare two open pages."
     ],
     [
      "Use Ctrl+Tab e Ctrl+Shift+Tab para navegar. Ctrl+Shift+T reabre a última guia fechada.",
      "Use Ctrl+Tab and Ctrl+Shift+Tab to navigate. Ctrl+Shift+T restores the last closed tab."
     ]
    ]
   }
  ]
 },
 {
  "id": "designer",
  "title": [
   "Designer visual",
   "Visual designer"
  ],
  "description": [
   "Aprenda a criar, selecionar e posicionar elementos na prancheta.",
   "Learn to create, select and position elements on the canvas."
  ],
  "lessons": [
   {
    "id": "controls",
    "title": [
     "Inserir elementos nativos",
     "Insert native controls"
    ],
    "goal": [
     "Monte um pequeno formulário sem começar pelo código.",
     "Build a small form without starting with code."
    ],
    "steps": [
     [
      "Abra sua página e selecione Exibir › Ativos. Escolha o contêiner principal da página (Grid ou StackPanel).",
      "Open your page and select Exibir › Ativos. Select its main container (Grid or StackPanel)."
     ],
     [
      "Insira controles como TextBlock, TextBox e Button usando o painel Ativos.",
      "Insert controls such as TextBlock, TextBox and Button using the Assets panel."
     ],
     [
      "Selecione cada elemento na prancheta e ajuste Text, Header ou Content em Propriedades (F4).",
      "Select each element on the canvas and edit Text, Header or Content in Propriedades (F4)."
     ],
     [
      "Ative o modo Dividir e confira o XAML correspondente. Salve com Ctrl+S.",
      "Switch to Dividir and inspect the corresponding XAML. Save with Ctrl+S."
     ]
    ]
   },
   {
    "id": "selection",
    "title": [
     "Selecionar, mover e redimensionar",
     "Select, move and resize"
    ],
    "goal": [
     "Experimente as alças, seleção direta e hierarquia.",
     "Experiment with handles, direct selection and hierarchy."
    ],
    "steps": [
     [
      "Selecione um objeto na prancheta ou no painel Objetos e Linha do Tempo.",
      "Select an object on the canvas or in Objetos e Linha do Tempo."
     ],
     [
      "Arraste para mover; use as alças de seleção para redimensionar. Observe se Width e Height mudam quando aplicável.",
      "Drag to move; use selection handles to resize. Observe Width and Height changes when applicable."
     ],
     [
      "Use Esc para selecionar o elemento pai. Use Ctrl+D para duplicar e Ctrl+Z para desfazer.",
      "Use Esc to select the parent. Use Ctrl+D to duplicate and Ctrl+Z to undo."
     ],
     [
      "Aplique Editar › Transformação livre (Ctrl+T) para experimentar a transformação e Ctrl+R para repetir a transformação registrada.",
      "Apply Editar › Transformação livre (Ctrl+T) to experiment with transformation and Ctrl+R to repeat the recorded transform."
     ]
    ]
   },
   {
    "id": "layout",
    "title": [
     "Alinhar e distribuir",
     "Align and distribute"
    ],
    "goal": [
     "Crie uma composição consistente com vários elementos.",
     "Create a consistent composition with multiple elements."
    ],
    "steps": [
     [
      "Insira três objetos em um contêiner compatível e selecione-os em conjunto.",
      "Insert three objects into a compatible container and select them together."
     ],
     [
      "Use Design › Alinhar › Esquerda ou Centralizar. Observe a organização.",
      "Use Design › Alinhar › Esquerda or Centralizar. Observe the arrangement."
     ],
     [
      "Use Design › Distribuir › Espaços iguais na vertical ou horizontal; teste Tornar Mesmo › Largura.",
      "Use Design › Distribuir › Espaços iguais na vertical or horizontal; try Tornar Mesmo › Largura."
     ],
     [
      "Confira o resultado em XAML e na prévia; alguns painéis aplicam suas próprias regras de layout.",
      "Verify the result in XAML and preview; some panels enforce their own layout rules."
     ]
    ]
   },
   {
    "id": "spacing",
    "title": [
     "Margem, padding, cantos e guias",
     "Margins, padding, corners and guides"
    ],
    "goal": [
     "Ajuste distâncias de maneira visual e precisa.",
     "Adjust distances visually and precisely."
    ],
    "steps": [
     [
      "Abra Ferramentas › Design e prototipagem › Guias da prancheta… e configure as guias necessárias.",
      "Open Ferramentas › Design e prototipagem › Guias da prancheta… and configure the guides you need."
     ],
     [
      "Selecione um controle e acesse Exibir › Editar margens, preenchimento e cantos.",
      "Select a control and open Exibir › Editar margens, preenchimento e cantos."
     ],
     [
      "Edite os valores disponíveis usando as alças de medidas ou o painel Propriedades; experimente Margin, Padding e CornerRadius.",
      "Edit available values using metric handles or Properties; try Margin, Padding and CornerRadius."
     ],
     [
      "Mantenha espaçamentos coerentes. Pressione Alt para conferir distâncias durante a seleção.",
      "Keep spacing consistent. Use Alt to inspect distances during selection."
     ]
    ]
   },
   {
    "id": "layers",
    "title": [
     "Camadas, grupos e organização",
     "Layers, groups and organization"
    ],
    "goal": [
     "Controle a ordem e o que pode ser selecionado.",
     "Control ordering and what can be selected."
    ],
    "steps": [
     [
      "Selecione vários objetos e explore os comandos de agrupamento em Design. Escolha um painel adequado antes de agrupar.",
      "Select multiple objects and explore grouping under Design. Choose an appropriate panel before grouping."
     ],
     [
      "Altere a sobreposição em Design › Ordem › Trazer para a Frente ou Enviar para Trás.",
      "Change stacking under Design › Ordem › Trazer para a Frente or Enviar para Trás."
     ],
     [
      "Use Design › Travar/Destravar (Ctrl+Shift+L) ou Ocultar/Mostrar no Designer (Ctrl+Shift+H).",
      "Use Design › Travar/Destravar (Ctrl+Shift+L) or Ocultar/Mostrar no Designer (Ctrl+Shift+H)."
     ],
     [
      "Use Editar › Isolar seleção para se concentrar em um item e Sair do isolamento ao terminar.",
      "Use Editar › Isolar seleção to focus on an item and Sair do isolamento when done."
     ]
    ]
   },
   {
    "id": "vector",
    "title": [
     "Desenhar formas e importar SVG",
     "Draw shapes and import SVG"
    ],
    "goal": [
     "Use a caneta e recursos vetoriais para criar formas.",
     "Use the pen and vector tools to create shapes."
    ],
    "steps": [
     [
      "Na barra de ferramentas da prancheta, experimente Retângulo, Pincel ou Caneta em uma tela de teste.",
      "Try the Rectangle, Brush or Pen tool on a test canvas."
     ],
     [
      "Selecione a forma e acesse Ferramentas › Design e prototipagem › Editar pontos e combinar formas….",
      "Select the shape and open Ferramentas › Design e prototipagem › Editar pontos e combinar formas…."
     ],
     [
      "Importe um SVG pelo comando Importar arquivo SVG… do mesmo submenu e confira como foi convertido.",
      "Import an SVG via Importar arquivo SVG… in the same submenu and inspect the conversion."
     ],
     [
      "Selecione a forma desejada e use Exportar seleção em SVG…. Reveja a saída antes de utilizá-la.",
      "Select the desired shape and use Exportar seleção em SVG…. Review the output before using it."
     ]
    ]
   },
   {
    "id": "preview",
    "title": [
     "Navegar e explorar a prancheta",
     "Navigate and explore the canvas"
    ],
    "goal": [
     "Pratique zoom, minimapa e prévia sem adornos.",
     "Practice zoom, minimap and uncluttered preview."
    ],
    "steps": [
     [
      "Use Ctrl+0 para ajustar tudo, Ctrl+1 para tamanho real, Ctrl+= e Ctrl+- para zoom.",
      "Use Ctrl+0 to fit all, Ctrl+1 for actual size, and Ctrl+= / Ctrl+- to zoom."
     ],
     [
      "Em Exibir › Prancheta, alterne minimapa, zoom suave e área de trabalho expandida.",
      "Under Exibir › Prancheta, toggle the minimap, smooth zoom and expanded workspace."
     ],
     [
      "Escolha Prévia sem adornos ou Interagir com controles para verificar a interface.",
      "Choose Prévia sem adornos or Interagir com controles to inspect the interface."
     ],
     [
      "Retorne com Voltar à edição. Teste Tema do Preview (claro/escuro) em Exibir.",
      "Return with Voltar à edição. Test Tema do Preview (claro/escuro) under Exibir."
     ]
    ]
   }
  ]
 },
 {
  "id": "code",
  "title": [
   "Código e edição",
   "Code and editing"
  ],
  "description": [
   "Aprenda a usar o editor sem perder o vínculo com o designer.",
   "Learn the editor without losing the connection to the designer."
  ],
  "lessons": [
   {
    "id": "xaml",
    "title": [
     "Editar XAML e observar a sincronização",
     "Edit XAML and watch it sync"
    ],
    "goal": [
     "Aprenda a fazer uma mudança segura nas duas direções.",
     "Learn to make a safe change in both directions."
    ],
    "steps": [
     [
      "Abra uma página e escolha Exibir › Modo de Exibição › Dividir.",
      "Open a page and select Exibir › Modo de Exibição › Dividir."
     ],
     [
      "Localize um Button no editor. Altere seu Content ou Width, preservando aspas e estrutura XML.",
      "Locate a Button in the editor. Change Content or Width, preserving quotes and XML structure."
     ],
     [
      "Confira a mudança no designer. Em seguida, altere uma propriedade pelo painel Propriedades e confira o código.",
      "Check the result in the designer. Then edit a property in Properties and inspect the code."
     ],
     [
      "Se houver erro de sintaxe, consulte Exibir › Lista de Erros. Corrija e salve com Ctrl+S.",
      "If a syntax error occurs, check Exibir › Lista de Erros. Fix it and save with Ctrl+S."
     ]
    ]
   },
   {
    "id": "intellisense",
    "title": [
     "IntelliSense, correções e navegação",
     "IntelliSense, fixes and navigation"
    ],
    "goal": [
     "Use sugestões para reduzir digitação e localizar definições.",
     "Use suggestions to reduce typing and find definitions."
    ],
    "steps": [
     [
      "No editor XAML, comece a digitar o nome de um controle ou uma propriedade e explore as sugestões do IntelliSense.",
      "In the XAML editor, begin typing a control or property name and explore IntelliSense suggestions."
     ],
     [
      "Selecione uma sugestão compatível; use Ctrl+. para obter correções disponíveis.",
      "Choose a compatible suggestion; use Ctrl+. to see available fixes."
     ],
     [
      "Use F12 para ir à definição e Shift+F12 para referências quando o símbolo for reconhecido.",
      "Use F12 to go to definition and Shift+F12 for references when the symbol is recognized."
     ],
     [
      "Confira o resultado na lista de erros e no designer, especialmente em recursos e bindings.",
      "Check the result in the error list and designer, particularly resources and bindings."
     ]
    ]
   },
   {
    "id": "format",
    "title": [
     "Formatação, pesquisa e edição em lote",
     "Formatting, search and batch editing"
    ],
    "goal": [
     "Ganhe produtividade ao navegar e organizar arquivos.",
     "Work faster when browsing and organizing files."
    ],
    "steps": [
     [
      "Use Formatar › Formatar Documento (Shift+Alt+F) ou Formatar Seleção (Ctrl+K, Ctrl+F).",
      "Use Formatar › Formatar Documento (Shift+Alt+F) or Formatar Seleção (Ctrl+K, Ctrl+F)."
     ],
     [
      "Use Ctrl+F para localizar e Ctrl+H para substituição no documento. Ctrl+G leva a uma linha.",
      "Use Ctrl+F to find, Ctrl+H to replace within a document, and Ctrl+G to go to a line."
     ],
     [
      "Em Ferramentas › Pesquisar e substituir na solução… (Ctrl+Shift+F), examine os resultados antes de modificar vários arquivos.",
      "Under Ferramentas › Pesquisar e substituir na solução… (Ctrl+Shift+F), review results before changing multiple files."
     ],
     [
      "Use Editar › Desfazer alterações em lote… quando precisar revisar alterações agrupadas.",
      "Use Editar › Desfazer alterações em lote… to review grouped edits."
     ]
    ]
   },
   {
    "id": "events",
    "title": [
     "Eventos C#, renomeação e símbolos",
     "C# events, renaming and symbols"
    ],
    "goal": [
     "Vincule uma interação à lógica do projeto.",
     "Connect an interaction to project logic."
    ],
    "steps": [
     [
      "Abra uma página com code-behind e selecione um Button com seu código XAML no editor.",
      "Open a page with code-behind and select a Button's XAML in the editor."
     ],
     [
      "Use Editar › Gerar evento no código C# (Ctrl+Shift+U) quando houver um evento compatível.",
      "Use Editar › Gerar evento no código C# (Ctrl+Shift+U) when a supported event is available."
     ],
     [
      "Confira o método gerado no arquivo .xaml.cs. Use Editar › Referências e renomeação em C#… para navegar e revisar uma renomeação.",
      "Inspect the generated method in the .xaml.cs file. Use Editar › Referências e renomeação em C#… to navigate and review a rename."
     ],
     [
      "Para nomes no markup, use Editar › Renomear no XAML…. Compile e avalie todas as referências afetadas.",
      "For markup names use Editar › Renomear no XAML…. Build and inspect all affected references."
     ]
    ]
   }
  ]
 },
 {
  "id": "responsive",
  "title": [
   "Responsividade e acessibilidade",
   "Responsiveness and accessibility"
  ],
  "description": [
   "Teste a interface em diferentes tamanhos, estados e preferências.",
   "Test your UI at different sizes, states and preferences."
  ],
  "lessons": [
   {
    "id": "devices",
    "title": [
     "Simular dispositivos",
     "Simulate devices"
    ],
    "goal": [
     "Confira a interface em dimensões e escalas diferentes.",
     "Check your UI at different dimensions and scales."
    ],
    "steps": [
     [
      "Abra Ferramentas › Dispositivos e simulação….",
      "Open Ferramentas › Dispositivos e simulação…."
     ],
     [
      "Selecione ou informe largura, altura, escala e aumento de fonte. Use Girar para verificar a orientação.",
      "Select or enter width, height, scale and font enlargement. Use Girar to check orientation."
     ],
     [
      "Use Favoritar para salvar uma configuração útil. Aplique os valores e examine texto, controles e rolagem.",
      "Use Favoritar to save a useful setup. Apply the values and review text, controls and scrolling."
     ],
     [
      "Repita a simulação para telas pequenas e grandes. Use dados de amostra fictícios quando necessário.",
      "Repeat for small and large screens. Use fictional sample data when needed."
     ]
    ]
   },
   {
    "id": "breakpoints",
    "title": [
     "Criar estados adaptativos",
     "Create adaptive states"
    ],
    "goal": [
     "Adapte a página a diferentes larguras sem duplicá-la.",
     "Adapt a page to different widths without duplicating it."
    ],
    "steps": [
     [
      "Abra o painel Estados em Exibir. Em Design › Adicionar Grupo de Estados, crie o grupo necessário.",
      "Open Estados from Exibir. Under Design › Adicionar Grupo de Estados, create the required group."
     ],
     [
      "Acesse Ferramentas › Pontos de interrupção… e configure o AdaptiveTrigger do estado.",
      "Open Ferramentas › Pontos de interrupção… and configure the state's AdaptiveTrigger."
     ],
     [
      "Defina estados com larguras distintas e ajuste as propriedades de layout apropriadas.",
      "Define states for different widths and adjust the relevant layout properties."
     ],
     [
      "Use Exibir › Prancheta › Comparar tamanhos de tela para observar a alteração. Salve e teste.",
      "Use Exibir › Prancheta › Comparar tamanhos de tela to observe the change. Save and test."
     ]
    ]
   },
   {
    "id": "sweep",
    "title": [
     "Detectar cortes e sobreposições",
     "Detect clipping and overlaps"
    ],
    "goal": [
     "Faça uma revisão visual sistemática.",
     "Perform a systematic visual review."
    ],
    "steps": [
     [
      "Abra Ferramentas › Testar larguras e layout….",
      "Open Ferramentas › Testar larguras e layout…."
     ],
     [
      "Informe uma faixa de larguras ou use as opções disponíveis para incluir diferentes estados.",
      "Enter a width range or use available options to include different states."
     ],
     [
      "Execute a verificação e reveja os avisos de cortes e sobreposições. Abra a página no tamanho apontado.",
      "Run the check and review clipping and overlap warnings. Open the page at the reported size."
     ],
     [
      "Ajuste espaçamento, alinhamento ou estados e repita a verificação. Valide também no aplicativo compilado.",
      "Adjust spacing, alignment or states and repeat the check. Also validate in the compiled app."
     ]
    ]
   },
   {
    "id": "advisor",
    "title": [
     "Revisar qualidade e acessibilidade",
     "Review quality and accessibility"
    ],
    "goal": [
     "Entenda as notas do consultor de design.",
     "Understand design advisor scores."
    ],
    "steps": [
     [
      "Abra Design › Sugestões do Consultor. Selecione uma página ou elemento.",
      "Open Design › Sugestões do Consultor. Select a page or element."
     ],
     [
      "Observe sugestões de alinhamento, espaçamento, hierarquia e acessibilidade; investigue o contexto do problema.",
      "Review alignment, spacing, hierarchy and accessibility suggestions; investigate the context of each issue."
     ],
     [
      "Abra Ferramentas › Design e prototipagem › Pontuação e regras de design… para avaliar as regras e gerar relatório, quando disponível.",
      "Open Ferramentas › Design e prototipagem › Pontuação e regras de design… to inspect rules and generate a report when available."
     ],
     [
      "Aplique somente mudanças pertinentes, revise contraste e foco na aplicação compilada e repita a análise.",
      "Apply only relevant changes, review contrast and focus in the compiled app and rerun the analysis."
     ]
    ]
   }
  ]
 },
 {
  "id": "animation",
  "title": [
   "Animação e movimento",
   "Animation and motion"
  ],
  "description": [
   "Crie interações e transições com a linha do tempo.",
   "Create interactions and transitions with the timeline."
  ],
  "lessons": [
   {
    "id": "storyboard",
    "title": [
     "Criar um storyboard",
     "Create a storyboard"
    ],
    "goal": [
     "Dê o primeiro movimento a um objeto.",
     "Give an object its first motion."
    ],
    "steps": [
     [
      "Abra uma página e selecione o objeto que deseja animar.",
      "Open a page and select the object to animate."
     ],
     [
      "Use Design › Novo Storyboard… e informe o nome solicitado.",
      "Use Design › Novo Storyboard… and enter the requested name."
     ],
     [
      "Abra Objetos e Linha do Tempo. Selecione o storyboard e ative Design › Gravação da Linha do Tempo.",
      "Open Objetos e Linha do Tempo. Select the storyboard and enable Design › Gravação da Linha do Tempo."
     ],
     [
      "Posicione o cursor e altere uma transformação; crie outro quadro em um instante diferente. Desative a gravação e teste.",
      "Position the cursor and change a transform; create another keyframe at a different time. Disable recording and test."
     ]
    ]
   },
   {
    "id": "timeline",
    "title": [
     "Editar quadros-chave e curvas",
     "Edit keyframes and curves"
    ],
    "goal": [
     "Ajuste o tempo e a suavidade da entrada de um elemento.",
     "Refine the timing and smoothness of an element's entrance."
    ],
    "steps": [
     [
      "Abra um storyboard e use Ferramentas › Design e prototipagem › Linha do tempo e curvas….",
      "Open a storyboard and use Ferramentas › Design e prototipagem › Linha do tempo e curvas…."
     ],
     [
      "Clique no fundo da linha do tempo para posicionar o cursor. Ctrl+clique soma quadros à seleção.",
      "Click the timeline background to position the playhead. Ctrl+click adds keyframes to the selection."
     ],
     [
      "Arraste os quadros selecionados para ajustar o tempo. Use Copiar e Colar no cursor quando precisar repetir.",
      "Drag selected keyframes to change timing. Use Copiar and Colar no cursor to repeat when needed."
     ],
     [
      "Ajuste os controles da curva e clique Aplicar Bézier. Reproduza e compare o resultado.",
      "Adjust the curve controls and click Aplicar Bézier. Play and compare the result."
     ]
    ]
   },
   {
    "id": "transitions",
    "title": [
     "Criar transições e animações prontas",
     "Create transitions and animation presets"
    ],
    "goal": [
     "Explore o estúdio de movimento antes de editar detalhes.",
     "Explore the motion studio before editing details."
    ],
    "steps": [
     [
      "Selecione um objeto válido. Abra Ferramentas › Design e prototipagem › Animações e transições….",
      "Select a valid object. Open Ferramentas › Design e prototipagem › Animações e transições…."
     ],
     [
      "Escolha um tipo de animação ou transição e configure as opções fornecidas pelo diálogo.",
      "Choose an animation or transition type and configure the options in the dialog."
     ],
     [
      "Revise a descrição e clique Aplicar. Confira o XAML gerado e a linha do tempo.",
      "Review the description and click Aplicar. Inspect generated XAML and the timeline."
     ],
     [
      "Teste no designer e na aplicação compilada. Evite movimento excessivo e preserve legibilidade.",
      "Test in the designer and compiled app. Avoid excessive motion and preserve readability."
     ]
    ]
   }
  ]
 },
 {
  "id": "prototype",
  "title": [
   "Protótipos, fluxos e dados",
   "Prototypes, flows and data"
  ],
  "description": [
   "Explore cenários de navegação e previews antes da implementação final.",
   "Explore navigation scenarios and previews before final implementation."
  ],
  "lessons": [
   {
    "id": "navigation",
    "title": [
     "Conectar duas páginas",
     "Connect two pages"
    ],
    "goal": [
     "Simule navegação sem confundir protótipo com código de produção.",
     "Simulate navigation without confusing prototypes with production code."
    ],
    "steps": [
     [
      "Crie ou abra duas páginas XAML com um botão em uma delas.",
      "Create or open two XAML pages with a button on one."
     ],
     [
      "Abra Ferramentas › Design e prototipagem › Protótipo e navegação….",
      "Open Ferramentas › Design e prototipagem › Protótipo e navegação…."
     ],
     [
      "Selecione a origem e o destino, escolha o controle e clique Vincular. Ative Mapa para visualizar a rota.",
      "Select the source and target, choose the control and click Vincular. Enable Mapa to view the route."
     ],
     [
      "Interaja com a prévia, use Voltar e Início e ajuste vínculos. Implemente a navegação real no aplicativo quando necessário.",
      "Interact with the preview, use Voltar and Início, and adjust links. Implement actual navigation in the app when needed."
     ]
    ]
   },
   {
    "id": "preview-export",
    "title": [
     "Comparar e gravar prévias",
     "Compare and record previews"
    ],
    "goal": [
     "Documente o visual de uma tela ou protótipo.",
     "Document the appearance of a screen or prototype."
    ],
    "steps": [
     [
      "Abra Ferramentas › Design e prototipagem › Prévia isolada e comparação… ou Comparar telas e temas….",
      "Open Ferramentas › Design e prototipagem › Prévia isolada e comparação… or Comparar telas e temas…."
     ],
     [
      "Escolha as páginas ou temas disponíveis e confira diferenças de visual.",
      "Select available pages or themes and inspect visual differences."
     ],
     [
      "Use Exportar prévia em PNG… para salvar uma imagem. Para vídeo, abra Ferramentas › Gravar prévia… ou Gravar MP4 no estúdio de protótipo.",
      "Use Exportar prévia em PNG… to save an image. For video, use Ferramentas › Gravar prévia… or Gravar MP4 in the prototype studio."
     ],
     [
      "O MP4 depende do FFmpeg; configure-o se solicitado e revise o resultado antes de compartilhar.",
      "MP4 depends on FFmpeg; configure it if requested and review the result before sharing."
     ]
    ]
   },
   {
    "id": "flows",
    "title": [
     "Simular dados e fluxos REST",
     "Simulate data and REST flows"
    ],
    "goal": [
     "Monte uma sequência de ações usando dados fictícios.",
     "Build an action sequence using fictional data."
    ],
    "steps": [
     [
      "Acesse Ferramentas › Importação, componentes e dados › Fluxos e API REST….",
      "Open Ferramentas › Importação, componentes e dados › Fluxos e API REST…."
     ],
     [
      "Preencha uma amostra fictícia e use Adicionar ação para montar a sequência. Evite tokens ou dados sensíveis.",
      "Enter a fictional sample and use Adicionar ação to build a sequence. Avoid tokens or sensitive information."
     ],
     [
      "Clique Simular com amostra para avaliar a saída. Consultar GET por HTTPS é a opção que efetivamente acessa a rede.",
      "Click Simular com amostra to examine output. Consultar GET por HTTPS is the option that actually accesses the network."
     ],
     [
      "Use Gerar C# e revise o código, tratamento de erros e segurança antes de integrá-lo ao projeto.",
      "Use Gerar C# and review the code, error handling and security before integrating it."
     ]
    ]
   }
  ]
 },
 {
  "id": "system",
  "title": [
   "Design system e recursos",
   "Design systems and assets"
  ],
  "description": [
   "Crie componentes e reutilize elementos visuais.",
   "Create components and reuse visual elements."
  ],
  "lessons": [
   {
    "id": "resources",
    "title": [
     "Criar recursos e paletas",
     "Create resources and palettes"
    ],
    "goal": [
     "Centralize cores e estilos em recursos reutilizáveis.",
     "Centralize colors and styles in reusable resources."
    ],
    "steps": [
     [
      "Abra uma página ou dicionário de recursos. Acesse Ferramentas › Design e prototipagem › Recursos e paleta….",
      "Open a page or resource dictionary. Go to Ferramentas › Design e prototipagem › Recursos e paleta…."
     ],
     [
      "Escolha a categoria, nome do recurso e cor ou valor. Use a prévia para conferir.",
      "Choose a category, resource name and color or value. Use the preview to inspect it."
     ],
     [
      "Clique Adicionar recurso ou Copiar XAML conforme sua necessidade. Revise o local em que o recurso foi inserido.",
      "Click Adicionar recurso or Copiar XAML as appropriate. Review where the resource was inserted."
     ],
     [
      "Reutilize o recurso em outra parte do layout e teste os temas claro e escuro.",
      "Reuse the resource elsewhere in the layout and test light and dark themes."
     ]
    ]
   },
   {
    "id": "icons",
    "title": [
     "Usar ícones e biblioteca de layouts",
     "Use icons and the layout library"
    ],
    "goal": [
     "Acelere a criação sem desenhar tudo do zero.",
     "Speed up creation without drawing everything from scratch."
    ],
    "steps": [
     [
      "Acesse Ferramentas › Catálogo de ícones… e busque um símbolo apropriado.",
      "Open Ferramentas › Catálogo de ícones… and search for an appropriate symbol."
     ],
     [
      "Para ícones Fluent, selecione um elemento compatível e abra Ferramentas › Inserir ícone Fluent….",
      "For Fluent icons, select a compatible element and open Ferramentas › Inserir ícone Fluent…."
     ],
     [
      "Abra Ferramentas › Biblioteca de Layouts… e explore os modelos disponíveis.",
      "Open Ferramentas › Biblioteca de Layouts… and explore available templates."
     ],
     [
      "Use Arquivo › Novo › Página a partir de um Layout… para criar uma página; adapte-a ao seu projeto.",
      "Use Arquivo › Novo › Página a partir de um Layout… to create a page; adapt it to your project."
     ]
    ]
   },
   {
    "id": "components",
    "title": [
     "Salvar e vincular componentes",
     "Save and link components"
    ],
    "goal": [
     "Organize padrões reutilizáveis entre telas.",
     "Organize reusable patterns across screens."
    ],
    "steps": [
     [
      "Selecione o componente que deseja reaproveitar, como um cartão com título e botão.",
      "Select the component to reuse, such as a card with a title and button."
     ],
     [
      "Use Design › Salvar Seleção como Componente… e dê um nome identificável.",
      "Use Design › Salvar Seleção como Componente… and give it a recognizable name."
     ],
     [
      "Abra Ferramentas › Importação, componentes e dados › Componentes vinculados… e examine os componentes e as opções de vínculo.",
      "Open Ferramentas › Importação, componentes e dados › Componentes vinculados… and inspect components and linking options."
     ],
     [
      "Antes de publicar uma nova revisão, compare os arquivos afetados e valide cada tela que usa o componente.",
      "Before publishing a new revision, compare affected files and validate each screen using the component."
     ]
    ]
   },
   {
    "id": "import",
    "title": [
     "Importar interfaces e compartilhar catálogos",
     "Import interfaces and share catalogs"
    ],
    "goal": [
     "Traga material de outras ferramentas e organize a colaboração.",
     "Bring material from other tools and organize collaboration."
    ],
    "steps": [
     [
      "Abra Ferramentas › Importação, componentes e dados › Importar interface….",
      "Open Ferramentas › Importação, componentes e dados › Importar interface…."
     ],
     [
      "Selecione o formato disponibilizado pelo diálogo e importe uma amostra. Revise o XAML produzido e as limitações de conversão.",
      "Select a format supported by the dialog and import a sample. Review generated XAML and conversion limitations."
     ],
     [
      "Abra Catálogo compartilhado e comentários… no mesmo submenu, selecionando uma pasta de trabalho apropriada.",
      "Open Catálogo compartilhado e comentários… in the same submenu and select an appropriate working folder."
     ],
     [
      "Publique apenas elementos que podem ser compartilhados e examine comentários e revisões antes de atualizar componentes.",
      "Publish only elements allowed to be shared and review comments and revisions before updating components."
     ]
    ]
   }
  ]
 },
 {
  "id": "ai",
  "title": [
   "Inteligência artificial",
   "Artificial intelligence"
  ],
  "description": [
   "Configure modelos, revise sugestões e mantenha controle das mudanças.",
   "Configure models, review suggestions and stay in control."
  ],
  "lessons": [
   {
    "id": "ai-setup",
    "title": [
     "Configurar um provedor de IA",
     "Configure an AI provider"
    ],
    "goal": [
     "Use IA local ou por API de acordo com sua necessidade.",
     "Use local or API-based AI according to your needs."
    ],
    "steps": [
     [
      "Abra Ferramentas › Assistente de IA…. Escolha um provedor compatível (por exemplo, Ollama ou OpenRouter).",
      "Open Ferramentas › Assistente de IA…. Choose a compatible provider (for example, Ollama or OpenRouter)."
     ],
     [
      "Para modelos locais, prepare o serviço e modelo antes de conectar. Para uma API, informe endpoint, modelo e chave conforme o provedor.",
      "For local models, prepare the service and model before connecting. For APIs, enter the endpoint, model and key as required."
     ],
     [
      "Configure tokens, temperatura e tempo limite quando necessário. Não inclua chaves em código ou imagens.",
      "Configure tokens, temperature and timeout as needed. Do not include keys in code or screenshots."
     ],
     [
      "Abra Exibir › Assistente de IA (Ctrl+Alt+I), faça um teste simples e revise o contexto a ser enviado.",
      "Open Exibir › Assistente de IA (Ctrl+Alt+I), run a simple test and review the context to be sent."
     ]
    ]
   },
   {
    "id": "ai-design",
    "title": [
     "Gerar tela e melhorar seleção",
     "Generate a screen and improve a selection"
    ],
    "goal": [
     "Use o assistente com revisão humana.",
     "Use the assistant with human review."
    ],
    "steps": [
     [
      "Abra uma página de teste. Em Design › Assistente de IA, escolha Gerar Tela… ou Melhorar a Seleção.",
      "Open a test page. Under Design › Assistente de IA, choose Gerar Tela… or Melhorar a Seleção."
     ],
     [
      "Descreva a estrutura, os controles nativos e as regras de espaçamento, evitando pedidos vagos.",
      "Describe the structure, native controls and spacing rules, avoiding vague requests."
     ],
     [
      "Examine a proposta de XAML e as alterações. Não aplique se ela modificar áreas fora do objetivo.",
      "Inspect the proposed XAML and changes. Do not apply if it modifies areas outside your goal."
     ],
     [
      "Aplique somente após revisão. Verifique o designer, compile e use Desfazer se necessário.",
      "Apply only after review. Check the designer, build and use Undo if necessary."
     ]
    ]
   },
   {
    "id": "ai-tools",
    "title": [
     "Gerar estilos, animações e revisar UX",
     "Generate styles, animations and review UX"
    ],
    "goal": [
     "Explore as tarefas especializadas do assistente.",
     "Explore the assistant's specialized tasks."
    ],
    "steps": [
     [
      "Selecione um controle ou grupo de objetos antes de abrir Design › Assistente de IA.",
      "Select a control or group of objects before opening Design › Assistente de IA."
     ],
     [
      "Use Gerar Estilo… ou Gerar Animação… para solicitar uma mudança específica.",
      "Use Gerar Estilo… or Gerar Animação… to request a specific change."
     ],
     [
      "Experimente Revisar UX e Acessibilidade, Documentar a Tela ou Arquitetura MVVM da Tela para obter orientação.",
      "Try Revisar UX e Acessibilidade, Documentar a Tela or Arquitetura MVVM da Tela for guidance."
     ],
     [
      "Revise os recursos, bindings e mudanças propostas. Teste o resultado com a aplicação real.",
      "Review resources, bindings and proposed changes. Test results in the real app."
     ]
    ]
   },
   {
    "id": "ai-project",
    "title": [
     "Índice local, agente e orçamento",
     "Local index, agent and budget"
    ],
    "goal": [
     "Limite o contexto e o custo de solicitações de projeto.",
     "Limit context and the cost of project requests."
    ],
    "steps": [
     [
      "Abra Ferramentas › IA do projeto e orçamento…. Escolha se provedores externos serão permitidos e defina o teto de custo.",
      "Open Ferramentas › IA do projeto e orçamento…. Choose whether external providers are allowed and set the cost ceiling."
     ],
     [
      "Crie ou ajuste .pincelignore para excluir arquivos sensíveis do índice. Use Pesquisar índice local… para conferir os resultados.",
      "Create or update .pincelignore to exclude sensitive files. Use Pesquisar índice local… to check results."
     ],
     [
      "Use Gerar ou refatorar aplicativo… para revisar um plano de mudanças em uma cópia de teste.",
      "Use Gerar ou refatorar aplicativo… to review a change plan in a test copy."
     ],
     [
      "Revise arquivos e diffs antes da aplicação. Não confie em previsão de cobrança como valor final.",
      "Review files and diffs before applying. Do not treat cost estimates as final charges."
     ]
    ]
   },
   {
    "id": "ai-inline",
    "title": [
     "Sugestões no editor e revisão de compilação",
     "Inline suggestions and build review"
    ],
    "goal": [
     "Use IA somente como assistência ao desenvolvimento.",
     "Use AI only as development assistance."
    ],
    "steps": [
     [
      "Com provedor configurado, selecione o trecho que deseja trabalhar e use Editar › Sugerir trecho com IA (Ctrl+Shift+J).",
      "With a provider configured, select the relevant code and use Editar › Sugerir trecho com IA (Ctrl+Shift+J)."
     ],
     [
      "Revise a sugestão antes de aceitar. Ctrl+Shift+Y desativa IA em linha.",
      "Review the suggestion before accepting. Ctrl+Shift+Y turns off inline AI."
     ],
     [
      "Após uma falha de compilação, use Compilar › Revisar compilação com IA… para examinar mensagens e possíveis correções.",
      "After a build failure, use Compilar › Revisar compilação com IA… to inspect messages and potential fixes."
     ],
     [
      "Confirme as causas na saída do compilador, faça mudanças incrementais e recompile.",
      "Confirm causes in compiler output, make incremental changes and rebuild."
     ]
    ]
   }
  ]
 },
 {
  "id": "versions",
  "title": [
   "Versões, colaboração e recuperação",
   "Versioning, collaboration and recovery"
  ],
  "description": [
   "Proteja seu trabalho durante o desenvolvimento.",
   "Protect your work during development."
  ],
  "lessons": [
   {
    "id": "git",
    "title": [
     "Clonar e revisar alterações Git",
     "Clone and review Git changes"
    ],
    "goal": [
     "Abra um repositório e inspecione diferenças.",
     "Open a repository and inspect changes."
    ],
    "steps": [
     [
      "Use Arquivo › Clonar repositório… e informe uma URL autorizada e uma pasta de destino apropriada.",
      "Use Arquivo › Clonar repositório… and enter an authorized URL and suitable destination folder."
     ],
     [
      "Abra o projeto clonado e acesse Exibir › Alterações do Git.",
      "Open the cloned project and go to Exibir › Alterações do Git."
     ],
     [
      "Faça uma pequena alteração em uma página e revise os arquivos modificados e diferenças.",
      "Make a small edit to a page and review changed files and differences."
     ],
     [
      "Antes de gravar ou sincronizar mudanças, confirme a branch, arquivos incluídos e permissões do repositório.",
      "Before committing or syncing changes, confirm the branch, included files and repository permissions."
     ]
    ]
   },
   {
    "id": "history",
    "title": [
     "Comparar histórico e alterações externas",
     "Compare history and external changes"
    ],
    "goal": [
     "Compare versões sem sobrescrever mudanças inadvertidamente.",
     "Compare versions without accidentally overwriting changes."
    ],
    "steps": [
     [
      "Abra uma página e salve uma alteração. Use Design › Histórico Visual (Comparar Versões)… (Ctrl+Alt+H).",
      "Open a page and save an edit. Use Design › Histórico Visual (Comparar Versões)… (Ctrl+Alt+H)."
     ],
     [
      "Compare versões disponíveis e identifique as diferenças visuais.",
      "Compare available versions and identify visual differences."
     ],
     [
      "Use Arquivo › Versões e alterações externas… para investigar uma mudança feita em outro editor.",
      "Use Arquivo › Versões e alterações externas… to investigate changes made in another editor."
     ],
     [
      "Resolva divergências conscientemente; preserve uma cópia antes de restaurar uma versão anterior.",
      "Resolve conflicts deliberately; preserve a copy before restoring an older version."
     ]
    ]
   },
   {
    "id": "live",
    "title": [
     "Coedição por pasta",
     "Folder-based co-editing"
    ],
    "goal": [
     "Colabore em uma sala usando uma pasta compartilhada de confiança.",
     "Collaborate in a room using a trusted shared folder."
    ],
    "steps": [
     [
      "Abra uma página de teste e acesse Ferramentas › Coedição por pasta….",
      "Open a test page and go to Ferramentas › Coedição por pasta…."
     ],
     [
      "Configure a pasta e o nome da sala. Leia o aviso de compartilhamento antes de aceitar; escolha Criar com a aba atual se apropriado.",
      "Configure the folder and room name. Read the sharing notice before accepting; choose Criar com a aba atual if appropriate."
     ],
     [
      "Compartilhe somente com participantes autorizados. Observe mudanças recebidas e use Pausar envio e recebimento para interromper temporariamente.",
      "Share only with authorized participants. Observe incoming changes and use Pausar envio e recebimento to pause."
     ],
     [
      "Se houver conflito, compare o texto e use Usar texto da sala ou Publicar minha resolução conscientemente.",
      "If a conflict arises, compare text and deliberately choose Usar texto da sala or Publicar minha resolução."
     ]
    ]
   },
   {
    "id": "recovery",
    "title": [
     "Sessões, backups e diagnóstico",
     "Sessions, backups and diagnostics"
    ],
    "goal": [
     "Recupere o ambiente sem perder alterações importantes.",
     "Recover the environment without losing important changes."
    ],
    "steps": [
     [
      "Use Ctrl+Shift+S regularmente. Para reabrir uma guia, use Ctrl+Shift+T.",
      "Use Ctrl+Shift+S regularly. To reopen a tab, use Ctrl+Shift+T."
     ],
     [
      "Após uma interrupção, confira Arquivo › Restaurar sessão e Arquivo › Backups e recuperação.",
      "After an interruption, check Arquivo › Restaurar sessão and Arquivo › Backups e recuperação."
     ],
     [
      "Antes de aplicar um backup, compare o arquivo atual e preserve uma cópia do conteúdo existente.",
      "Before applying a backup, compare the current file and preserve a copy of existing content."
     ],
     [
      "Para diagnóstico, use Ferramentas › Notificações e diagnóstico… e Abrir o Log do Pincel. Remova dados sensíveis antes de reportar.",
      "For diagnostics, use Ferramentas › Notificações e diagnóstico… and Abrir o Log do Pincel. Remove sensitive information before reporting."
     ]
    ]
   }
  ]
 },
 {
  "id": "build",
  "title": [
   "Compilação, depuração e entrega",
   "Build, debugging and delivery"
  ],
  "description": [
   "Do designer ao aplicativo executável.",
   "From the designer to an executable application."
  ],
  "lessons": [
   {
    "id": "build-app",
    "title": [
     "Compilar a solução",
     "Build the solution"
    ],
    "goal": [
     "Detecte falhas e confirme que o projeto está apto para execução.",
     "Detect failures and confirm that the project can run."
    ],
    "steps": [
     [
      "Confirme que o SDK .NET 10 e as ferramentas WinUI estão instalados e selecione o projeto de inicialização.",
      "Confirm the .NET 10 SDK and WinUI tooling are installed and select the startup project."
     ],
     [
      "Use Compilar › Compilar Solução (Ctrl+Shift+B), ou Ctrl+B para compilar apenas o projeto de inicialização.",
      "Use Compilar › Compilar Solução (Ctrl+Shift+B), or Ctrl+B to build only the startup project."
     ],
     [
      "Acompanhe Exibir › Saída e Lista de Erros. Corrija o primeiro erro relevante antes de repetir.",
      "Monitor Exibir › Saída and Lista de Erros. Fix the first relevant error before repeating."
     ],
     [
      "Se necessário, use Limpar Solução e Recompilar Solução. Confirme a compilação sem erros.",
      "If needed use Limpar Solução and Recompilar Solução. Confirm a successful build."
     ]
    ]
   },
   {
    "id": "debug",
    "title": [
     "Executar e depurar",
     "Run and debug"
    ],
    "goal": [
     "Verifique o comportamento real da interface.",
     "Check the actual interface behavior."
    ],
    "steps": [
     [
      "Use Depurar › Iniciar (sem depurador) ou F5 para executar o projeto de inicialização.",
      "Use Depurar › Iniciar (sem depurador) or F5 to run the startup project."
     ],
     [
      "Teste botões, navegação, tamanhos de janela, tema e foco na aplicação real.",
      "Test buttons, navigation, window sizes, theme and focus in the actual app."
     ],
     [
      "Abra Depurar › Depurador .NET… quando precisar de uma sessão de depuração compatível. Observe as opções e os estados disponíveis.",
      "Open Depurar › Depurador .NET… when you need a supported debugging session. Review available options and states."
     ],
     [
      "Use Shift+F5 para interromper a execução quando disponível; corrija problemas e teste novamente.",
      "Use Shift+F5 to stop execution when available; fix issues and test again."
     ]
    ]
   },
   {
    "id": "msix",
    "title": [
     "Empacotar um aplicativo MSIX",
     "Package an MSIX app"
    ],
    "goal": [
     "Prepare uma distribuição sem expor certificados ou arquivos privados.",
     "Prepare distribution without exposing certificates or private files."
    ],
    "steps": [
     [
      "Publique sua aplicação em uma pasta dedicada e verifique que os executáveis necessários estão presentes.",
      "Publish your app to a dedicated folder and verify required executables are present."
     ],
     [
      "Instale MakeAppx e SignTool pelo Windows SDK. Tenha um certificado confiável nas máquinas de destino.",
      "Install MakeAppx and SignTool via Windows SDK. Have a certificate trusted on target machines."
     ],
     [
      "Abra Compilar › Empacotar aplicativo MSIX… e preencha identidade, arquitetura, pasta de saída e certificado conforme o diálogo.",
      "Open Compilar › Empacotar aplicativo MSIX… and fill in identity, architecture, output folder and certificate as requested."
     ],
     [
      "Verifique o pacote, assinatura e instalação em ambiente de teste. Não compartilhe chaves privadas.",
      "Verify the package, signature and installation in a test environment. Do not share private keys."
     ]
    ]
   },
   {
    "id": "tools",
    "title": [
     "Ferramentas .NET, terminal e inspeção",
     ".NET tools, terminal and inspection"
    ],
    "goal": [
     "Investigue problemas de configuração e desempenho.",
     "Investigate configuration and performance issues."
    ],
    "steps": [
     [
      "Abra Compilar › Ferramentas .NET e terminal… para verificar a disponibilidade das ferramentas.",
      "Open Compilar › Ferramentas .NET e terminal… to verify tool availability."
     ],
     [
      "Abra Ferramentas › Linha de Comando › PowerShell ou Prompt de Comando quando precisar executar um comando próprio.",
      "Open Ferramentas › Linha de Comando › PowerShell or Prompt de Comando when you need to run your own command."
     ],
     [
      "Use Ferramentas › Design e prototipagem › Inspeção e desempenho… para analisar a página ativa.",
      "Use Ferramentas › Design e prototipagem › Inspeção e desempenho… to analyze the active page."
     ],
     [
      "Compare os resultados após mudanças e valide desempenho no aplicativo final, não apenas na prévia.",
      "Compare results after changes and validate performance in the final app, not only preview."
     ]
    ]
   }
  ]
 },
 {
  "id": "setup",
  "title": [
   "Personalização e extensões",
   "Customization and extensions"
  ],
  "description": [
   "Adapte o ambiente ao seu fluxo de trabalho.",
   "Adapt the environment to your workflow."
  ],
  "lessons": [
   {
    "id": "preferences",
    "title": [
     "Ajustar tema, layout e preferências",
     "Adjust theme, layout and preferences"
    ],
    "goal": [
     "Crie um ambiente confortável para sessões longas.",
     "Create a comfortable workspace for long sessions."
    ],
    "steps": [
     [
      "Abra Ferramentas › Central de configurações… e revise as opções do editor, designer e projeto.",
      "Open Ferramentas › Central de configurações… and review editor, designer and project options."
     ],
     [
      "Use o menu Exibir para experimentar temas e Modo sem Distrações. Janela › Espaço de trabalho alterna perfis Design, Código, Animação e Foco.",
      "Use Exibir to try themes and Modo sem Distrações. Janela › Espaço de trabalho switches Design, Código, Animação and Foco profiles."
     ],
     [
      "Abra Janela › Perfis de layout… para configurar perfis de monitor e escala quando disponíveis.",
      "Open Janela › Perfis de layout… to configure monitor and scale profiles when available."
     ],
     [
      "Salve a disposição e teste Redefinir Layout da Janela se precisar restaurar a configuração padrão.",
      "Save the arrangement and try Redefinir Layout da Janela if you need to restore defaults."
     ]
    ]
   },
   {
    "id": "shortcuts",
    "title": [
     "Personalizar atalhos e perfis",
     "Customize shortcuts and profiles"
    ],
    "goal": [
     "Acelere as ações que usa todos os dias.",
     "Speed up actions you use every day."
    ],
    "steps": [
     [
      "Pressione F1 ou abra Ajuda › Atalhos do Teclado para conferir a lista disponível.",
      "Press F1 or open Ajuda › Atalhos do Teclado to inspect the available list."
     ],
     [
      "Use Ctrl+Q para pesquisar comandos pelo nome. Experimente buscar um comando em vez de navegar pelos menus.",
      "Use Ctrl+Q to search for commands by name. Try finding a command rather than navigating menus."
     ],
     [
      "Em Ferramentas › Personalizar atalhos…, selecione um comando e configure o atalho, evitando conflitos.",
      "Under Ferramentas › Personalizar atalhos…, select a command and configure a shortcut, avoiding conflicts."
     ],
     [
      "Use Ferramentas › Perfil de preferências › Exportar perfil… e Importar perfil… para guardar ou transferir suas opções.",
      "Use Ferramentas › Perfil de preferências › Exportar perfil… and Importar perfil… to save or transfer settings."
     ]
    ]
   },
   {
    "id": "extensions",
    "title": [
     "Gerenciar extensões com segurança",
     "Manage extensions safely"
    ],
    "goal": [
     "Entenda como ativar extensões confiáveis.",
     "Understand how to enable trusted extensions."
    ],
    "steps": [
     [
      "Abra Ferramentas › Extensões…. Observe que o carregamento vem desabilitado por padrão.",
      "Open Ferramentas › Extensões…. Note that loading is disabled by default."
     ],
     [
      "Revise a procedência da extensão e suas dependências. Ela executa com as mesmas permissões do Pincel.",
      "Review the extension's source and dependencies. It runs with the same permissions as Pincel."
     ],
     [
      "Instale somente extensões autorizadas na pasta Extensoes em %LOCALAPPDATA%\\Pincel, com manifesto e DLL correspondentes.",
      "Install only authorized extensions in the Extensoes folder under %LOCALAPPDATA%\\Pincel, with the matching manifest and DLL."
     ],
     [
      "Ative Carregar extensões da pasta Extensoes, reinicie e confira se os comandos aparecem no Ctrl+Q. Desative se houver problema.",
      "Enable Carregar extensões da pasta Extensoes, restart and check whether commands appear via Ctrl+Q. Disable if issues occur."
     ]
    ]
   }
  ]
 }
];
