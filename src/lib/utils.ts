import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);

export const discountedPrice = (price: number, pct: number) =>
  Math.round(price * (1 - pct / 100) * 100) / 100;

export const formatDiscount = (pct: number) => `-${Math.round(pct)}%`;

export const renderStars = (rating: number) => {
  const full = Math.floor(rating);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
};

export const truncate = (str: string, n: number) =>
  str.length > n ? str.slice(0, str.lastIndexOf(' ', n)) + '…' : str;

export const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));
