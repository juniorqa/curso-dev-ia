import { spawn, spawnSync } from 'node:child_process';

const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;
const NEXT_BIN = './node_modules/.bin/next';

async function waitForServer(url, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${url} a tempo.`);
}

export default async function setup({ provide }) {
  const build = spawnSync(NEXT_BIN, ['build'], { stdio: 'inherit' });

  if (build.status !== 0) {
    throw new Error('O build do Next.js falhou.');
  }

  const server = spawn(NEXT_BIN, ['start', '--port', String(PORT)], {
    stdio: 'inherit',
  });

  await waitForServer(BASE_URL);
  provide('baseUrl', BASE_URL);

  return async function teardown() {
    if (server.exitCode !== null) return;

    const exited = new Promise((resolve) => server.once('exit', resolve));
    server.kill('SIGTERM');
    await exited;
  };
}
