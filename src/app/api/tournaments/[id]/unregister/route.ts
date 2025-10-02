import { NextRequest } from 'next/server';
import { RegistrationService } from '@/lib/registration-service';
import { IdParamSchema } from '@/lib/validation';
import { createApiResponse, createApiError, handleApiError, getAuthenticatedUser } from '@/lib/api-utils';

interface RouteParams {
  params: {
    id: string;
  };
}

export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    // Validate ID parameter
    const { id } = IdParamSchema.parse({ id: params.id });
    
    // Get authenticated user
    const user = await getAuthenticatedUser(request);
    
    // Cancel registration
    const registration = await RegistrationService.cancel(user.id, id);

    return createApiResponse(
      { registration },
      'Successfully unregistered from tournament'
    );
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes('not found')) {
        return createApiError(error.message, 404, 'REGISTRATION_NOT_FOUND');
      }
      if (error.message.includes('check-in')) {
        return createApiError(error.message, 400, 'CANNOT_CANCEL_AFTER_CHECKIN');
      }
    }
    return handleApiError(error);
  }
}
