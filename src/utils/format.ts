// Formata um valor numérico como moeda brasileira (R$).
export function formatBRL(value: number): string {
  return `R$ ${value.toFixed(2).replace('.', ',')}`;
}
