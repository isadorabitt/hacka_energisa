/**
 * Padronização de formatação de números no SIGPREO
 * Padrão brasileiro: separador de milhares = ponto, decimal = vírgula
 */

/** Inteiros (contagens, totais) - ex: 3.842, 391 */
export function formatInteger(value: number): string {
  return value.toLocaleString('pt-BR', { maximumFractionDigits: 0 });
}

/** Percentuais - ex: 12,5%, 45% (decimals=0 para inteiros) */
export function formatPercent(value: number, decimals = 1): string {
  const fixed = value.toFixed(decimals);
  return fixed.replace('.', ',') + '%';
}

/** Percentual com sinal - ex: +12,5%, -18,3% */
export function formatPercentSigned(value: number, decimals = 1): string {
  const sign = value > 0 ? '+' : '';
  return sign + formatPercent(value, decimals);
}

/** Decimais - ex: 9,1, 8,45 (para IMRE, índices) */
export function formatDecimal(value: number, decimals = 1): string {
  const fixed = value.toFixed(decimals);
  return fixed.replace('.', ',');
}

/** Coordenadas - ex: -7,1195, -34,8450 */
export function formatCoord(value: number): string {
  return value.toFixed(4).replace('.', ',');
}

/** Par de coordenadas - ex: -7,1195, -34,8450 */
export function formatCoords(lat: number, lng: number): string {
  return `${formatCoord(lat)}, ${formatCoord(lng)}`;
}
