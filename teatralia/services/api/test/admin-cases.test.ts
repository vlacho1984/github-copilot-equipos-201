import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { mockPoolQuery, mockResolveAdminTenant } = vi.hoisted(() => ({
  mockPoolQuery: vi.fn(),
  mockResolveAdminTenant: vi.fn(),
}));

vi.mock('../src/db.js', () => ({ pool: { query: mockPoolQuery } }));
vi.mock('../src/tenants/resolve.js', () => ({ resolveAdminTenant: mockResolveAdminTenant }));

import { buildServer } from '../src/server.js';

describe('GET /api/admin/cases/:id', () => {
  beforeEach(() => {
    mockResolveAdminTenant.mockResolvedValue({
      id: 'TN-FARO',
      slug: 'faro',
      name: 'Sala Faro',
      email_provider: 'smtp',
      email_from: 'entradas@example.test',
      email_config: {},
    });
    mockPoolQuery.mockResolvedValue({
      rows: [{
        id: 'INC-0001',
        order_id: 'PED-2026-0107',
        buyer_email: 'comprador@example.test',
        category: 'acceso',
        status: 'abierta',
        subject: 'no puedo acceder',
        body: 'el código QR no funciona',
      }],
    });
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  it('devuelve los detalles de una incidencia del promotor', async () => {
    const app = buildServer();

    const response = await app.inject({
      method: 'GET',
      url: '/api/admin/cases/INC-0001',
      headers: { authorization: 'Bearer token-faro' },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({
      id: 'INC-0001',
      order_id: 'PED-2026-0107',
      buyer_email: 'comprador@example.test',
      category: 'acceso',
      status: 'abierta',
      subject: 'no puedo acceder',
      body: 'el código QR no funciona',
    });
    expect(mockPoolQuery).toHaveBeenCalledWith(
      expect.stringContaining('WHERE id = $1 AND tenant_id = $2'),
      ['INC-0001', 'TN-FARO'],
    );

    await app.close();
  });

  it('devuelve 404 si la incidencia no existe o pertenece a otro promotor', async () => {
    mockPoolQuery.mockResolvedValue({ rows: [] });
    const app = buildServer();

    const response = await app.inject({
      method: 'GET',
      url: '/api/admin/cases/INC-0001',
      headers: { authorization: 'Bearer token-faro' },
    });

    expect(response.statusCode).toBe(404);
    expect(response.json()).toEqual({ error: 'incidencia no encontrada' });

    await app.close();
  });
});

describe('PATCH /api/admin/cases/:id', () => {
  beforeEach(() => {
    mockResolveAdminTenant.mockResolvedValue({
      id: 'TN-FARO',
      slug: 'faro',
      name: 'Sala Faro',
      email_provider: 'smtp',
      email_from: 'entradas@example.test',
      email_config: {},
    });
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  it.each(['abierta', 'en curso', 'resuelta'])('actualiza el estado a "%s"', async (status) => {
    mockPoolQuery.mockResolvedValue({ rows: [{ id: 'INC-0001', status }] });
    const app = buildServer();

    const response = await app.inject({
      method: 'PATCH',
      url: '/api/admin/cases/INC-0001',
      headers: { authorization: 'Bearer token-faro' },
      payload: { status },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ id: 'INC-0001', status });
    expect(mockPoolQuery).toHaveBeenCalledWith(
      expect.stringContaining('WHERE id = $2 AND tenant_id = $3 RETURNING id, status'),
      [status, 'INC-0001', 'TN-FARO'],
    );

    await app.close();
  });

  it.each([
    { status: 'cerrada' },
    { status: '' },
    { status: null },
    {},
  ])('rechaza un estado no admitido: %j', async (payload) => {
    const app = buildServer();

    const response = await app.inject({
      method: 'PATCH',
      url: '/api/admin/cases/INC-0001',
      headers: { authorization: 'Bearer token-faro' },
      payload,
    });

    expect(response.statusCode).toBe(400);
    expect(response.json()).toEqual({ error: 'estado de incidencia no válido' });
    expect(mockPoolQuery).not.toHaveBeenCalled();

    await app.close();
  });

  it('devuelve 404 si la incidencia no existe o pertenece a otro promotor', async () => {
    mockPoolQuery.mockResolvedValue({ rows: [] });
    const app = buildServer();

    const response = await app.inject({
      method: 'PATCH',
      url: '/api/admin/cases/INC-0001',
      headers: { authorization: 'Bearer token-faro' },
      payload: { status: 'resuelta' },
    });

    expect(response.statusCode).toBe(404);
    expect(response.json()).toEqual({ error: 'incidencia no encontrada' });
    expect(mockPoolQuery).toHaveBeenCalledWith(
      expect.stringContaining('WHERE id = $2 AND tenant_id = $3 RETURNING id, status'),
      ['resuelta', 'INC-0001', 'TN-FARO'],
    );

    await app.close();
  });
});
