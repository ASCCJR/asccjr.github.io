# Padrão visual do portfólio

O site adota a direção **Galeria Clara Arquitetônica**: superfícies neutras frias, tipografia expressiva em tinta profunda, divisórias finas de `1px`, espaço negativo generoso e um único acento cromático deliberado. O objetivo é emoldurar as capturas reais dos painéis, diagramas e aplicações com autoridade editorial e zero ruído decorativo.

A fonte única de verdade dos tokens está em [tokens.css](tokens.css), compartilhada entre o currículo ([index.html](index.html)), a vitrine ([portfolio/index.html](portfolio/index.html)) e os estudos de caso em `portfolio/`.

## Tipografia

- **Exatamente duas famílias tipográficas**:
  - **Display (`Space Grotesk`, pesos `500`, `600`, `700`)** para wordmark da navegação, títulos `<h1>`, `<h2>` e `<h3>`, com tracking negativo (`-0.015em` a `-0.042em`).
  - **Corpo e interface (`Inter`, arquivo variável local em `portfolio/assets/inter-latin-wght-normal.woff2`)** com `font-variant-numeric: tabular-nums` (`.tabular`) para datas, métricas e contagens, dispensando uma terceira fonte monoespaçada.
- **Disciplina estrita de 3 tamanhos no corpo abaixo do hero**:
  - `--text-heading` (`clamp(1.5rem, 2.5vw, 2.125rem)`): títulos de seção (`<h2>`) e projetos em palco de destaque. No currículo, `--cv-heading` (`1.25rem`) adapta a escala ao documento.
  - `--text-body` (`1rem`): parágrafos, listas, descrições, subtítulos `<h3>` (diferenciados por família Display, peso `700` e cor `--ink`) e botões principais.
  - `--text-sm` (`0.875rem`): links de navegação, linhas de metadados/stack, legendas e rodapé. Nunca utilizar texto menor que `14px` na tela.
- Mantenha rótulos de interface em *sentence case* (sem `ALL CAPS` com espaçamento esticado), parágrafos de leitura com medida máxima próxima de `65ch` e títulos inteiros sem quebras artificiais.

## Cores

| Token | Hex | Uso |
| --- | --- | --- |
| `--bg` | `#F5F6F8` | Fundo principal da página (pedra arquitetônica clara) |
| `--surface` | `#FFFFFF` | Molduras de mídia, folha do currículo e painéis de leitura |
| `--surface-subtle` | `#EBEEF4` | Abertura dos estudos de caso, trilhos segmentados e fundo do leitor PDF |
| `--ink` | `#111318` | Tinta profunda para títulos, texto principal e wordmark |
| `--ink-muted` | `#4A505F` | Texto secundário, legendas e metadados (contraste > 7:1) |
| `--rule` | `#D6DBE5` | Divisórias finas de `1px` e bordas discretas |
| `--rule-strong` | `#B4BDCE` | Realce de bordas em foco ou hover |
| `--accent` | `#1849D6` | Único acento cromático: ação principal, links e foco (contraste ~7:1) |
| `--accent-strong` | `#1034A6` | Estado hover e ativo do acento |
| `--accent-tint` | `#E8EEFF` | Destaque sutil para blocos verificados em comparações |

## Layout, mídia e padrões evitados

- **Abertura coerente com o formato e cabeçalho único**:
  - Todas as páginas (`/`, `/portfolio/` e estudos de caso) compartilham exatamente o mesmo cabeçalho `.site-header` definido em [tokens.css](tokens.css), com wordmark à esquerda e links `Projetos`, `Currículo` e `GitHub` à direita.
  - A vitrine (`/portfolio/`) abre com hero claro sangrando desde `y = 0`, título monumental em inglês (`Data, Automation & Applied AI`), uma ação principal e um palco visual interativo com seletor segmentado.
  - O currículo (`/`) abre diretamente na folha tipográfica de documento, com botão `Imprimir / PDF` no cabeçalho interno da folha (oculto junto ao `.site-header` em `@media print`) e regras de impressão em [style.css](style.css).
- **Ritmo em duas camadas na vitrine**: galeria editorial uniforme em duas colunas (`16:9`) para os projetos selecionados com evidências visuais e índice estruturado com divisórias `1px` para repositórios e experimentos.
- **Zero poluição decorativa (`gemini-frontend-design` + `unslop-ui`)**:
  - Inicie seções diretamente com `<h1>`, `<h2>` ou `<h3>` (sem eyebrows/kickers acima de títulos).
  - Não utilize bordas laterais coloridas decorativas (`#1`), gradientes/glows em fundos ou cartões (`#11`), ícones emoji (`#12`), pontos verdes falsos de "ao vivo" em timestamps estáticos (`#13`), nem chips/badges em estados normais (`#6`).
  - Mantenha peso tipográfico constante entre abas ativas e inativas (`#7`), use `scrollbar-gutter: stable` com barra fina (`#15`), torne linhas inteiras de listas clicáveis (`#8`) e sincronize abas/filtros ativos na URL (`?area=`, `?destaque=`, `?tela=`).
  - Use no máximo um botão CTA principal por bloco de conteúdo e controles segmentados conectados (`.segmented`) para filtros ou alternância de telas.
- **Movimento calibrado**: nomeie explicitamente as propriedades em `transition` (`160ms–220ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) e respeite `@media (prefers-reduced-motion: reduce)`.
- **Evidências reais e cliques intuitivos**: preserve capturas autênticas das versões publicadas, mantenha dados simulados sempre identificados nas legendas e torne clicáveis todas as imagens de projeto, títulos e figuras dos estudos de caso (com destaque sutil de borda e escala no hover).

## Antes de publicar

- Sirva o repositório localmente por HTTP para testar fontes, caminhos absolutos, filtro segmentado e o leitor PDF.js do LH Nautical.
- Confira desktop (abertura e seções até o rodapé) e mobile (`390×844`): navegação em linha única, separação do cabeçalho ao rolar, zero estouro horizontal, contraste WCAG AA, foco visível de teclado e visualização de impressão do currículo.
