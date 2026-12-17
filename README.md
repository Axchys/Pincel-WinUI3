> [!IMPORTANT]
> **Próxima atualização: Pincel 0.6.1* Pre-release*
> Sai em **12/12/2026, às 22h00** (horário de Brasília).
> Para ser avisado, clique em **Watch › Custom › Releases** no topo da página.

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/hero-dark.svg"><img src="docs/readme/hero-light.svg" alt="Pincel, o designer que entende XAML. Um designer visual de XAML para WinUI 3, com editor de código e assistente de IA opcional na mesma janela." width="100%"></picture></p>

<p align="center">
  <a href="#designer"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/botao-recursos-dark.svg"><img src="docs/readme/botao-recursos-light.svg" alt="Ver recursos" height="46"></picture></a>&nbsp;
  <a href="../../releases"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/botao-versoes-dark.svg"><img src="docs/readme/botao-versoes-light.svg" alt="Versões" height="46"></picture></a>&nbsp;
  <a href="https://axchys.com.br/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/botao-site-dark.svg"><img src="docs/readme/botao-site-light.svg" alt="axchys.com.br" height="46"></picture></a>
</p>

<br>

<p align="center"><img src="docs/readme/janela.svg" alt="Janela do Pincel com o Gerenciador de Soluções, a árvore de objetos, o artboard com um botão selecionado, o editor de XAML e o painel Propriedades" width="100%"></p>

<p align="center"><sub>Ilustração da interface, com dados fictícios.</sub></p>

<br>

O Pincel abre soluções e projetos WinUI 3, deixa você montar a tela arrastando controles e mantém o código ao lado, sincronizado nos dois sentidos. A interface é inspirada no Blend for Visual Studio, e o app é feito em C# com WinUI 3 e .NET 10.

