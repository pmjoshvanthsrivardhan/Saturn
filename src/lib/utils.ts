import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merges Tailwind CSS class names, resolving conflicts intelligently.
 * Uses clsx for conditional classes + tailwind-merge for deduplication.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/**
 * Formats a number as Indian Rupee currency string.
 * e.g. 1234.5 → "₹1,234.50"
 */
export function formatCurrency(
  amount: number | string,
  currency = 'INR',
  locale = 'en-IN'
): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount
  if (isNaN(num)) return '₹0.00'
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num)
}

/**
 * Formats a Date (or ISO string) into a human-readable string.
 * e.g. "23 Nov 2026, 06:34 PM"
 */
export function formatDate(
  date: Date | string | number,
  options: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  },
  locale = 'en-IN'
): string {
  const d = date instanceof Date ? date : new Date(date)
  if (isNaN(d.getTime())) return 'Invalid date'
  return new Intl.DateTimeFormat(locale, options).format(d)
}

/**
 * Converts a string into a URL-safe slug.
 * e.g. "Hello World! 123" → "hello-world-123"
 */
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-')       // spaces/underscores → hyphens
    .replace(/[^\w-]+/g, '')       // remove non-word chars (except hyphens)
    .replace(/--+/g, '-')          // collapse multiple hyphens
    .replace(/^-+|-+$/g, '')       // strip leading/trailing hyphens
}

/**
 * Generates a unique session ID using the current timestamp + random suffix.
 * e.g. "sess_1700000000000_ab3f9c"
 */
export function generateSessionId(): string {
  const timestamp = Date.now()
  const random = Math.random().toString(36).substring(2, 8)
  return `sess_${timestamp}_${random}`
}
