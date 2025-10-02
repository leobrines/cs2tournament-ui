import { z } from 'zod';

// Install zod if not already installed
// npm install zod

// Tournament validation schemas
export const CreateTournamentSchema = z.object({
  name: z.string()
    .min(1, 'Tournament name is required')
    .max(200, 'Tournament name must be less than 200 characters'),
  description: z.string()
    .max(1000, 'Description must be less than 1000 characters')
    .optional(),
  map: z.string()
    .min(1, 'Map is required')
    .max(50, 'Map name must be less than 50 characters'),
  maxPlayers: z.number()
    .int('Max players must be an integer')
    .min(2, 'Max players must be at least 2')
    .max(2, 'Max players must be exactly 2 for 1v1 tournaments')
    .default(2),
  registrationDeadline: z.string()
    .datetime('Invalid registration deadline format'),
  checkinDate: z.string()
    .datetime('Invalid check-in date format'),
  startDate: z.string()
    .datetime('Invalid start date format'),
}).refine(
  (data) => {
    const regDeadline = new Date(data.registrationDeadline);
    const checkinDate = new Date(data.checkinDate);
    const startDate = new Date(data.startDate);
    
    return regDeadline < checkinDate && checkinDate < startDate;
  },
  {
    message: 'Registration deadline must be before check-in date, and check-in date must be before start date',
    path: ['registrationDeadline'],
  }
);

export const UpdateTournamentSchema = CreateTournamentSchema.partial();

export const TournamentQuerySchema = z.object({
  status: z.enum(['UPCOMING', 'REGISTRATION_OPEN', 'FULL', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'])
    .optional(),
  limit: z.string()
    .regex(/^\d+$/, 'Limit must be a number')
    .transform(Number)
    .refine((n) => n >= 1 && n <= 100, 'Limit must be between 1 and 100')
    .default('20'),
  offset: z.string()
    .regex(/^\d+$/, 'Offset must be a number')
    .transform(Number)
    .refine((n) => n >= 0, 'Offset must be 0 or greater')
    .default('0'),
});

// Registration validation schemas
export const CreateRegistrationSchema = z.object({
  tournamentId: z.string()
    .min(1, 'Tournament ID is required')
    .regex(/^c[0-9a-z]{24}$/, 'Invalid tournament ID format'),
});

export const RegistrationQuerySchema = z.object({
  status: z.enum(['PENDING', 'CONFIRMED', 'CHECKED_IN', 'CANCELLED', 'NO_SHOW'])
    .optional(),
});

// User validation schemas
export const UpdateUserSchema = z.object({
  displayName: z.string()
    .min(1, 'Display name is required')
    .max(100, 'Display name must be less than 100 characters')
    .optional(),
  avatarUrl: z.string()
    .url('Invalid avatar URL format')
    .optional(),
  email: z.string()
    .email('Invalid email format')
    .optional(),
});

// Steam authentication validation
export const SteamCallbackSchema = z.object({
  'openid.ns': z.string().optional(),
  'openid.mode': z.string().optional(),
  'openid.op_endpoint': z.string().optional(),
  'openid.claimed_id': z.string().optional(),
  'openid.identity': z.string().optional(),
  'openid.return_to': z.string().optional(),
  'openid.response_nonce': z.string().optional(),
  'openid.assoc_handle': z.string().optional(),
  'openid.signed': z.string().optional(),
  'openid.sig': z.string().optional(),
});

// Common validation schemas
export const IdParamSchema = z.object({
  id: z.string()
    .min(1, 'ID is required')
    .regex(/^c[0-9a-z]{24}$/, 'Invalid ID format'),
});

export const PaginationSchema = z.object({
  limit: z.string()
    .regex(/^\d+$/, 'Limit must be a number')
    .transform(Number)
    .refine((n) => n >= 1 && n <= 100, 'Limit must be between 1 and 100')
    .default('20'),
  offset: z.string()
    .regex(/^\d+$/, 'Offset must be a number')
    .transform(Number)
    .refine((n) => n >= 0, 'Offset must be 0 or greater')
    .default('0'),
});

// CS2 Map validation
export const CS2_MAPS = [
  'Dust2',
  'Mirage',
  'Inferno',
  'Cache',
  'Overpass',
  'Ancient',
  'Nuke',
  'Vertigo',
  'Train',
  'Cobblestone',
] as const;

export const MapValidationSchema = z.enum(CS2_MAPS, {
  errorMap: () => ({ message: 'Invalid CS2 map name' }),
});

// Tournament status validation
export const TournamentStatusSchema = z.enum([
  'UPCOMING',
  'REGISTRATION_OPEN',
  'FULL',
  'IN_PROGRESS',
  'COMPLETED',
  'CANCELLED',
]);

// Registration status validation
export const RegistrationStatusSchema = z.enum([
  'PENDING',
  'CONFIRMED',
  'CHECKED_IN',
  'CANCELLED',
  'NO_SHOW',
]);

// Date validation helpers
export function validateFutureDate(date: Date, fieldName: string): void {
  const now = new Date();
  if (date <= now) {
    throw new Error(`${fieldName} must be in the future`);
  }
}

export function validateDateSequence(
  registrationDeadline: Date,
  checkinDate: Date,
  startDate: Date
): void {
  if (registrationDeadline >= checkinDate) {
    throw new Error('Registration deadline must be before check-in date');
  }
  
  if (checkinDate >= startDate) {
    throw new Error('Check-in date must be before start date');
  }
}

// Steam ID validation
export function validateSteamId(steamId: string): boolean {
  const steamIdRegex = /^7656119[0-9]{10}$/;
  return steamIdRegex.test(steamId);
}

// CUID validation
export function validateCuid(id: string): boolean {
  const cuidRegex = /^c[0-9a-z]{24}$/;
  return cuidRegex.test(id);
}

// Email validation
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// URL validation
export function validateUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// Sanitization helpers
export function sanitizeString(input: string, maxLength?: number): string {
  const sanitized = input.trim();
  
  if (maxLength && sanitized.length > maxLength) {
    throw new Error(`Input too long. Maximum length is ${maxLength} characters.`);
  }
  
  return sanitized;
}

export function sanitizeHtml(input: string): string {
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}
