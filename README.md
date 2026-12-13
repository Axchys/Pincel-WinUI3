<div align="center">

# 🖌️ Pincel

### O designer visual de XAML que o WinUI 3 nunca teve.

Arraste, alinhe, anime e gere telas com IA — direto nos `.xaml` do seu projeto, com o código e o design sempre sincronizados.

<br>

![Versão](https://img.shields.io/badge/vers%C3%A3o-0.3.4-6E56CF?style=for-the-badge)
![.NET](https://img.shields.io/badge/.NET-10_LTS-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)
![WinUI](https://img.shields.io/badge/WinUI-3-0078D4?style=for-the-badge&logo=windows11&logoColor=white)
![Windows App SDK](https://img.shields.io/badge/Windows_App_SDK-2.7.2-0F6CBD?style=for-the-badge)
![Licença](https://img.shields.io/badge/licen%C3%A7a-uso_pessoal_%C2%B7_n%C3%A3o_comercial-B42318?style=for-the-badge)

<br>

[**Recursos**](#-recursos) · [**Começar**](#-começar-em-3-passos) · [**Assistente de IA**](#-assistente-de-ia) · [**Arquitetura**](#-arquitetura) · [**Licença**](#-licença) · [**Autor**](#-autor)

</div>

---

## ✨ Por que o Pincel existe

Quem desenvolve para **WinUI 3** escreve XAML às cegas: o Visual Studio não oferece um designer visual de arrastar e soltar para projetos WinUI 3 — só ferramentas que funcionam com o app já rodando.

O **Pincel** preenche essa lacuna. É um designer completo, feito em **C# com WinUI 3**, que abre a sua solução, renderiza as telas de verdade e deixa você editar no **artboard** ou no **código** — os dois lados sempre em sincronia. Por cima disso, traz um **consultor de design em tempo real**, uma **biblioteca de layouts prontos** e um **assistente de IA** que roda com modelos locais ou na nuvem.

> O visual do Pincel é **inspirado** nas ferramentas clássicas de design de XAML para Windows — painéis encaixados, artboard central, tema escuro —, para que quem já trabalhou com elas se sinta em casa desde o primeiro minuto. Toda a interface, os ícones e o código do Pincel foram desenvolvidos de forma independente.

<br>

## 🚀 Recursos

<table>
<tr>
<td width="50%" valign="top">

### 🎨 Designer visual
Artboard com o XAML renderizado de verdade: mover, redimensionar, desenhar controles, **seleção múltipla**, alinhar e igualar tamanhos, **trilhos do Grid** com proporções em estrela, **recursos do `App.xaml`** aplicados no preview e **`AdaptiveTrigger`** reagindo ao tamanho do artboard.

</td>
<td width="50%" valign="top">

### ⌨️ Editor de código de verdade
**Monaco** (o motor do VS Code), rodando 100% local. **IntelliSense de XAML** gerado a partir dos tipos reais do WinUI, erros sublinhados na hora, formatação, dobras e navegação em arquivos C#. Seleção sincronizada nos dois sentidos com o designer.

</td>
</tr>
<tr>
<td valign="top">

### 🧭 Consultor de design em tempo real
Analisa a tela a cada mudança — **alinhamento, espaçamento na grade de 4 px, hierarquia, contraste WCAG, acessibilidade e responsividade** — e marca os pontos com indicadores coloridos. Nunca altera nada sozinho: quando há correção pronta, é um clique (com Ctrl+Z).

</td>
<td valign="top">

### 🎯 Sugestão de posição ao vivo
Enquanto você arrasta ou desenha um elemento, uma sombra mostra **o melhor lugar para ele** e o porquê: campo embaixo de campo, ação principal no fim do formulário, título no topo, pesquisa no cabeçalho.

</td>
</tr>
<tr>
<td valign="top">

### 📚 Biblioteca de layouts
**16 telas prontas em 8 categorias** — dashboards, login, CRM, planos SaaS, onboarding, administração, kanban, agenda, landing pages — com prévia ao vivo e **componentes próprios** salvos da seleção. Tudo com controles nativos: funciona no claro, escuro e alto contraste.

</td>
<td valign="top">

### 🎬 Estados e animação
**Gravação de estado** (mexeu na propriedade, virou `Setter` no `VisualState`), **linha do tempo** com quadros-chave arrastáveis, Storyboards tocando no artboard e prévia das `VisualTransitions`.

</td>
</tr>
<tr>
<td valign="top">

### 🕘 Histórico visual
Toda mudança grande gera uma versão. Compare a versão escolhida com a atual **lado a lado** e restaure com um clique.

</td>
<td valign="top">

### 🛠️ Ambiente completo
Gerenciador de Soluções, **compilar e rodar** (`dotnet build`), Lista de Erros com erros do compilador de XAML, janela Saída, **alterações do Git** e pesquisa global de comandos e arquivos (**Ctrl+Q**).

</td>
</tr>
</table>

<br>

## ⚡ Começar em 3 passos

> **Requisitos:** Windows 10 1809+ (recomendado Windows 11) · Visual Studio 2026 com a carga de trabalho **Desenvolvimento de aplicativos WinUI** · SDK do **.NET 10** · Microsoft Edge **WebView2 Runtime** (já vem no Windows 11).

```text
1. Abra  Pincel.sln  no Visual Studio 2026
2. Selecione  Debug · x64  e o projeto de inicialização  Pincel
3. Pressione  F5
```

Na primeira execução o NuGet baixa o Windows App SDK. O app roda "solto", sem MSIX.

Também dá para abrir direto pela linha de comando:

```powershell
Pincel.exe MeuApp.sln
Pincel.exe Tela.xaml
Pincel.exe C:\pasta\do\projeto
```

> 💡 Se o WebView2 não estiver disponível, o Pincel troca automaticamente para um editor de texto simples e avisa — nada de tela travada em "Carregando…".

<br>

## 🤖 Assistente de IA

Painel **Assistente** (`Ctrl+Alt+I`): **gerar tela por descrição**, melhorar a seleção, gerar estilos e animações, revisar UX e acessibilidade, documentar a tela e propor a arquitetura **MVVM**. O resultado aparece com prévia e pode ser aberto como página nova, substituir a tela, entrar na seleção ou ir para os recursos.

| Tipo | Provedores | Privacidade |
|---|---|---|
| **Local** | Ollama · LM Studio · Foundry Local · qualquer servidor compatível com a API da OpenAI | Nada sai do computador |
| **Nuvem** | OpenAI · Azure OpenAI · Anthropic · Google Gemini · DeepSeek · OpenRouter · APIs compatíveis | Chave cifrada pelo Windows (DPAPI) |

<details>
<summary><b>Modelos locais sugeridos (1B a 14B)</b></summary>

<br>

| Porte | Modelos |
|---|---|
| **1B** | `qwen2.5-coder:1.5b` · `llama3.2:1b` · `gemma3:1b` |
| **3B** | `qwen2.5-coder:3b` · `phi4-mini` |
| **7B** | `qwen2.5-coder:7b` |
| **14B** | `qwen2.5-coder:14b` · `phi4` |

</details>

<details>
<summary><b>Como a IA sabe o que fazer — base de conhecimento e memória</b></summary>

<br>

**Base de conhecimento embutida.** Regras de XAML válido no WinUI 3, grade de 4 px, rampa de tipos, recursos de tema, contraste, acessibilidade, padrões de formulários, login, dashboards, navegação, responsividade, animações, MVVM e onde posicionar cada elemento. A cada pedido, uma busca por relevância escolhe só os trechos úteis, e **o tamanho do modelo decide quanto entra**: um modelo 1B recebe instruções curtas e ~2 KB de contexto; um modelo de nuvem, ~30 KB.

**Memória compactada por projeto.** As conversas não são guardadas. Depois de cada resposta, um processo em segundo plano resume o que importa em tópicos (preferências, decisões, fatos do projeto, telas geradas), junta repetições e descarta o menos relevante. Dá para ver e apagar tudo na aba **Memória**.

**Sem modelo configurado**, "Gerar tela" escolhe o layout mais próximo da biblioteca e "Revisar UX" usa o consultor — o Pincel continua útil offline e sem IA.

</details>

<br>

## 🔒 Privacidade por padrão

O Pincel **não acessa a internet sozinho**. A rede só é usada quando você pede:

- **Compilar/rodar** — o `dotnet build` pode restaurar pacotes do NuGet;
- **Git** com remoto — buscar, puxar, enviar;
- **Assistente com API externa** — envia a sua descrição, o XAML da tela/seleção e a memória do projeto.

Editor, IntelliSense, preview e consultor são **100% locais**. O editor carrega apenas arquivos da própria pasta do Pincel; qualquer outro endereço é bloqueado.

<br>

## ⌨️ Atalhos

<details>
<summary><b>Ver todos os atalhos</b></summary>

<br>

| Ferramentas | |
|---|---|
| `V` seleção · `A` seleção direta · `H` mão · `Z` zoom | `M` retângulo · `L` elipse · `B` Border · `G` Grid |
| `K` StackPanel · `T` texto · `U` botão · `P` caneta | |

| Arquivo e edição | |
|---|---|
| `Ctrl+N` nova página · `Ctrl+O` abrir · `Ctrl+Shift+O` abrir solução | `Ctrl+S` salvar · `Ctrl+Shift+S` salvar tudo · `Ctrl+F4` fechar |
| `Ctrl+Z` / `Ctrl+Y` desfazer / refazer · `Ctrl+D` duplicar | `Esc` seleciona o pai · `Ctrl+A` tudo · setas movem 1 px (`Shift`: 10 px) |
| `Ctrl+G` agrupar em Grid · `Ctrl+Shift+G` desagrupar | |

| Compilar e navegar | |
|---|---|
| `Ctrl+Shift+B` compilar solução · `Ctrl+B` compilar projeto | `F5` / `Ctrl+F5` iniciar · `Shift+F5` parar · `Ctrl+Break` cancelar |
| `Ctrl+Q` pesquisar · `F4` propriedades · `F7` código/designer | `Ctrl+Alt+L` Gerenciador de Soluções · `Ctrl+Tab` próximo documento |
| `Ctrl+Alt+I` assistente · `Ctrl+Alt+H` histórico visual | `Ctrl+0` ajustar tudo · `Ctrl+Shift+0` ajustar à seleção · `F1` todos os atalhos |

| No editor de código | |
|---|---|
| `Shift+Alt+F` formatar documento · `Ctrl+K, Ctrl+F` formatar seleção | `Ctrl+K, Ctrl+C` / `Ctrl+K, Ctrl+U` comentar / descomentar |
| `Ctrl+F` / `Ctrl+H` localizar / substituir | `Ctrl+G` ir para a linha |

> No teclado ABNT2, `Ctrl+Alt` funciona como `AltGr` dentro de campos de texto; por isso os atalhos com `Ctrl+Alt` não disparam enquanto você digita.

</details>

<br>

## 🧱 Arquitetura

```text
Pincel.sln
├── src/
│   ├── Pincel.Core     → modelo de XAML, edição, diff de texto, desfazer, soluções, animação, Grid
│   │                     (sem dependência de WinUI — 100% testável)
│   ├── Pincel.AI       → provedores de modelo, base de conhecimento, memória, consultor de layout,
│   │                     sugestão de posição, biblioteca de layouts e motor do assistente
│   └── Pincel          → o app WinUI 3: Shell, Documents, Design, Editor, Panels, Build, Infra
│                         + Assets/Editor (Monaco e a ponte com o app)
└── tests/
    └── Pincel.Core.Tests
```

```powershell
dotnet run --project tests/Pincel.Core.Tests   # testes do núcleo e da IA
```

**Engenharia em destaque:** preview agrupado (várias mudanças = um carregamento), desfazer por diferença de texto (1000 passos com limite de memória), cache da raiz do projeto e dos recursos, codificação original do arquivo preservada ao salvar (UTF-8 com/sem BOM, UTF-16, ANSI), gravação atômica de configurações e recuperação automática se o processo do editor cair. Erros vão para `%LOCALAPPDATA%\Pincel\pincel.log` e para a janela Saída.

<br>

## 🗺️ Próximos passos

- [ ] **Marketplace** de templates e componentes
- [ ] **Profiler visual** — contagem de elementos, profundidade da árvore, custo de layout
- [ ] **Autocompletar XAML com IA** dentro do editor, enquanto você digita
- [ ] **Modelo embutido** (ONNX Runtime GenAI), dispensando servidor local

Histórico completo de mudanças em [`CHANGELOG.md`](CHANGELOG.md).

<br>

## 📜 Licença

**Pincel © 2025–2026 Gustavo Bitencourt. Todos os direitos reservados.**

O código-fonte está disponível sob a **[Licença Pincel de Uso Pessoal e Não Comercial](LICENSE.md)**:

| ✅ Permitido | ❌ Proibido sem autorização por escrito do autor |
|---|---|
| Baixar, estudar e compilar o código | **Vender**, revender ou cobrar pelo Pincel ou por versões modificadas |
| Usar para criar seus próprios apps | Distribuir cópias ou versões modificadas |
| Modificar **para uso pessoal** | Usar como base de produto, serviço ou SaaS comercial |
| | Remover avisos de autoria e licença |

Essas regras valem também para modificações feitas com a ajuda de ferramentas de IA. Para **licenciamento comercial**, entre em contato pelo site do autor.

Componentes de terceiros mantêm as próprias licenças — veja [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).

<br>

## ⚖️ Marcas registradas

O Pincel é um projeto **independente** e **não é afiliado, endossado nem patrocinado pela Microsoft**. Microsoft, Windows, WinUI, Visual Studio, Blend, Visual Studio Code, WebView2 e .NET são marcas registradas da Microsoft Corporation, citadas aqui apenas para descrever compatibilidade. O editor Monaco e os exemplos da WinUI 3 Gallery são usados sob a licença MIT.

<br>

---

<div align="center">

## 👤 Autor

Desenvolvido por **[Gustavo Bitencourt](https://axchys.com.br/)**

<sub>Feito com C#, WinUI 3 e muito café.</sub>

</div>
