# Data Model: CS2 Tournament Platform

**Date**: 2024-10-02  
**Feature**: CS2 Tournament Platform  
**Database**: PostgreSQL with Prisma ORM

## Entity Definitions

### User Entity
Represents a platform user authenticated via Steam.

```typescript
model User {
  id            String    @id @default(cuid())
  steamId       String    @unique
  displayName   String
  avatarUrl     String?
  email         String?   // Optional, from Steam profile
  registrationDate DateTime @default(now())
  lastLogin     DateTime?
  isActive      Boolean   @default(true)
  
  // Relationships
  registrations Registration[]
  
  @@map("users")
}
```

**Validation Rules**:
- `steamId` must be unique and non-empty
- `displayName` must be non-empty and max 100 characters
- `avatarUrl` must be valid URL format if provided
- `email` must be valid email format if provided

**State Transitions**:
- New user: `isActive: true`, `lastLogin: null`
- Active user: `isActive: true`, `lastLogin: updated on each login`
- Inactive user: `isActive: false` (soft delete)

### Tournament Entity
Represents a 1v1 CS2 tournament.

```typescript
model Tournament {
  id                String    @id @default(cuid())
  name              String
  description       String?
  map               String
  maxPlayers        Int       @default(2) // Always 2 for 1v1
  currentPlayers    Int       @default(0)
  status            TournamentStatus @default(UPCOMING)
  registrationDeadline DateTime
  checkinDate       DateTime
  startDate         DateTime
  createdDate       DateTime  @default(now())
  updatedDate       DateTime  @updatedAt
  
  // Relationships
  registrations     Registration[]
  
  @@map("tournaments")
}

enum TournamentStatus {
  UPCOMING
  REGISTRATION_OPEN
  FULL
  IN_PROGRESS
  COMPLETED
  CANCELLED
}
```

**Validation Rules**:
- `name` must be non-empty and max 200 characters
- `description` max 1000 characters if provided
- `map` must be valid CS2 map name
- `maxPlayers` must be 2 (1v1 only)
- `currentPlayers` must be >= 0 and <= maxPlayers
- `registrationDeadline` must be before `checkinDate`
- `checkinDate` must be before `startDate`
- `startDate` must be in the future when created

**State Transitions**:
- `UPCOMING` → `REGISTRATION_OPEN` (when registration period begins)
- `REGISTRATION_OPEN` → `FULL` (when max players reached)
- `REGISTRATION_OPEN` → `IN_PROGRESS` (when check-in period ends)
- `FULL` → `IN_PROGRESS` (when check-in period ends)
- `IN_PROGRESS` → `COMPLETED` (when tournament ends)
- Any status → `CANCELLED` (admin action)

### Registration Entity
Represents a user's registration for a tournament.

```typescript
model Registration {
  id            String    @id @default(cuid())
  userId        String
  tournamentId  String
  status        RegistrationStatus @default(PENDING)
  registrationDate DateTime @default(now())
  checkinDate   DateTime?
  
  // Relationships
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  tournament    Tournament @relation(fields: [tournamentId], references: [id], onDelete: Cascade)
  
  @@unique([userId, tournamentId])
  @@map("registrations")
}

enum RegistrationStatus {
  PENDING
  CONFIRMED
  CHECKED_IN
  CANCELLED
  NO_SHOW
}
```

**Validation Rules**:
- `userId` and `tournamentId` combination must be unique
- `checkinDate` can only be set when status is `CHECKED_IN`
- Registration must be created before tournament registration deadline

