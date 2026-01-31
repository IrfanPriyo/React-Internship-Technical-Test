export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function calculateDiscountedPrice(price: number, discountPercentage: number): number {
  return price - (price * discountPercentage) / 100;
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export function calculateTotalPages(total: number, itemsPerPage: number): number {
  return Math.ceil(total / itemsPerPage);
}
