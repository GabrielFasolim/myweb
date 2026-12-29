# Portfolio

## Proposito
Site pessoal estatico (EN/PT): home e uma pagina de caso imersiva por projeto.

## Arquitetura
- presentation: HTML, CSS e JS puros em `landing/site/`, sem framework nem dependencia
- `landing/build.mjs` copia `site/` para `dist/`

## Dependencias
- Google Fonts; three.js 0.170 via jsDelivr (hero da home)

## Subfluxos
- `index.html`: hero 3D, sobre, projetos com video, consultoria, stack, trajetoria em scroll lateral, contato
- `case-{spacecom,radioenge,alfred,dietto,eco,ichild}.html`: cenas dirigidas por rolagem (`world.js`, `world.css`)

## Comportamentos Esperados
- Idioma salvo em `localStorage`
- Com movimento reduzido, a trajetoria vira rolagem lateral nativa
- Telas usam dados de demonstracao; artes de Dietto, Spacecom e Radioenge sao ilustrativas; Spacecom so usa dado publico

## Historico de Mudancas
- 2026-12-29: substitui a landing React por este site estatico
