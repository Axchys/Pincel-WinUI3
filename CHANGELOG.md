# Changelog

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
