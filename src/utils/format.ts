const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

const dateTimeFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

export function formatBRL(value: number): string {
  return currencyFormatter.format(value);
}

export function formatDateTime(date: Date): string {
  return dateTimeFormatter.format(date).replace(',', '');
}
