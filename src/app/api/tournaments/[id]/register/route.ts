import { NextRequest } from 'next/server';
import { getServerSession } from 'next-auth';
import { RegistrationService } from '@/lib/registration-service';
import { IdParamSchema } from '@/lib/validation';
import { createApiResponse, createApiError, handleApiError, getAuthenticatedUser } from '@/lib/api-utils';
import { authOptions } from '@/lib/auth';

interface RouteParams {
  params: {
    id: string;
  };
}

export async function POST(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    // Validate ID parameter
    const { id } = IdParamSchema.parse({ id: params.id });
    
    // Get authenticated user
    const user = await getAuthenticatedUser(request);
    
    // Create registration
    const registration = await RegistrationService.create(user.id, id);

    // Determine success message based on registration status
    const message = registration.status === 'WAITLISTED'
      ? 'Successfully added to tournament waitlist'
      : 'Successfully registered for tournament';

    return createApiResponse(
      { registration },
      message
    );
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes('already registered')) {
        return createApiError(error.message, 409, 'ALREADY_REGISTERED');
      }
      if (error.message.includes('not open') || error.message.includes('deadline')) {
        return createApiError(error.message, 400, 'REGISTRATION_NOT_ALLOWED');
      }
    }
    return handleApiError(error);
  }
}
