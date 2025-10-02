import { NextRequest } from 'next/server';
import { TournamentService } from '@/lib/tournament-service';
import { TournamentQuerySchema } from '@/lib/validation';
import { createApiResponse, createApiError, handleApiError } from '@/lib/api-utils';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = Object.fromEntries(searchParams.entries());
    
    // Validate query parameters
    const validatedQuery = TournamentQuerySchema.parse(query);
    
    // Get tournaments
    const result = await TournamentService.findAll({
      status: validatedQuery.status as any,
      limit: validatedQuery.limit,
      offset: validatedQuery.offset,
    });

    return createApiResponse(result);
  } catch (error) {
    return handleApiError(error);
  }
}
