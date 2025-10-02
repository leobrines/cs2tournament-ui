import { prisma } from './db';
import { User, Registration, Tournament } from '@prisma/client';

export interface UserWithRegistrations extends User {
  registrations: (Registration & {
    tournament: Tournament;
  })[];
}

export class UserService {
  static async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { id },
    });
  }

  static async findBySteamId(steamId: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { steamId },
    });
  }

  static async create(data: {
    steamId: string;
    displayName: string;
    avatarUrl?: string;
    email?: string;
  }): Promise<User> {
    return prisma.user.create({
      data: {
        steamId: data.steamId,
        displayName: data.displayName,
        avatarUrl: data.avatarUrl,
        email: data.email,
        isActive: true,
      },
    });
  }

  static async update(id: string, data: Partial<User>): Promise<User> {
    return prisma.user.update({
      where: { id },
      data,
    });
  }

  static async updateLastLogin(id: string): Promise<User> {
    return prisma.user.update({
      where: { id },
      data: { lastLogin: new Date() },
    });
  }

  static async getUserRegistrations(
    userId: string,
    status?: string
  ): Promise<UserWithRegistrations | null> {
    const whereClause: any = { userId };
    if (status) {
      whereClause.status = status;
    }

    return prisma.user.findUnique({
      where: { id: userId },
      include: {
        registrations: {
          where: whereClause,
          include: {
            tournament: true,
          },
          orderBy: {
            registrationDate: 'desc',
          },
        },
      },
    });
  }

  static async getUserRegistrationCount(userId: string): Promise<number> {
    return prisma.registration.count({
      where: {
        userId,
        status: {
          in: ['CONFIRMED', 'CHECKED_IN'],
        },
      },
    });
  }

  static async isUserRegisteredForTournament(
    userId: string,
    tournamentId: string
  ): Promise<boolean> {
    const registration = await prisma.registration.findUnique({
      where: {
        userId_tournamentId: {
          userId,
          tournamentId,
        },
      },
    });

    return !!registration;
  }

  static async getUserRegistrationForTournament(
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
}
