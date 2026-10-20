# Relógio analógico com React

Exercício de interface com React, Next.js e CSS: um relógio analógico que acompanha o horário local do navegador. Criado como desafio técnico; não representa vínculo profissional com a empresa citada no nome do repositório.

## Implementação

`components/clock.js` usa `useState` e `useEffect` para atualizar hora, minuto e segundo a cada segundo. Os ponteiros são posicionados com rotações CSS, incluindo o avanço gradual dos minutos e das horas. O intervalo é limpo ao desmontar o componente.

## Estrutura

- `components/clock.js`: marcações e ponteiros.
- `styles/clock.css`: aparência do relógio.
- `pages/_app.js`: tentativa de integração à aplicação Next.js.

## Execução e estado atual

As dependências estão em `package.json` e podem ser instaladas com `npm ci`. O script disponível é `npm run dev`.

A estrutura Next.js precisa ser corrigida antes de considerar a demonstração executável: falta uma página `pages/index.js`, e `_app.js` renderiza diretamente o relógio em vez de receber e renderizar `Component`/`pageProps`. A importação do CSS também deve ser revisada. Não há scripts de build ou testes nesta entrega.

Esta revisão documenta o componente existente; não houve execução do servidor nem alteração do código da aplicação.
