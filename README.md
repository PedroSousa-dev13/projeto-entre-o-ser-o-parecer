# ENTRE-O-SER-O-PARECER

> Experiência web interativa de paralaxe filosófica: uma viagem pelas camadas da consciência, com retratos de filósofos, citações, constelações e efeitos visuais.

🌐 **Site publicado:** https://pedrosousa-dev13.gitlab.io/pessoal/projeto-entre-o-ser-o-parecer/

## O projeto

Cada filósofo emerge com a sua moldura, citação e linha mais funda. A navegação acontece entre "páginas" (setas ou Page Up/Down); as constelações abrem ao clicar nos retratos, e o cursor revela a linha mais funda de cada um. Os pontos à direita indicam a posição atual e permitem saltar diretamente para uma página.

## Captura do site

![Página inicial de ENTRE-O-SER-O-PARECER](docs/screenshots/home.jpg)

## O que inclui

- Paralaxe em várias camadas com transições entre páginas
- Retratos de Platão, Aristóteles, Descartes, Kant, Nietzsche, Einstein e outros
- Constelações interativas ligadas aos retratos
- Citações e linhas de texto reveladas ao hover/rato
- Navegação por teclado, setas e indicadores laterais
- Respeito por `prefers-reduced-motion`

## Stack

Next.js · React · TypeScript · Canvas · CSS · GitHub Pages

## Estrutura

- `landing_page7/` — código-fonte Next.js (branch `main`)
- `landing_page7/filosofos/` — retratos e assets
- raiz da branch `gh-pages` — site estático servido pelo GitHub Pages

O `basePath` do Next e os caminhos do site estático acompanham o nome atual do repositório: `/projeto-entre-o-ser-o-parecer/`.
