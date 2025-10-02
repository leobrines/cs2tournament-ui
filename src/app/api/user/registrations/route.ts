import { NextRequest } from 'next/server';
import { RegistrationService } from '@/lib/registration-service';
import { RegistrationQuerySchema } from '@/lib/validation';
import { createApiResponse, createApiError, handleApiError, getAuthenticatedUser } from '@/lib/api-utils';

export async function GET(request: NextRequest) {
  try {
    // Get authenticated user
    const user = await getAuthenticatedUser(request);
    
    // Parse query parameters
    const { searchParams } = new URL(request.url);
    const query = Object.fromEntries(searchParams.entries());
    const validatedQuery = RegistrationQuerySchema.parse(query);
    
    // Get user registrations
    const registrations = await RegistrationService.findByUser(
      user.id,
      validatedQuery.status as any
    );

    return createApiResponse({
      registrations,
      total: registrations.length,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
