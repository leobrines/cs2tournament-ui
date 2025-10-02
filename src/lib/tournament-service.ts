import { prisma } from './db';
import { Tournament, TournamentStatus, Prisma } from '@prisma/client';

export interface TournamentWithRegistrations extends Tournament {
  registrations: Array<{
    id: string;
    userId: string;
    status: string;
    registrationDate: Date;
    user: {
      id: string;
      displayName: string;
      avatarUrl: string | null;
    };
  }>;
}

export interface TournamentFilters {
  status?: TournamentStatus;
  limit?: number;
  offset?: number;
}

export class TournamentService {
  static async findAll(filters: TournamentFilters = {}): Promise<{
    tournaments: Tournament[];
    total: number;
    limit: number;
    offset: number;
  }> {
    const { status, limit = 20, offset = 0 } = filters;
    
    const whereClause: Prisma.TournamentWhereInput = {};
    if (status) {
      whereClause.status = status;
    }

    const [tournaments, total] = await Promise.all([
      prisma.tournament.findMany({
        where: whereClause,
        orderBy: {
          startDate: 'asc',
        },
        take: limit,
        skip: offset,
      }),
      prisma.tournament.count({
        where: whereClause,
      }),
    ]);

    return {
      tournaments,
      total,
      limit,
      offset,
    };
  }

  static async findById(id: string): Promise<Tournament | null> {
    return prisma.tournament.findUnique({
      where: { id },
    });
  }

  static async findByIdWithRegistrations(
    id: string
  ): Promise<TournamentWithRegistrations | null> {
    return prisma.tournament.findUnique({
      where: { id },
      include: {
        registrations: {
          include: {
            user: {
              select: {
                id: true,
                displayName: true,
                avatarUrl: true,
              },
            },
          },
          orderBy: {
            registrationDate: 'asc',
          },
        },
      },
    });
  }

  static async create(data: {
    name: string;
    description?: string;
    map: string;
    maxPlayers?: number;
    registrationDeadline: Date;
    checkinDate: Date;
    startDate: Date;
  }): Promise<Tournament> {
    return prisma.tournament.create({
      data: {
        name: data.name,
        description: data.description,
        map: data.map,
        maxPlayers: data.maxPlayers || 2,
        currentPlayers: 0,
        status: TournamentStatus.UPCOMING,
        registrationDeadline: data.registrationDeadline,
        checkinDate: data.checkinDate,
        startDate: data.startDate,
      },
    });
  }

  static async update(id: string, data: Partial<Tournament>): Promise<Tournament> {
    return prisma.tournament.update({
      where: { id },
      data,
    });
  }

  static async updateStatus(id: string, status: TournamentStatus): Promise<Tournament> {
    return prisma.tournament.update({
      where: { id },
      data: { status },
    });
  }

  static async updatePlayerCount(id: string): Promise<Tournament> {
    const confirmedRegistrations = await prisma.registration.count({
      where: {
        tournamentId: id,
        status: {
          in: ['CONFIRMED', 'CHECKED_IN'],
        },
      },
    });

    const waitlistedRegistrations = await prisma.registration.count({
      where: {
        tournamentId: id,
        status: 'WAITLISTED',
      },
    });

    return prisma.tournament.update({
      where: { id },
      data: { 
        currentPlayers: confirmedRegistrations,
        waitlistCount: waitlistedRegistrations,
      },
    });
  }

  static async isRegistrationOpen(tournament: Tournament): Promise<boolean> {
    const now = new Date();
    return (
      tournament.status === TournamentStatus.REGISTRATION_OPEN &&
      tournament.registrationDeadline > now &&
      tournament.currentPlayers < tournament.maxPlayers
    );
  }

  static async isFull(tournament: Tournament): Promise<boolean> {
    return tournament.currentPlayers >= tournament.maxPlayers;
  }

  static async canUserRegister(
    tournament: Tournament,
    userId: string
  ): Promise<{ canRegister: boolean; reason?: string; willBeWaitlisted?: boolean }> {
    // Check if user is already registered
    const existingRegistration = await prisma.registration.findUnique({
      where: {
        userId_tournamentId: {
          userId,
          tournamentId: tournament.id,
        },
      },
    });

    if (existingRegistration) {
      return {
        canRegister: false,
        reason: 'You are already registered for this tournament',
      };
    }

    // Check if registration is open (deadline not passed)
    const now = new Date();
    if (tournament.registrationDeadline <= now) {
      return {
        canRegister: false,
        reason: 'Registration deadline has passed',
      };
    }

    if (tournament.status !== TournamentStatus.REGISTRATION_OPEN && 
        tournament.status !== TournamentStatus.UPCOMING) {
      return {
        canRegister: false,
        reason: 'Registration is not open for this tournament',
      };
    }

    // Check if tournament is full - if so, user will be waitlisted
    const isFull = await this.isFull(tournament);
    if (isFull) {
      return { 
        canRegister: true, 
        willBeWaitlisted: true 
      };
    }

    return { canRegister: true, willBeWaitlisted: false };
  }

  static async getUpcomingTournaments(limit: number = 5): Promise<Tournament[]> {
    return prisma.tournament.findMany({
      where: {
        status: {
          in: [TournamentStatus.UPCOMING, TournamentStatus.REGISTRATION_OPEN],
        },
        startDate: {
          gte: new Date(),
        },
      },
      orderBy: {
        startDate: 'asc',
      },
      take: limit,
    });
  }

  static async getTournamentsByMap(map: string): Promise<Tournament[]> {
    return prisma.tournament.findMany({
      where: { map },
      orderBy: {
        startDate: 'desc',
      },
    });
  }

  static async delete(id: string): Promise<Tournament> {
    return prisma.tournament.delete({
      where: { id },
    });
  }
}
