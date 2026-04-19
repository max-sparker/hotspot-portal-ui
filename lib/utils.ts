import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Утилита для объединения классов Tailwind
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Получить MAC-адрес клиента
 * В реальности это будет передаваться от MikroTik через query параметры
 */
export function getMacAddress(): string {
  if (typeof window === 'undefined') return '';
  
  // MikroTik передаёт MAC в query параметрах
  const params = new URLSearchParams(window.location.search);
  return params.get('mac') || params.get('username') || '';
}

/**
 * Получить ID локации из URL
 */
export function getLocationId(): number {
  if (typeof window === 'undefined') return 1;
  
  const path = window.location.pathname;
  if (path.includes('/dorm')) return 1; // Общежитие
  if (path.includes('/cafe')) return 2; // Кафе
  
  return 1; // По умолчанию
}

/**
 * Форматировать цену
 */
export function formatPrice(kopecks: number): string {
  const rubles = kopecks / 100;
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
  }).format(rubles);
}

/**
 * Форматировать время
 */
export function formatTime(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} минут`;
  }
  
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (mins === 0) {
    return `${hours} ${hours === 1 ? 'час' : hours < 5 ? 'часа' : 'часов'}`;
  }
  
  return `${hours}ч ${mins}м`;
}

/**
 * Форматировать дату
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

/**
 * Проверка валидности телефона
 */
export function isValidPhone(phone: string): boolean {
  // Российский номер: +7XXXXXXXXXX или 7XXXXXXXXXX или 8XXXXXXXXXX
  const cleaned = phone.replace(/[\s\-\(\)]/g, '');
  return /^(\+?7|8)\d{10}$/.test(cleaned);
}

/**
 * Нормализация телефона
 */
export function normalizePhone(phone: string): string {
  const cleaned = phone.replace(/[\s\-\(\)]/g, '');
  if (cleaned.startsWith('8')) {
    return '+7' + cleaned.slice(1);
  }
  if (cleaned.startsWith('7')) {
    return '+' + cleaned;
  }
  if (cleaned.startsWith('+7')) {
    return cleaned;
  }
  return '+7' + cleaned;
}
