import { NextRequest } from 'next/server';
import { getServerSession } from 'next-auth';
import { TournamentService } from '@/lib/tournament-service';
import { IdParamSchema } from '@/lib/validation';
import { createApiResponse, createApiError, handleApiError } from '@/lib/api-utils';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

interface RouteParams {
  params: {
    id: string;
  };
}

export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    // Validate ID parameter
    const { id } = IdParamSchema.parse({ id: params.id });
    
    // Get tournament with registrations
    const tournament = await TournamentService.findByIdWithRegistrations(id);
    
    if (!tournament) {
      return createApiError('Tournament not found', 404);
    }

    // Check if user can register (if authenticated)
    const session = await getServerSession(authOptions);
    let canRegister = false;
    let isRegistered = false;

    if (session?.user?.id) {
      const registrationCheck = await TournamentService.canUserRegister(
        tournament,
        session.user.id
      );
      canRegister = registrationCheck.canRegister;
      
      // Check if user is already registered
      const existingRegistration = await prisma.registration.findUnique({
        where: {
          userId_tournamentId: {
            userId: session.user.id,
            tournamentId: id,
          },
        },
      });
      isRegistered = !!existingRegistration;
    }

    return createApiResponse({
      tournament,
      registrations: tournament.registrations,
      canRegister,
      isRegistered,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
