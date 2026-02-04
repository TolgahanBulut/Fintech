export function formatCurrency(
  amount: number,
  currency: string,
  locale: string = 'tr-TR'
): string {
  const currencyMap: Record<string, string> = {
    '$': 'USD',
    '€': 'EUR',
    '£': 'GBP',
    '₺': 'TRY',
  }
  
  const isoCurrency = currencyMap[currency] || currency
  
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: isoCurrency,
  }).format(amount)
}

export function formatDateTime(
  date: string | Date,
  locale: string = 'tr-TR'
): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(d)
}