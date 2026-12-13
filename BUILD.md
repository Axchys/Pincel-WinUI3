# Como gerar os executáveis

## Jeito rápido

1. Tenha o **SDK do .NET 10** instalado: https://dotnet.microsoft.com/download
2. Dê **dois cliques** no arquivo `build.bat`.
3. No fim, os dois `.zip` ficam na pasta `dist\`:
   - `Pincel-0.3.4-win-x64.zip` — PCs Intel/AMD (a grande maioria)
   - `Pincel-0.3.4-win-arm64.zip` — PCs ARM (ex.: Surface com Snapdragon)

Cada `.zip` já tem o `Pincel.exe` e tudo que ele precisa dentro — o .NET vai junto, então quem baixar **não precisa instalar nada**. É só extrair e abrir.

> Se o `build.bat` der erro na compilação, feche e abra de novo pelo **"Developer Command Prompt for VS 2026"** (menu Iniciar), digite o caminho da pasta e rode `build.bat` por ali. Alguns passos do WinUI 3 precisam das ferramentas que vêm com o Visual Studio.

## O embaralhamento (ofuscação)

O `build.bat` já vem com o embaralhamento **ligado**. Ele usa o **Obfuscar** (gratuito) e, na primeira vez, instala sozinho. O que ele faz:

- **Renomeia** os nomes internos do seu código (métodos e variáveis privados viram `a`, `b`, `c`…).
- Quem abrir o `.exe` no ILSpy vê um emaranhado em vez do código limpo.

É uma camada simples, de propósito. Mantém intactos os nomes públicos e das telas, pra **não quebrar** o WinUI — que é sensível a isso.

### Importante

- **Teste os dois `.exe` antes de divulgar.** Ofuscar app WinUI 3 pode, em casos raros, quebrar algo que usa reflexão. Abra, gere uma tela, salve um arquivo, use o assistente — se tudo funcionar, está ok.
- Se quebrar, abra o `build.bat`, troque `set "OBFUSCAR=1"` por `set "OBFUSCAR=0"` no topo e rode de novo. Ele gera sem embaralhar.
- Ofuscação **dificulta**, não impede. Quem é determinado ainda chega perto do código. Pra algo mais forte, existem ferramentas pagas, mas pra começar isto basta.

## Assinatura (opcional, mas recomendado mais pra frente)

Os `.exe` não são assinados digitalmente. Na primeira vez, o Windows vai mostrar *"o Windows protegeu o seu computador"* (SmartScreen) — é normal em programa novo. Some com o tempo, ou quando você comprar um certificado de assinatura de código.
