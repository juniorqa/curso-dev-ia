# AGENTS.md

Instruções para agentes que trabalham neste repositório.

## Sobre o projeto

Aplicação web para um casal organizar as contas e controlar os gastos da casa. Faz parte dos estudos do curso.dev, feitos com apoio de IA.

- Branch principal: `main`
- Idioma do conteúdo, dos commits e da comunicação: português do Brasil

## Stack

- Next.js com App Router
- React
- JavaScript
- CSS puro
- ESLint com `eslint-config-next`

As versões exatas estão no `package.json`. A versão do Node.js está no `.nvmrc`.

## Comandos

```bash
npm install      # instala as dependências
npm run dev      # servidor de desenvolvimento em http://localhost:3000
npm run build    # build de produção
npm start        # roda o build de produção
npm run lint     # verifica o código
```

Antes de considerar uma tarefa concluída, rode `npm run lint` e `npm run build`.

## Estrutura

- `app/`: rotas, layouts e estilos globais, seguindo as convenções do App Router.

## Convenções

- Manter o código simples, com o mínimo necessário.
- Estilos ficam em arquivos CSS, não inline no JSX.
- Páginas em `pt-BR`, com `metadata` (`title` e `description`).
- Emojis decorativos ficam dentro de `<span aria-hidden="true">`.
- Fixar versões exatas das dependências (`npm install --save-exact`).
- Não atualizar a versão de dependências principais (como o Next.js) sem pedir antes.
- Nunca commitar segredos nem arquivos `.env`.
- Mensagens de commit em português.
