import { prisma } from './db';
import { Registration, RegistrationStatus, Prisma } from '@prisma/client';
import { TournamentService } from './tournament-service';

export interface RegistrationWithDetails extends Registration {
  user: {
    id: string;
    displayName: string;
    avatarUrl: string | null;
  };
  tournament: {
    id: string;
    name: string;
    map: string;
    startDate: Date;
    status: string;
  };
}

export class RegistrationService {
  static async create(
    userId: string,
    tournamentId: string
  ): Promise<Registration> {
    // Check if user is already registered
    const existingRegistration = await prisma.registration.findUnique({
      where: {
        userId_tournamentId: {
          userId,
          tournamentId,
        },
      },
    });

    if (existingRegistration) {
      throw new Error('User is already registered for this tournament');
    }

    // Get tournament details
    const tournament = await prisma.tournament.findUnique({
      where: { id: tournamentId },
    });

    if (!tournament) {
      throw new Error('Tournament not found');
    }

    // Check if registration is allowed
    const canRegister = await TournamentService.canUserRegister(tournament, userId);
    if (!canRegister.canRegister) {
      throw new Error(canRegister.reason || 'Registration not allowed');
    }

    // Determine registration status based on tournament capacity
    const registrationStatus = canRegister.willBeWaitlisted 
      ? RegistrationStatus.WAITLISTED 
      : RegistrationStatus.CONFIRMED;

    // Create registration
    const registration = await prisma.registration.create({
      data: {
        userId,
        tournamentId,
        status: registrationStatus,
      },
    });

    // Update tournament player count and waitlist count
    await TournamentService.updatePlayerCount(tournamentId);

    return registration;
  }

  static async findById(id: string): Promise<Registration | null> {
    return prisma.registration.findUnique({
      where: { id },
    });
  }

  static async findByUserAndTournament(
    userId: string,
    tournamentId: string
  ): Promise<Registration | null> {
    return prisma.registration.findUnique({
      where: {
        userId_tournamentId: {
          userId,
          tournamentId,
        },
      },
    });
  }

  static async findByUser(
    userId: string,
    status?: RegistrationStatus
  ): Promise<RegistrationWithDetails[]> {
    const whereClause: Prisma.RegistrationWhereInput = { userId };
    if (status) {
      whereClause.status = status;
    }

    return prisma.registration.findMany({
      where: whereClause,
      include: {
        user: {
          select: {
            id: true,
            displayName: true,
            avatarUrl: true,
          },
        },
        tournament: {
          select: {
            id: true,
            name: true,
            map: true,
            startDate: true,
            status: true,
          },
        },
      },
      orderBy: {
        registrationDate: 'desc',
      },
    });
  }

  static async findByTournament(tournamentId: string): Promise<RegistrationWithDetails[]> {
    return prisma.registration.findMany({
      where: { tournamentId },
      include: {
        user: {
          select: {
            id: true,
            displayName: true,
            avatarUrl: true,
          },
        },
        tournament: {
          select: {
            id: true,
            name: true,
            map: true,
            startDate: true,
            status: true,
          },
        },
      },
      orderBy: {
        registrationDate: 'asc',
      },
    });
  }

  static async updateStatus(
    id: string,
    status: RegistrationStatus
  ): Promise<Registration> {
    const updateData: Prisma.RegistrationUpdateInput = { status };
    
    // Set checkin date if status is CHECKED_IN
    if (status === RegistrationStatus.CHECKED_IN) {
      updateData.checkinDate = new Date();
    }

    return prisma.registration.update({
      where: { id },
      data: updateData,
    });
  }

  static async cancel(userId: string, tournamentId: string): Promise<Registration> {
    const registration = await prisma.registration.findUnique({
      where: {
        userId_tournamentId: {
          userId,
          tournamentId,
        },
      },
    });

    if (!registration) {
      throw new Error('Registration not found');
    }

    if (registration.status === RegistrationStatus.CHECKED_IN) {
      throw new Error('Cannot cancel registration after check-in');
    }

    // Update registration status
    const updatedRegistration = await prisma.registration.update({
      where: { id: registration.id },
      data: { status: RegistrationStatus.CANCELLED },
    });

    // Update tournament player count
    await TournamentService.updatePlayerCount(tournamentId);

    return updatedRegistration;
  }

  static async delete(id: string): Promise<Registration> {
    return prisma.registration.delete({
      where: { id },
    });
  }

  static async getUserRegistrationCount(
    userId: string,
    status?: RegistrationStatus
  ): Promise<number> {
    const whereClause: Prisma.RegistrationWhereInput = { userId };
    if (status) {
      whereClause.status = status;
    }

    return prisma.registration.count({
      where: whereClause,
    });
  }

  static async getTournamentRegistrationCount(
    tournamentId: string,
    status?: RegistrationStatus
  ): Promise<number> {
    const whereClause: Prisma.RegistrationWhereInput = { tournamentId };
    if (status) {
      whereClause.status = status;
    }

    return prisma.registration.count({
      where: whereClause,
    });
  }

  static async getConfirmedRegistrations(tournamentId: string): Promise<RegistrationWithDetails[]> {
    return this.findByTournament(tournamentId).then(registrations =>
      registrations.filter(reg => 
        reg.status === RegistrationStatus.CONFIRMED || 
        reg.status === RegistrationStatus.CHECKED_IN
      )
    );
  }

  static async checkIn(userId: string, tournamentId: string): Promise<Registration> {
    const registration = await prisma.registration.findUnique({
      where: {
        userId_tournamentId: {
          userId,
          tournamentId,
        },
      },
    });

    if (!registration) {
      throw new Error('Registration not found');
    }

    if (registration.status !== RegistrationStatus.CONFIRMED) {
      throw new Error('Only confirmed registrations can be checked in');
    }

    // Check if we're in the check-in period
    const tournament = await prisma.tournament.findUnique({
      where: { id: tournamentId },
    });

    if (!tournament) {
      throw new Error('Tournament not found');
    }

    const now = new Date();
    if (now < tournament.checkinDate) {
      throw new Error('Check-in period has not started yet');
    }

    if (now > tournament.startDate) {
      throw new Error('Check-in period has ended');
    }

    return this.updateStatus(registration.id, RegistrationStatus.CHECKED_IN);
  }
}
