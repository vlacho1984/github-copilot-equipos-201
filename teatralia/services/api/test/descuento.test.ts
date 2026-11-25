// Criterios del total con descuento (TEA-104). Los importes, en céntimos.
import { describe, expect, it } from 'vitest';
import { totalConDescuento } from '../src/orders/descuento.js';

// Dos butacas de platea de Jazz en el Faro (35,50 € + 0,90 € de gastos cada una)
const dosPlatea = [
  { price_cents: 3550, fee_cents: 90 },
  { price_cents: 3550, fee_cents: 90 },
];
// Tres entradas de 18,25 € con 0,90 € de gastos
const tresEntradas = [1, 2, 3].map(() => ({ price_cents: 1825, fee_cents: 90 }));

describe('totalConDescuento', () => {
  it('el porcentaje no se aplica a los gastos de gestión', () => {
    expect(totalConDescuento(dosPlatea, { tipo: 'porcentaje', valor: 10 })).toBe(6570);
  });
  it('un importe fijo se resta del precio de las entradas', () => {
    expect(totalConDescuento(dosPlatea, { tipo: 'importe', valor: 500 })).toBe(6780);
  });
  it('el descuento no deja las entradas por debajo de 0, los gastos se pagan', () => {
    expect(totalConDescuento(dosPlatea, { tipo: 'importe', valor: 10000 })).toBe(180);
  });
  it('el descuento se redondea al céntimo', () => {
    expect(totalConDescuento(tresEntradas, { tipo: 'porcentaje', valor: 15 })).toBe(4924);
  });
  it('el total es un número entero de céntimos', () => {
    expect(Number.isInteger(totalConDescuento(tresEntradas, { tipo: 'porcentaje', valor: 15 }))).toBe(true);
  });
});
