#!/usr/bin/env bash
# Instala o Google Chrome (Linux x86_64) e registra o MCP do Chrome DevTools
# no escopo de usuário do Claude Code. Pode ser executado várias vezes.
set -euo pipefail

# 1. Google Chrome
if ! command -v google-chrome >/dev/null 2>&1; then
  if [ "$(uname -s)" = "Linux" ] && [ "$(uname -m)" = "x86_64" ] && command -v apt-get >/dev/null 2>&1; then
    echo "Instalando o Google Chrome..."
    tmp="$(mktemp -d)"
    wget -q -O "$tmp/chrome.deb" https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
    sudo apt-get update -qq
    sudo DEBIAN_FRONTEND=noninteractive apt-get install -y -qq "$tmp/chrome.deb"
    rm -rf "$tmp"
  else
    echo "Instale o Google Chrome manualmente: https://www.google.com/chrome/"
  fi
fi

# 2. Claude Code
if ! command -v claude >/dev/null 2>&1; then
  echo "Instalando o Claude Code..."
  curl -fsSL https://claude.ai/install.sh | bash
  export PATH="$HOME/.local/bin:$PATH"
fi

# 3. MCP do Chrome DevTools (escopo de usuário)
# Sem interface gráfica (Codespaces/containers), o Chrome roda em modo headless.
args=(npx -y chrome-devtools-mcp@latest)
if [ -z "${DISPLAY:-}" ] && [ -z "${WAYLAND_DISPLAY:-}" ] && [ "$(uname -s)" = "Linux" ]; then
  args+=(--headless --isolated --chromeArg=--no-sandbox)
fi

claude mcp remove chrome-devtools --scope user >/dev/null 2>&1 || true
claude mcp add chrome-devtools --scope user -- "${args[@]}"
