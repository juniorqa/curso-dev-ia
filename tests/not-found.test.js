import { describe, expect, inject, test } from 'vitest';

describe('GET /pagina-inexistente', () => {
  test('retorna status 404', async () => {
    const response = await fetch(`${inject('baseUrl')}/pagina-inexistente`);

    expect(response.status).toBe(404);
  });
});
