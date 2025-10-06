import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatPriceToRub = (price?: string | number) => {
  return new Intl.NumberFormat('ru-RU').format(Number(price) || 0) + ' ₽'
}
