import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}

export function calculateShipping(subtotal: number): number {
  if (subtotal >= 150) return 0;
  if (subtotal >= 75) return 8.95;
  return 12.95;
}

export function calculateTax(subtotal: number, state?: string): number {
  const stateCode = state?.trim().toUpperCase();
  if (!stateCode) return 0;

  const taxRates: Record<string, number> = {
    CO: 0.029,
    CA: 0.0725,
    NY: 0.08,
    TX: 0.0625,
  };
  const rate = taxRates[stateCode];
  if (rate === undefined) return 0;

  return Math.round(subtotal * rate * 100) / 100;
}
