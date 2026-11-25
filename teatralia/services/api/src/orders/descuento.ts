export interface LineaConPrecio {
  price_cents: number;
  fee_cents: number;
}

export interface Descuento {
  tipo: 'porcentaje' | 'importe';
  valor: number;
}

export function totalConDescuento(lineas: LineaConPrecio[], descuento: Descuento): number {
  const subtotal = lineas.reduce((total, linea) => total + linea.price_cents, 0);
  const gastos = lineas.reduce((total, linea) => total + linea.fee_cents, 0);
  const rebaja = descuento.tipo === 'porcentaje'
    ? Math.round((subtotal * descuento.valor) / 100)
    : descuento.valor;

  return Math.max(0, subtotal - rebaja) + gastos;
}
