// Reglas de docs/politica-devoluciones.md que cumple calcRefund
import { describe, expect, it } from 'vitest';
import { calcRefund } from '../src/orders/refunds.js';

// Las dos entradas de PED-2026-1468 (Fado y saudade, evento aplazado)
const ped1468 = [
  { id: 'PED-2026-1468-1', price_cents: 2400, fee_cents: 90 },
  { id: 'PED-2026-1468-2', price_cents: 3550, fee_cents: 90 },
];

describe('política de devoluciones', () => {
  it('§1 cancelación: se devuelven precio y gastos', () => {
    expect(calcRefund(ped1468, 'cancelación')).toBe(6130);
  });
  it('§2 aplazamiento: se devuelve el precio, los gastos no', () => {
    expect(calcRefund(ped1468, 'aplazamiento')).toBe(5950);
  });
});
