# curso-dev-ia

Realizando o curso.dev com utilização de IA.

Site simples em [Next.js](https://nextjs.org) que será a base de uma aplicação para controlar nossos gastos.

## Requisitos

- Node.js 20.9 ou superior (veja `.nvmrc`)

## Como rodar

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

## Scripts

| Comando         | O que faz                          |
| --------------- | ---------------------------------- |
| `npm run dev`   | Servidor de desenvolvimento        |
| `npm run build` | Gera a versão de produção          |
| `npm start`     | Roda a versão de produção          |
| `npm run lint`  | Verifica o código com ESLint       |

## Chrome DevTools MCP (Claude Code)

O [MCP do Chrome DevTools](https://github.com/ChromeDevTools/chrome-devtools-mcp) permite que o Claude Code abra o site no Chrome, tire screenshots, leia o console e analise a performance.

**No Codespaces:** é configurado automaticamente ao criar o ambiente (`.devcontainer/`). Para refazer manualmente:

```bash
bash .devcontainer/setup-chrome-mcp.sh
```

**Na sua máquina:** instale o [Google Chrome](https://www.google.com/chrome/) e o [Claude Code](https://claude.com/claude-code) e rode:

```bash
claude mcp add chrome-devtools --scope user -- npx -y chrome-devtools-mcp@latest
```

Confira com `claude mcp list`. No Linux, o script `.devcontainer/setup-chrome-mcp.sh` também funciona localmente.
