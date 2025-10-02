import { PrismaClient, TournamentStatus, RegistrationStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create mock users
  const users = await Promise.all([
    prisma.user.upsert({
      where: { steamId: '76561198000000000' },
      update: {},
      create: {
        steamId: '76561198000000000',
        displayName: 'ProGamer123',
        avatarUrl: 'https://avatars.steamstatic.com/avatar1.jpg',
        email: 'progamer@example.com',
        lastLogin: new Date(),
        isActive: true,
      },
    }),
    prisma.user.upsert({
      where: { steamId: '76561198000000001' },
      update: {},
      create: {
        steamId: '76561198000000001',
        displayName: 'CS2Master',
        avatarUrl: 'https://avatars.steamstatic.com/avatar2.jpg',
        email: 'cs2master@example.com',
        lastLogin: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
        isActive: true,
      },
    }),
    prisma.user.upsert({
      where: { steamId: '76561198000000002' },
      update: {},
      create: {
        steamId: '76561198000000002',
        displayName: 'TournamentKing',
        avatarUrl: 'https://avatars.steamstatic.com/avatar3.jpg',
        lastLogin: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
        isActive: true,
      },
    }),
    prisma.user.upsert({
      where: { steamId: '76561198000000003' },
      update: {},
      create: {
        steamId: '76561198000000003',
        displayName: 'SteamWarrior',
        avatarUrl: 'https://avatars.steamstatic.com/avatar4.jpg',
        lastLogin: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 1 month ago
        isActive: true,
      },
    }),
    prisma.user.upsert({
      where: { steamId: '76561198000000004' },
      update: {},
      create: {
        steamId: '76561198000000004',
        displayName: 'InactivePlayer',
        avatarUrl: 'https://avatars.steamstatic.com/avatar5.jpg',
        lastLogin: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), // 3 months ago
        isActive: false,
      },
    }),
  ]);

  console.log(`✅ Created ${users.length} users`);

  // Create mock tournaments
  const now = new Date();
  const tournaments = await Promise.all([
    prisma.tournament.create({
      data: {
        name: 'Dust2 Championship',
        description: 'The ultimate 1v1 tournament on the classic Dust2 map',
        map: 'Dust2',
        maxPlayers: 2,
        currentPlayers: 0,
        status: TournamentStatus.UPCOMING,
        registrationDeadline: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        checkinDate: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000), // 7 days + 1 hour
        startDate: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000), // 7 days + 2 hours
      },
    }),
    prisma.tournament.create({
      data: {
        name: 'Mirage Masters',
        description: 'Test your skills on Mirage in this intense 1v1 competition',
        map: 'Mirage',
        maxPlayers: 2,
        currentPlayers: 1,
        status: TournamentStatus.REGISTRATION_OPEN,
        registrationDeadline: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        checkinDate: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000), // 3 days + 1 hour
        startDate: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000), // 3 days + 2 hours
      },
    }),
    prisma.tournament.create({
      data: {
        name: 'Inferno Inferno',
        description: 'Battle it out on the fiery Inferno map',
        map: 'Inferno',
        maxPlayers: 2,
        currentPlayers: 2,
        status: TournamentStatus.FULL,
        registrationDeadline: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
        checkinDate: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000), // 1 day + 1 hour
        startDate: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000), // 1 day + 2 hours
      },
    }),
    prisma.tournament.create({
      data: {
        name: 'Cache Clash',
        description: 'Fast-paced action on the Cache map',
        map: 'Cache',
        maxPlayers: 2,
        currentPlayers: 1,
        status: TournamentStatus.IN_PROGRESS,
        registrationDeadline: new Date(now.getTime() - 1 * 60 * 60 * 1000), // 1 hour ago
        checkinDate: new Date(now.getTime() - 30 * 60 * 1000), // 30 minutes ago
        startDate: new Date(now.getTime() - 15 * 60 * 1000), // 15 minutes ago
      },
    }),
    prisma.tournament.create({
      data: {
        name: 'Overpass Overdrive',
        description: 'Strategic gameplay on the Overpass map',
        map: 'Overpass',
        maxPlayers: 2,
        currentPlayers: 2,
        status: TournamentStatus.COMPLETED,
        registrationDeadline: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        checkinDate: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000), // 2 days ago + 1 hour
        startDate: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000), // 2 days ago + 2 hours
      },
    }),
    prisma.tournament.create({
      data: {
        name: 'Ancient Arena',
        description: 'New map, new challenges in this Ancient tournament',
        map: 'Ancient',
        maxPlayers: 2,
        currentPlayers: 0,
        status: TournamentStatus.UPCOMING,
        registrationDeadline: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        checkinDate: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000), // 14 days + 1 hour
        startDate: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000), // 14 days + 2 hours
      },
    }),
    prisma.tournament.create({
      data: {
        name: 'Nuke Nightmare',
        description: 'The most challenging map in CS2',
        map: 'Nuke',
        maxPlayers: 2,
        currentPlayers: 0,
        status: TournamentStatus.REGISTRATION_OPEN,
        registrationDeadline: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        checkinDate: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000), // 5 days + 1 hour
        startDate: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000), // 5 days + 2 hours
      },
    }),
    prisma.tournament.create({
      data: {
        name: 'Vertigo Victory',
        description: 'Vertical combat on the Vertigo map',
        map: 'Vertigo',
        maxPlayers: 2,
        currentPlayers: 1,
        status: TournamentStatus.REGISTRATION_OPEN,
        registrationDeadline: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
        checkinDate: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000), // 2 days + 1 hour
        startDate: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000), // 2 days + 2 hours
      },
    }),
    prisma.tournament.create({
      data: {
        name: 'Train Tournament',
        description: 'All aboard the Train for this tournament',
        map: 'Train',
        maxPlayers: 2,
        currentPlayers: 0,
        status: TournamentStatus.CANCELLED,
        registrationDeadline: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
        checkinDate: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000), // 1 day + 1 hour
        startDate: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000), // 1 day + 2 hours
      },
    }),
    prisma.tournament.create({
      data: {
        name: 'Cobblestone Classic',
        description: 'The classic Cobblestone map tournament',
        map: 'Cobblestone',
        maxPlayers: 2,
        currentPlayers: 0,
        status: TournamentStatus.UPCOMING,
        registrationDeadline: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
        checkinDate: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000), // 10 days + 1 hour
        startDate: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000), // 10 days + 2 hours
      },
    }),
  ]);

  console.log(`✅ Created ${tournaments.length} tournaments`);

  // Create mock registrations
  const registrations = await Promise.all([
    prisma.registration.create({
      data: {
        userId: users[0].id,
        tournamentId: tournaments[1].id, // Mirage Masters
        status: RegistrationStatus.CONFIRMED,
        registrationDate: new Date(now.getTime() - 2 * 60 * 60 * 1000), // 2 hours ago
      },
    }),
    prisma.registration.create({
      data: {
        userId: users[1].id,
        tournamentId: tournaments[1].id, // Mirage Masters
        status: RegistrationStatus.CONFIRMED,
        registrationDate: new Date(now.getTime() - 1 * 60 * 60 * 1000), // 1 hour ago
      },
    }),
    prisma.registration.create({
      data: {
        userId: users[0].id,
        tournamentId: tournaments[2].id, // Inferno Inferno
        status: RegistrationStatus.CONFIRMED,
        registrationDate: new Date(now.getTime() - 3 * 60 * 60 * 1000), // 3 hours ago
      },
    }),
    prisma.registration.create({
      data: {
        userId: users[1].id,
        tournamentId: tournaments[2].id, // Inferno Inferno
        status: RegistrationStatus.CONFIRMED,
        registrationDate: new Date(now.getTime() - 2.5 * 60 * 60 * 1000), // 2.5 hours ago
      },
    }),
    prisma.registration.create({
      data: {
        userId: users[2].id,
        tournamentId: tournaments[3].id, // Cache Clash
        status: RegistrationStatus.CHECKED_IN,
        registrationDate: new Date(now.getTime() - 2 * 60 * 60 * 1000), // 2 hours ago
        checkinDate: new Date(now.getTime() - 30 * 60 * 1000), // 30 minutes ago
      },
    }),
    prisma.registration.create({
      data: {
        userId: users[3].id,
        tournamentId: tournaments[3].id, // Cache Clash
        status: RegistrationStatus.CHECKED_IN,
        registrationDate: new Date(now.getTime() - 1.5 * 60 * 60 * 1000), // 1.5 hours ago
        checkinDate: new Date(now.getTime() - 25 * 60 * 1000), // 25 minutes ago
      },
    }),
    prisma.registration.create({
      data: {
        userId: users[0].id,
        tournamentId: tournaments[4].id, // Overpass Overdrive
        status: RegistrationStatus.CONFIRMED,
        registrationDate: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      },
    }),
    prisma.registration.create({
      data: {
        userId: users[1].id,
        tournamentId: tournaments[4].id, // Overpass Overdrive
        status: RegistrationStatus.CONFIRMED,
        registrationDate: new Date(now.getTime() - 2.5 * 24 * 60 * 60 * 1000), // 2.5 days ago
      },
    }),
    prisma.registration.create({
      data: {
        userId: users[2].id,
        tournamentId: tournaments[5].id, // Ancient Arena
        status: RegistrationStatus.PENDING,
        registrationDate: new Date(now.getTime() - 1 * 60 * 60 * 1000), // 1 hour ago
      },
    }),
    prisma.registration.create({
      data: {
        userId: users[3].id,
        tournamentId: tournaments[6].id, // Nuke Nightmare
        status: RegistrationStatus.CONFIRMED,
        registrationDate: new Date(now.getTime() - 30 * 60 * 1000), // 30 minutes ago
      },
    }),
    prisma.registration.create({
      data: {
        userId: users[0].id,
        tournamentId: tournaments[7].id, // Vertigo Victory
        status: RegistrationStatus.CONFIRMED,
        registrationDate: new Date(now.getTime() - 45 * 60 * 1000), // 45 minutes ago
      },
    }),
    prisma.registration.create({
      data: {
        userId: users[1].id,
        tournamentId: tournaments[8].id, // Train Tournament (cancelled)
        status: RegistrationStatus.CANCELLED,
        registrationDate: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      },
    }),
    prisma.registration.create({
      data: {
        userId: users[2].id,
        tournamentId: tournaments[9].id, // Cobblestone Classic
        status: RegistrationStatus.PENDING,
        registrationDate: new Date(now.getTime() - 15 * 60 * 1000), // 15 minutes ago
      },
    }),
    prisma.registration.create({
      data: {
        userId: users[3].id,
        tournamentId: tournaments[0].id, // Dust2 Championship
        status: RegistrationStatus.CONFIRMED,
        registrationDate: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      },
    }),
    prisma.registration.create({
      data: {
        userId: users[0].id,
        tournamentId: tournaments[6].id, // Nuke Nightmare
        status: RegistrationStatus.CONFIRMED,
        registrationDate: new Date(now.getTime() - 20 * 60 * 1000), // 20 minutes ago
      },
    }),
    // Waitlisted registrations for full tournament (Inferno Inferno)
    prisma.registration.create({
      data: {
        userId: users[2].id,
        tournamentId: tournaments[2].id, // Inferno Inferno (already full)
        status: RegistrationStatus.WAITLISTED,
        registrationDate: new Date(now.getTime() - 1 * 60 * 60 * 1000), // 1 hour ago
      },
    }),
    prisma.registration.create({
      data: {
        userId: users[3].id,
        tournamentId: tournaments[2].id, // Inferno Inferno (already full)
        status: RegistrationStatus.WAITLISTED,
        registrationDate: new Date(now.getTime() - 30 * 60 * 1000), // 30 minutes ago
      },
    }),
  ]);

  console.log(`✅ Created ${registrations.length} registrations`);

  // Update tournament currentPlayers counts
  for (const tournament of tournaments) {
    const confirmedRegistrations = await prisma.registration.count({
      where: {
        tournamentId: tournament.id,
        status: {
          in: [RegistrationStatus.CONFIRMED, RegistrationStatus.CHECKED_IN],
        },
      },
    });

    await prisma.tournament.update({
      where: { id: tournament.id },
      data: { currentPlayers: confirmedRegistrations },
    });
  }

  console.log('✅ Updated tournament player counts');

  console.log('🎉 Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
