# Padrão visual do portfólio

A referência é o [EvidentGraph](https://evidentgraph.github.io/evidence-graph/caso-stripe/). A vitrine, os estudos de caso, as capas e os projetos vinculados devem ter a mesma identidade. No currículo público, aplique a tipografia e as cores a um layout de documento que funcione na tela e na impressão.

## Tipografia

- Use **Inter** como fonte principal. Use o arquivo variável disponível em `portfolio/assets/` e `system-ui, sans-serif` como alternativa.
- Use peso **400** no texto corrido, **600–650** em rótulos e **700–740** em títulos e ações principais. Mantenha a altura de linha do texto corrido entre **1,5 e 1,6**.
- Use uma fonte monoespaçada para trechos de código, identificadores técnicos e valores que precisam de alinhamento.

## Cores

| Cor | Hex | Uso |
| --- | --- | --- |
| Azul-marinho | `#1C1D2F` | Texto principal, navegação, área de destaque e painéis de código |
| Azul | `#3A58EE` | Ação principal, foco e série principal de gráficos |
| Azul escuro | `#2945CF` | Links em fundo claro e ação principal ao passar o cursor |
| Lilás claro | `#EDF0FF` | Seleção, realces e fundos secundários |
| Lilás de destaque | `#B7C2FF` | Texto em destaque sobre azul-marinho |
| Cinza muito claro | `#F6F6FA` | Fundo da página |
| Branco | `#FFFFFF` | Cartões, tabelas e áreas de leitura |
| Cinza arroxeado | `#53556D` | Texto secundário em fundo claro |
| Borda | `#DFDFEB` | Divisórias e contornos em fundo claro |
| Violeta | `#8B75CF` | Série de entregas na data prometida |
| Laranja | `#B96647` | Sinalização de atrasos no Copiloto |

Mantenha cada estado de gráfico identificado por texto e pela legenda. Reserve cores de marca aos logotipos correspondentes. A cor de destaque dos projetos é o azul.

## Layout e imagens

- Use fundo claro, cartões brancos com borda fina, cantos de **14–18 px** e espaçamento consistente. Use o azul-marinho no cabeçalho e o padrão pontilhado discreto nas áreas de destaque da vitrine.
- Mostre o que o projeto faz em um título claro, um parágrafo curto e uma ação específica. Descreva a entrega em linguagem de produto e abra estudos de caso com a imagem ou comparação que melhor demonstra o resultado.
- Use capturas reais da versão publicada e diagramas na paleta acima. Mantenha dados simulados identificados. Atualize a capa quando a interface publicada mudar e preserve a legibilidade do diagrama em tamanho original.
- Em telas largas, coloque projetos em destaque lado a lado e distribua evidências e explicações em colunas nos estudos de caso. Empilhe as colunas em telas estreitas.

## Antes de publicar

- Edite o cabeçalho e o rodapé compartilhados em `_includes/header.html` e `_includes/footer.html`. Na raiz do repositório, rode `python scripts/sync_layout.py` para aplicar as mudanças ao HTML das páginas. O comando `python scripts/sync_layout.py --check` identifica páginas desatualizadas. O site pode ser servido diretamente pelos arquivos HTML.
- Ao criar uma página de projeto, copie os blocos delimitados pelos comentários `shared:header` e `shared:footer` de outro caso. Na vitrine, vincule o cartão à página do caso com `href` e à prévia com `data-template`. A busca usa o título e a categoria do cartão e os nomes dos badges da prévia.

- Confira a vitrine, as capas, as páginas dos projetos e os links no computador e no celular.
- Confira contraste, foco de teclado, texto alternativo e legibilidade. Use `portfolio/style.css` como referência dos valores aplicados no site e verifique os mesmos valores nos projetos com publicação própria.
