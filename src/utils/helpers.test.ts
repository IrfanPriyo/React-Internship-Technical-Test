import { formatCurrency, calculateDiscountedPrice, truncateText, calculateTotalPages } from '../utils/helpers';

describe('formatCurrency', () => {
  it('should format numbers as USD currency', () => {
    expect(formatCurrency(99.99)).toBe('$99.99');
    expect(formatCurrency(1000)).toBe('$1,000.00');
  });
});

describe('calculateDiscountedPrice', () => {
  it('should calculate discounted price correctly', () => {
    expect(calculateDiscountedPrice(100, 10)).toBe(90);
    expect(calculateDiscountedPrice(200, 25)).toBe(150);
  });
});

describe('truncateText', () => {
  it('should truncate text longer than maxLength', () => {
    expect(truncateText('Hello World', 5)).toBe('Hello...');
  });

  it('should not truncate text shorter than maxLength', () => {
    expect(truncateText('Hi', 10)).toBe('Hi');
  });
});

describe('calculateTotalPages', () => {
  it('should calculate total pages correctly', () => {
    expect(calculateTotalPages(100, 10)).toBe(10);
    expect(calculateTotalPages(95, 10)).toBe(10);
    expect(calculateTotalPages(101, 10)).toBe(11);
  });
});
