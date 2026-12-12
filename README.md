# Portfólio de Antonio Sergio Jr.

Este repositório contém o [currículo](index.html), a [vitrine de projetos](portfolio/index.html) e os estudos de caso. O site usa HTML, CSS e JavaScript estáticos e tem páginas em inglês e português. As instruções de manutenção estão em português.

**Para adicionar um projeto**, crie as duas versões do caso e cadastre o cartão e a prévia nas duas vitrines. Rode `python scripts/sync_layout.py` para gerar a navegação compartilhada e conectar as páginas pelo seletor de idioma.

## Atualização manual a partir do currículo-base

O repositório privado `ASCCJR/Curriculo` reúne os fatos profissionais e os currículos para candidaturas. Este repositório reúne o currículo público, a vitrine e os estudos de caso. Em 24/11/2026, Antonio decidiu manter a atualização manual entre os dois.

Ao atualizar uma informação destinada ao site, revise os trechos correspondentes em `index.html`, em `portfolio/index.html` e na página do projeto. Use o currículo-base como referência dos fatos e preserve o idioma, o layout e a seleção editorial dessas páginas. As publicações seguem a autorização de Antonio e devem ser conferidas na versão no ar.

## Onde editar

| Mudança | Arquivo ou pasta |
| --- | --- |
| Currículo, experiência e seleção de projetos no currículo | [index.html](index.html) em inglês e [pt/index.html](pt/index.html) em português |
| Apresentação, cartões, prévias, destaques e certificações da vitrine | [portfolio/index.html](portfolio/index.html) em inglês e [pt/portfolio/index.html](pt/portfolio/index.html) em português |
| Conteúdo de um estudo de caso | `portfolio/<slug>/index.html`, como [Revez](portfolio/revez/index.html) |
| Busca, filtros, paginação, prévias e rotação do carrossel | [portfolio/portfolio.js](portfolio/portfolio.js) |
| Estilos da vitrine e cores das molduras das capas | [portfolio/style.css](portfolio/style.css) |
| Estilos do currículo e dos estudos de caso | [style.css](style.css) |
| Navegação, contato e créditos compartilhados | [_includes/header.html](_includes/header.html), [_includes/footer.html](_includes/footer.html) e [portfolio/footer-credit.css](portfolio/footer-credit.css) |
| Capas, capturas e ícones de tecnologias | [portfolio/assets/](portfolio/assets/) e [portfolio/assets/tecnologias/](portfolio/assets/tecnologias/) |

Consulte o [DESIGN.md](DESIGN.md) para decisões de tipografia, cores, imagens e layout. O currículo tem uma seleção editorial própria. Acrescentar um cartão à vitrine atualiza a galeria e o carrossel, mas a seleção do currículo é editada separadamente.

## Como adicionar um projeto

1. **Crie a página do caso.** Escolha um nome de pasta curto em minúsculas, com hífens entre palavras (o *slug*). Copie [portfolio/revez/index.html](portfolio/revez/index.html) para `portfolio/<slug>/index.html`. Atualize `<title>`, a meta `description`, o link `rel="canonical"`, o `<h1>`, o conteúdo, as imagens e as ações. A URL canônica segue o formato `https://asccjr.github.io/portfolio/<slug>/`. Preserve os comentários que delimitam o cabeçalho e o rodapé.

2. **Prepare a capa.** Salve o arquivo em `portfolio/assets/`. Se ainda não houver capa, use `assets/project-cover-antonio.png` na vitrine e copie o uso de `interim-cover` do projeto One Bank na miniatura e no link da prévia. Para uma capa própria, procure `revez-capa.png` em `portfolio/style.css` e copie a regra de `background-color`, trocando o nome do arquivo e a cor por uma amostra da borda da nova imagem. A mesma regra preenche as laterais do carrossel e da prévia.

3. **Adicione o cartão.** Em `portfolio/index.html`, dentro de `.tiles`, duplique o link `a.tile` do Revez na posição desejada. Atualize a imagem, o texto de `.tile-title`, a categoria em `.tile-type` e o `href` para `/portfolio/<slug>/`. Use a grafia exata de um filtro existente (`Data & BI`, `Applied AI` ou `Automation & APIs`). Se criar uma categoria, acrescente também o botão correspondente em `.areas`, com o mesmo valor em `data-area-filter`.

4. **Conecte o cartão à prévia.** Na mesma página, duplique o `<template>` do Revez junto aos demais templates. Escolha identificadores únicos. O exemplo abaixo usa o slug fictício `sales-forecast`. O JavaScript aceita esses nomes sem numeração sequencial.

   | Local | Valor de exemplo |
   | --- | --- |
   | Atributos do cartão `a.tile` | `id="pick-sales-forecast"`, `href="/portfolio/sales-forecast/"` |
   | Referência à prévia no cartão | `data-template="view-sales-forecast"` |
   | Identificador do template correspondente | `<template id="view-sales-forecast">` |
   | Nome acessível do cartão | `aria-labelledby="pick-sales-forecast-title"` no cartão e `id="pick-sales-forecast-title"` em `.tile-title` |

5. **Preencha a prévia.** Mantenha a estrutura do template copiado. O carrossel e a busca leem estes elementos.

   | Elemento no template | Conteúdo |
   | --- | --- |
   | `a.project-cover-link > img` | O link abre o mesmo caso que o cartão. Atualize o `aria-label` do link, a imagem e o texto alternativo. |
   | `h3` | Mesmo título visível no cartão. |
   | `p.project-context` | Contexto real do trabalho, como empresa, programa, curso ou preparação para um processo seletivo. |
   | Parágrafo imediatamente após `.project-context` | Resumo do que o projeto faz. Esse parágrafo também alimenta o destaque no carrossel. |
   | `.tech-list > .tech-badge` | Um badge por tecnologia, com ícone em `.tech-icon` e nome visível. Use `alt=""` no ícone quando o nome já estiver ao lado. |
   | `.project-links` | Ações com texto específico e destino conferido, como abrir o caso, a demonstração ou o código. |

