import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatRelativeTime(date: Date | string): string {
  const d = new Date(date);
  const now = new Date();
  const diffInSeconds = Math.floor((d.getTime() - now.getTime()) / 1000);

  if (diffInSeconds < 0) {
    return 'Past';
  }

  const intervals = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(diffInSeconds / interval.seconds);
    if (count > 0) {
      return `${count} ${interval.label}${count !== 1 ? 's' : ''} from now`;
    }
  }

  return 'Now';
}

export function formatTournamentStatus(status: string): string {
  const statusMap: Record<string, string> = {
    UPCOMING: 'Upcoming',
    REGISTRATION_OPEN: 'Registration Open',
    FULL: 'Full',
    IN_PROGRESS: 'In Progress',
    COMPLETED: 'Completed',
    CANCELLED: 'Cancelled',
  };

  return statusMap[status] || status;
}

export function formatRegistrationStatus(status: string): string {
  const statusMap: Record<string, string> = {
    PENDING: 'Pending',
    CONFIRMED: 'Confirmed',
    WAITLISTED: 'Waitlisted',
    CHECKED_IN: 'Checked In',
    CANCELLED: 'Cancelled',
    NO_SHOW: 'No Show',
  };

  return statusMap[status] || status;
}

export function getStatusColor(status: string): string {
  const colorMap: Record<string, string> = {
    UPCOMING: 'text-gray-600 bg-gray-100',
    REGISTRATION_OPEN: 'text-green-600 bg-green-100',
    FULL: 'text-red-600 bg-red-100',
    IN_PROGRESS: 'text-blue-600 bg-blue-100',
    COMPLETED: 'text-gray-600 bg-gray-100',
    CANCELLED: 'text-red-600 bg-red-100',
  };

  return colorMap[status] || 'text-gray-600 bg-gray-100';
}

export function getRegistrationStatusColor(status: string): string {
  const colorMap: Record<string, string> = {
    PENDING: 'text-yellow-600 bg-yellow-100',
    CONFIRMED: 'text-green-600 bg-green-100',
    WAITLISTED: 'text-orange-600 bg-orange-100',
    CHECKED_IN: 'text-blue-600 bg-blue-100',
    CANCELLED: 'text-red-600 bg-red-100',
    NO_SHOW: 'text-gray-600 bg-gray-100',
  };

  return colorMap[status] || 'text-gray-600 bg-gray-100';
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}