A versão atual é a **0.5.0-preview.25**, uma prévia para testes. Antes de usar num projeto de trabalho, leia o [estado do projeto](#estado-do-projeto).

<br>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/numeros-dark.svg"><img src="docs/readme/numeros-light.svg" alt="84 controles do WinUI com ícone no catálogo. 267 exemplos prontos na galeria de controles. 16 layouts de página para começar uma tela. 100% local: designer e editor rodam sem internet." width="100%"></picture></p>

<br>

<a id="designer"></a>
<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/designer-dark.svg"><img src="docs/readme/designer-light.svg" alt="Arraste na tela. O XAML acompanha. Um botão é alargado no artboard e o valor de Width muda no código." width="100%"></picture></p>

Mova, redimensione, gire, alinhe e meça distâncias direto no artboard, com régua, guias e linhas de ajuste. Margin, Padding e CornerRadius também são editados ali, sem digitar números.

O editor é o Monaco, com IntelliSense montado a partir dos tipos reais do WinUI e dos recursos, nomes e bindings do seu projeto. Em C#, a análise usa o Roslyn.

<br>

<a id="responsividade"></a>
<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/responsividade-dark.svg"><img src="docs/readme/responsividade-light.svg" alt="Uma página, todos os tamanhos. A mesma página em três larguras, com o resultado da verificação de cada uma." width="100%"></picture></p>

Compare a mesma página em vários tamanhos, simule escala, fonte maior e textos longos, e preencha a tela com dados de exemplo em JSON. O teste de larguras aponta onde o layout corta ou sobrepõe alguma coisa.

<br>

<a id="animacao"></a>
<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/animacao-dark.svg"><img src="docs/readme/animacao-light.svg" alt="Movimento com quadros-chave e curvas. Linha do tempo com três trilhas, uma curva Bézier e a prévia." width="100%"></picture></p>

Edite animações na linha do tempo, grave transformações feitas no artboard e ajuste as curvas. Ligue uma tela à outra num mapa de navegação para testar o fluxo, e exporte em PNG ou MP4.

<br>

<a id="consultor"></a>
<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/consultor-dark.svg"><img src="docs/readme/consultor-light.svg" alt="Sete notas enquanto você edita: alinhamento, espaçamento, hierarquia visual, consistência, acessibilidade, responsividade e complexidade do layout." width="100%"></picture></p>

O consultor analisa a página e explica cada problema, inclusive contraste pelo WCAG. As regras são ajustáveis e o relatório sai em Markdown. Ele só sugere: nada muda sem você aplicar.

<br>

<a id="assistente"></a>
<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/assistente-dark.svg"><img src="docs/readme/assistente-light.svg" alt="A IA propõe. Você revisa e aplica. Um pedido vira uma lista de mudanças no XAML, com os botões Aplicar e Descartar." width="100%"></picture></p>

Gere telas, melhore uma seleção, crie estilos ou refatore páginas e ViewModels. Toda mudança passa pela sua revisão.

Use um modelo no seu computador (Ollama, LM Studio, Foundry Local ou ONNX) ou uma API (OpenAI, Azure OpenAI, Anthropic, Google Gemini, DeepSeek, OpenRouter e compatíveis). Dá para bloquear provedores externos, definir um teto de custo e deixar arquivos de fora com o `.pincelignore`.

<br>

### Atalhos

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/ferramentas-dark.svg"><img src="docs/readme/ferramentas-light.svg" alt="Ferramentas: V seleção, A seleção direta, H mão, Z zoom, P caneta, T TextBlock, M retângulo, L elipse, G Grid, K StackPanel, B Border, U Button." width="100%"></picture></p>

<kbd>Ctrl</kbd> <kbd>Q</kbd> pesquisa qualquer comando e <kbd>F1</kbd> mostra a lista de atalhos.

<details>
<summary>Os que mais ajudam no dia a dia</summary>
<br>

- <kbd>F7</kbd> alterna entre o designer e o código
- <kbd>F5</kbd> compila e executa o seu projeto
- <kbd>Alt</kbd> + arrastar duplica o objeto
- <kbd>Ctrl</kbd> <kbd>R</kbd> repete a última transformação
- <kbd>Ctrl</kbd> <kbd>T</kbd> liga a transformação livre
- <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>L</kbd> bloqueia e <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>H</kbd> oculta a seleção
- <kbd>Ctrl</kbd> <kbd>0</kbd> ajusta tudo na tela
- <kbd>Ctrl</kbd> <kbd>Alt</kbd> <kbd>I</kbd> abre o Assistente de IA

</details>

<br>

### Começar

O Pincel é feito para o Windows 11, em x64 e ARM64 (a versão ARM64 ainda não foi testada num aparelho). As versões publicadas ficam em [Releases](../../releases).

Abra uma solução pelo menu Arquivo ou passe o caminho na linha de comando:

```powershell
Pincel.exe MeuApp.sln          # uma solução
Pincel.exe Tela.xaml           # uma página
Pincel.exe C:\projetos\MeuApp  # uma pasta
Pincel.exe --safe              # editor simples e configurações temporárias
```

Para compilar e executar os seus projetos de dentro do Pincel, tenha o SDK do .NET instalado. O editor usa o WebView2, que já vem no Windows 11.

<br>

### Privacidade

O designer e o editor funcionam sem internet. As chaves de API ficam cifradas pelo Windows no seu perfil, e o histórico de conversas com a IA vem desligado. Com um provedor externo, o Pincel mostra o que vai sair do computador antes de enviar.

Os relatórios de falha ficam na sua máquina, sem caminhos, nomes de usuário, e-mails ou chaves.

<br>

### Estado do projeto

Esta é uma prévia. Na última validação registrada, as suítes de teste e a compilação x64 passaram, e o app abriu em modo seguro. A abertura normal falhou com o erro `0xC000027B`; se isso acontecer com você, tente `Pincel.exe --safe`. A validação visual completa e a execução em ARM64 ainda estão pendentes.

<details>
<summary>Limites conhecidos</summary>
<br>

- **Visual.** O editor de código não segue o alto contraste do Windows.
- **Responsividade.** A simulação de fonte é aproximada, e a verificação testa até 12 estados por largura.
- **XAML.** A análise vai até 900 arquivos e 10 MB. Tipos gerados e recursos externos podem exigir revisão.
- **IA.** O índice do projeto é atualizado sob demanda. Os fluxos ainda não foram testados com modelos reais.
- **Projeto.** Ao mover ou copiar arquivos, condições e curingas do MSBuild não são ajustados.
- **Animação.** A gravação do protótipo usa 15 quadros por segundo, por até 60 segundos. O MP4 precisa do FFmpeg.
- **Painéis.** Há no máximo dois grupos de documentos abertos lado a lado.

</details>

O que mudou em cada versão está no [CHANGELOG](CHANGELOG.md).

<br>

### Para ir além

<details>
<summary>Criar uma extensão</summary>
<br>

Uma extensão pode acrescentar comandos, regras de inspeção, importadores, exportadores e painéis. Elas vêm desligadas: ative em **Ferramentas › Extensões…** e reabra o Pincel. Como rodam com as mesmas permissões do app, instale só as de quem você confia.

Crie uma subpasta em `%LOCALAPPDATA%\Pincel\Extensoes` com a `.dll` e um `pincel-extension.json`:

```json
{ "Id": "empresa.exemplo", "Name": "Exemplo", "Version": "1.0.0", "ApiVersion": 1, "Entry": "Exemplo.dll" }
```

O Id tem de 2 a 64 caracteres: minúsculas, números, ponto, hífen ou `_`. A `.dll` referencia `Pincel.Core` e tem uma classe pública que implementa `IPincelExtension`:

```csharp
using System.Xml.Linq;
using Pincel.Core.Extensions;

public sealed class Exemplo : IPincelExtension
{
    public void Initialize(IExtensionContext context)
    {
        context.AddCommand("Dizer olá", () => { context.Log("olá"); return Task.CompletedTask; });
        context.AddAdvisorRule(new SemTitulo());
    }
}

public sealed class SemTitulo : IAdvisorRule
{
    public string Title => "Página sem título";

    public IEnumerable<string> Check(XDocument page)
    {
        if (!page.Descendants().Any(e => e.Name.LocalName == "TextBlock"))
            yield return "Nenhum TextBlock na página.";
    }
}
```

Os comandos aparecem no <kbd>Ctrl</kbd> <kbd>Q</kbd>, na categoria Extensões. Se uma extensão falhar ao iniciar, o Pincel mostra o motivo e descarta tudo o que ela registrou.

</details>

<details>
<summary>Usar IA local com ONNX</summary>
<br>

O módulo opcional `Pincel.Onnx` gera texto na CPU com o ONNX Runtime GenAI, num processo separado que libera a memória ao terminar. Ele fica numa subpasta `Onnx`, ao lado do `Pincel.exe`.

Em **Ferramentas › Assistente de IA…**, escolha ONNX Runtime GenAI e aponte a pasta do modelo, com `genai_config.json`, pesos ONNX, vocabulário e template de conversa. Um `.onnx` avulso ou um modelo GGUF não serve. Os modelos não vêm junto e têm licenças próprias.

</details>

<details>
<summary>Empacotar o seu app em MSIX</summary>
<br>

Em **Compilar › Empacotar aplicativo MSIX…**, indique uma pasta de publicação dedicada. O Pincel usa o MakeAppx e o SignTool do Windows SDK e ignora arquivos `.pfx`, `.p12`, `.key`, `.pem` e `.pdb`. Para instalar em outras máquinas, assine com um certificado em que elas confiem. Com um endereço HTTPS, ele também gera o `.appinstaller` para atualizações.

</details>

<details>
<summary>Entender a estrutura do repositório</summary>
<br>

```text
src/Pincel         aplicativo WinUI 3: janela, painéis, designer e editor
src/Pincel.Core    núcleo sem interface: XAML, soluções, layout, ícones e serviços
src/Pincel.AI      assistente: provedores, base de conhecimento, agente e índice
tests              33 suítes .NET e os testes do editor em Node
tools              medições, MSIX, ONNX, busca vetorial e ícones
Exemplos           cartelas com os ícones do Pincel
```

</details>

<br>

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/rodape-dark.svg"><img src="docs/readme/rodape-light.svg" alt="Tem uma ideia para o Pincel? Conte numa issue, ou veja o que mais estou construindo no meu site." width="100%"></picture></p>

<p align="center">
  <a href="../../issues"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/botao-issue-dark.svg"><img src="docs/readme/botao-issue-light.svg" alt="Abrir uma issue" height="46"></picture></a>&nbsp;
  <a href="https://axchys.com.br/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/botao-site-dark.svg"><img src="docs/readme/botao-site-light.svg" alt="axchys.com.br" height="46"></picture></a>&nbsp;
  <a href="https://www.linkedin.com/in/gustavo-soares-bitencourt/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/readme/botao-linkedin-dark.svg"><img src="docs/readme/botao-linkedin-light.svg" alt="LinkedIn" height="46"></picture></a>
</p>

<br>

<p align="center"><sub>Feito por <a href="https://axchys.com.br/">Gustavo Bitencourt</a>. © 2026 Axchys, todos os direitos reservados: veja a <a href="LICENSE">licença</a>.<br>Monaco, Clipper2, Roslyn, Windows App SDK e os demais componentes têm <a href="THIRD-PARTY-NOTICES.md">licenças próprias</a>.</sub></p>