6. **Confira a integração.** Ao recarregar a vitrine, a busca já considera o título e a categoria do cartão e os nomes dos badges da prévia. A paginação e o carrossel incluem o novo projeto automaticamente. Alguns destaques têm texto próprio em `.highlight-slides`. Ao editar um desses projetos, revise também o slide com o mesmo `data-template`.

## Idiomas e links entre páginas

As URLs em inglês começam na raiz do site. As versões em português espelham a mesma estrutura em `/pt/`. Por exemplo, o par do caso `/portfolio/revez/` fica em `/pt/portfolio/revez/`. As duas versões compartilham CSS, JavaScript, imagens e demais arquivos de mídia.

Ao criar ou atualizar um projeto, revise o caso e os textos da vitrine nas duas versões. Na página em português, use `lang="pt-BR"`, atualize o título, a descrição e a URL canônica, aponte links internos de páginas para `/pt/` e reutilize os caminhos absolutos de CSS e mídia. Preserve os IDs das seções nas duas páginas para que a troca de idioma mantenha a âncora. Use os mesmos IDs do cartão e do template nas duas vitrines.

Em português, mantenha em inglês a linha de apresentação profissional, as categorias **Data & BI**, **Applied AI** e **Automation & APIs** e os nomes dos badges. Traduza a narrativa, os botões, os rótulos acessíveis, as legendas e o texto alternativo das imagens. Os textos que o JavaScript monta, como o contador de projetos, ficam em `portfolio/portfolio.js`.

As traduções ficam no HTML de cada idioma. O script de layout sincroniza o cabeçalho e o rodapé e gera o seletor e os links `hreflang` quando existe um par de páginas. A preferência salva é aplicada ao voltar pelas entradas principais do site.

## Quando rodar o script de layout

Execute os comandos na raiz do repositório com Python 3. O script usa a biblioteca padrão.

| Situação | O que fazer |
| --- | --- |
| Editou `_includes/header.html` ou `_includes/footer.html` | Rode `python scripts/sync_layout.py` para aplicar a mudança ao currículo, à vitrine e aos casos. |
| Criou uma página ou adicionou a segunda versão de idioma de um caso | Rode `python scripts/sync_layout.py` para ajustar os blocos compartilhados e conectar o par de páginas. |
| Criou uma página com blocos vazios ou copiou uma versão antiga | Garanta que os marcadores existam e rode `python scripts/sync_layout.py`. |
| Alterou conteúdo, badges, capa, certificações ou CSS | Basta salvar os arquivos correspondentes e recarregar o navegador. |
| Quer saber se alguma página ficou desatualizada | Rode `python scripts/sync_layout.py --check`. A conferência é somente leitura. Sem diferenças, termina em silêncio com código 0. Se houver diferenças, lista os arquivos e retorna código 1. |

Cada página precisa de um par de comentários `<!-- shared:header -->` e `<!-- /shared:header -->` e outro par equivalente para `shared:footer`. Se o script acusar um bloco ausente ou duplicado, compare os marcadores com os de um caso existente. Faça mudanças compartilhadas nos modelos em `_includes/`, pois a sincronização reescreve o conteúdo entre os marcadores. O HTML resultante funciona diretamente no navegador.

## Como conferir localmente

Na raiz do repositório, inicie um servidor local. Servir a raiz permite que caminhos como `/style.css` e `/portfolio/` funcionem em todas as páginas.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Abra o [currículo local](http://127.0.0.1:8000/), a [galeria local](http://127.0.0.1:8000/portfolio/#projetos) ou a [galeria em português](http://127.0.0.1:8000/pt/portfolio/#projetos). Se o servidor já estiver rodando nessa porta, use o endereço existente. Nenhum desses comandos publica o site.

No Windows, se `python` abrir a Microsoft Store, use `py -3` quando disponível. Nesta instalação do Codex, também é possível usar o Python incluído no aplicativo pelo PowerShell. Por exemplo, para conferir os blocos compartilhados:

```powershell
$pythonCodex = "$env:USERPROFILE/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe"
& $pythonCodex scripts/sync_layout.py --check
```

### Verificação de um novo projeto

- **Busca e filtros.** Busque pelo título e depois por uma tecnologia do badge. Selecione a categoria e confira se o cartão continua aparecendo.
- **Desktop.** Selecione o cartão. Confira a prévia à direita, o contexto, a capa e os badges. Clique na imagem e verifique se ela abre o estudo de caso correto.
- **Celular.** Em uma tela de até 680 px de largura, toque no cartão para abrir a prévia abaixo da linha. Toque de novo para fechá-la. Confira as imagens e os links também na página do caso.
- **Carrossel e paginação.** Use as setas do carrossel para encontrar o projeto e confira a capa e o destino da ação. Na galeria, use a paginação se o cartão estiver depois dos seis primeiros.
- **Teclado e acesso direto.** Teste o cartão com Tab e Enter. Com JavaScript desativado, o próprio cartão deve abrir a página do caso pelo `href`.
- **Idiomas.** Alterne entre EN e PT dentro da página do caso e confira se os dois links ficam no projeto correto. Teste o seletor na vitrine e no currículo.
