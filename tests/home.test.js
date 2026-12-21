import { describe, expect, inject, test } from 'vitest';

describe('GET /', () => {
  test('retorna a página home', async () => {
    const response = await fetch(`${inject('baseUrl')}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('text/html');
    expect(html).toContain('<html lang="pt-BR">');
    expect(html).toContain('<title>Em construção</title>');
    expect(html).toContain('Página em construção');
  });
});
