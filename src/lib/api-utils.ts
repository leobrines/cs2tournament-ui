import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from './auth';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code?: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export function createApiResponse<T>(
  data: T,
  status: number = 200,
  message?: string
): NextResponse<ApiResponse<T>> {
  return NextResponse.json(
    {
      success: true,
      data,
      message,
    },
    { status }
  );
}

export function createApiError(
  error: string,
  status: number = 400,
  code?: string
): NextResponse<ApiResponse> {
  return NextResponse.json(
    {
      success: false,
      error,
      code,
    },
    { status }
  );
}

export async function getAuthenticatedUser(request: NextRequest) {
  const session = await getServerSession(authOptions);
  
  if (!session?.user?.id) {
    throw new ApiError(401, 'Authentication required');
  }

  return session.user;
}

export function handleApiError(error: unknown): NextResponse<ApiResponse> {
  console.error('API Error:', error);

  if (error instanceof ApiError) {
    return createApiError(error.message, error.statusCode, error.code);
  }

  if (error instanceof Error) {
    return createApiError(error.message, 500, 'INTERNAL_ERROR');
  }

  return createApiError('An unexpected error occurred', 500, 'UNKNOWN_ERROR');
}

export function validateRequiredFields(
  data: Record<string, any>,
  requiredFields: string[]
): void {
  const missingFields = requiredFields.filter(field => 
    data[field] === undefined || data[field] === null || data[field] === ''
  );

  if (missingFields.length > 0) {
    throw new ApiError(
      400,
      `Missing required fields: ${missingFields.join(', ')}`,
      'MISSING_FIELDS'
    );
  }
}

export function validatePaginationParams(
  limit?: string | number,
  offset?: string | number
): { limit: number; offset: number } {
  const parsedLimit = typeof limit === 'string' ? parseInt(limit, 10) : limit || 20;
  const parsedOffset = typeof offset === 'string' ? parseInt(offset, 10) : offset || 0;

  if (isNaN(parsedLimit) || parsedLimit < 1 || parsedLimit > 100) {
    throw new ApiError(400, 'Invalid limit parameter. Must be between 1 and 100.');
  }

  if (isNaN(parsedOffset) || parsedOffset < 0) {
    throw new ApiError(400, 'Invalid offset parameter. Must be 0 or greater.');
  }

  return { limit: parsedLimit, offset: parsedOffset };
}

export function validateDateString(dateString: string, fieldName: string): Date {
  const date = new Date(dateString);
  
  if (isNaN(date.getTime())) {
    throw new ApiError(400, `Invalid ${fieldName} format. Must be a valid ISO date string.`);
  }

  return date;
}

export function validateEnumValue<T extends string>(
  value: string,
  allowedValues: readonly T[],
  fieldName: string
): T {
  if (!allowedValues.includes(value as T)) {
    throw new ApiError(
      400,
      `Invalid ${fieldName}. Must be one of: ${allowedValues.join(', ')}`
    );
  }

  return value as T;
}

export function sanitizeStringInput(input: string, maxLength?: number): string {
  const sanitized = input.trim();
  
  if (maxLength && sanitized.length > maxLength) {
    throw new ApiError(
      400,
      `Input too long. Maximum length is ${maxLength} characters.`
    );
  }

  return sanitized;
}

export function validateSteamId(steamId: string): void {
  const steamIdRegex = /^7656119[0-9]{10}$/;
  
  if (!steamIdRegex.test(steamId)) {
    throw new ApiError(400, 'Invalid Steam ID format.');
  }
}

export function validateCuid(id: string, fieldName: string = 'ID'): void {
  const cuidRegex = /^c[0-9a-z]{24}$/;
  
  if (!cuidRegex.test(id)) {
    throw new ApiError(400, `Invalid ${fieldName} format.`);
  }
}

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  
  if (realIp) {
    return realIp;
  }
  
  return request.ip || 'unknown';
}

export function createRateLimitKey(
  identifier: string,
  endpoint: string
): string {
  return `rate_limit:${identifier}:${endpoint}`;
}

export function logApiRequest(
  request: NextRequest,
  response: NextResponse,
  duration: number
): void {
  const method = request.method;
  const url = request.url;
  const status = response.status;
  const ip = getClientIp(request);
  
  console.log(
    `${method} ${url} ${status} ${duration}ms ${ip}`
  );
}

export function createCorsHeaders(): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
  };
}

export function handleCors(request: NextRequest): NextResponse | null {
  if (request.method === 'OPTIONS') {
    return new NextResponse(null, {
      status: 200,
      headers: createCorsHeaders(),
    });
  }

  return null;
}