**State Transitions**:
- `PENDING` → `CONFIRMED` (automatic when registration is successful)
- `CONFIRMED` → `CHECKED_IN` (during check-in period)
- `CONFIRMED` → `CANCELLED` (user cancels before check-in)
- `CHECKED_IN` → `NO_SHOW` (user doesn't show up for tournament)

## Database Indexes

### Performance Indexes
```sql
-- User lookups
CREATE INDEX idx_users_steam_id ON users(steam_id);
CREATE INDEX idx_users_last_login ON users(last_login);

-- Tournament queries
CREATE INDEX idx_tournaments_status ON tournaments(status);
CREATE INDEX idx_tournaments_start_date ON tournaments(start_date);
CREATE INDEX idx_tournaments_registration_deadline ON tournaments(registration_deadline);

-- Registration queries
CREATE INDEX idx_registrations_user_id ON registrations(user_id);
CREATE INDEX idx_registrations_tournament_id ON registrations(tournament_id);
CREATE INDEX idx_registrations_status ON registrations(status);
```

### Composite Indexes
```sql
-- User's tournament registrations
CREATE INDEX idx_registrations_user_status ON registrations(user_id, status);

-- Tournament registration counts
CREATE INDEX idx_registrations_tournament_status ON registrations(tournament_id, status);
```

## Data Relationships

### One-to-Many Relationships
- User → Registrations (one user can have many registrations)
- Tournament → Registrations (one tournament can have many registrations)

### Many-to-One Relationships
- Registration → User (many registrations belong to one user)
- Registration → Tournament (many registrations belong to one tournament)

## Business Rules

### Tournament Capacity
- Maximum 2 players per tournament (1v1 only)
- Registration closes when `currentPlayers` reaches `maxPlayers`
- Registration closes at `registrationDeadline`

### Registration Rules
- Users can only register once per tournament
- Users cannot register for tournaments that are full
- Users cannot register after registration deadline
- Users can cancel registration before check-in period

### Data Integrity
- Cascade delete: When user is deleted, all their registrations are deleted
- Cascade delete: When tournament is deleted, all registrations are deleted
- Soft delete: Users are marked as inactive rather than deleted

## Prisma Schema

```prisma
// This is the complete Prisma schema for the application
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(cuid())
  steamId       String    @unique
  displayName   String
  avatarUrl     String?
  email         String?
  registrationDate DateTime @default(now())
  lastLogin     DateTime?
  isActive      Boolean   @default(true)
  
  registrations Registration[]
  
  @@map("users")
}

model Tournament {
  id                String    @id @default(cuid())
  name              String
  description       String?
  map               String
  maxPlayers        Int       @default(2)
  currentPlayers    Int       @default(0)
  status            TournamentStatus @default(UPCOMING)
  registrationDeadline DateTime
  checkinDate       DateTime
  startDate         DateTime
  createdDate       DateTime  @default(now())
  updatedDate       DateTime  @updatedAt
  
  registrations     Registration[]
  
  @@map("tournaments")
}

model Registration {
  id            String    @id @default(cuid())
  userId        String
  tournamentId  String
  status        RegistrationStatus @default(PENDING)
  registrationDate DateTime @default(now())
  checkinDate   DateTime?
  
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  tournament    Tournament @relation(fields: [tournamentId], references: [id], onDelete: Cascade)
  
  @@unique([userId, tournamentId])
  @@map("registrations")
}

enum TournamentStatus {
  UPCOMING
  REGISTRATION_OPEN
  FULL
  IN_PROGRESS
  COMPLETED
  CANCELLED
}

enum RegistrationStatus {
  PENDING
  CONFIRMED
  CHECKED_IN
  CANCELLED
  NO_SHOW
}
```

## Mock Data Strategy

For development and testing, the following mock data will be created:

### Mock Users (5 users)
- Different Steam profiles with various display names
- Mix of active and recently active users
- Different avatar URLs

### Mock Tournaments (10 tournaments)
- Various CS2 maps (Dust2, Mirage, Inferno, etc.)
- Different statuses (upcoming, registration open, full, in progress)
- Realistic date ranges for registration and start dates
- Mix of 1v1 and 2v2 tournaments (though only 1v1 will be used)

### Mock Registrations (15 registrations)
- Users registered for various tournaments
- Different registration statuses
- Realistic registration dates
