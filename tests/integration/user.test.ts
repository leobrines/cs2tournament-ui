import { describe, it, expect, beforeAll, afterAll } from '@jest/globals';

describe('User Dashboard Integration', () => {
  let testUser: any;
  let authToken: string;

  beforeAll(async () => {
    // Setup test user
    testUser = {
      id: 'test-user-id',
      steamId: '76561198000000000',
      displayName: 'TestUser',
      avatarUrl: 'https://avatars.steamstatic.com/test-avatar.jpg',
    };
    
    authToken = 'mock-jwt-token';
  });

  afterAll(async () => {
    // Cleanup test data
  });

  describe('User Dashboard Functionality', () => {
    it('should display user profile information', async () => {
      const sessionResponse = await fetch('/api/auth/session', {
        headers: {
          'Authorization': `Bearer ${authToken}`,
        },
      });
      
      expect(sessionResponse.status).toBe(200);
      
      const sessionData = await sessionResponse.json();
      expect(sessionData.user).toMatchObject({
        id: testUser.id,
        steamId: testUser.steamId,
        displayName: testUser.displayName,
        avatarUrl: testUser.avatarUrl,
      });
      expect(sessionData.isAuthenticated).toBe(true);
    });

    it('should display user registrations', async () => {
      const registrationsResponse = await fetch('/api/user/registrations', {
        headers: {
          'Authorization': `Bearer ${authToken}`,
        },
      });
      
      expect(registrationsResponse.status).toBe(200);
      
      const registrationsData = await registrationsResponse.json();
      expect(registrationsData).toHaveProperty('registrations');
      expect(registrationsData).toHaveProperty('total');
      expect(Array.isArray(registrationsData.registrations)).toBe(true);
    });

    it('should filter registrations by status', async () => {
      const confirmedRegistrationsResponse = await fetch('/api/user/registrations?status=CONFIRMED', {
        headers: {
          'Authorization': `Bearer ${authToken}`,
        },
      });
      
      expect(confirmedRegistrationsResponse.status).toBe(200);
      
      const confirmedData = await confirmedRegistrationsResponse.json();
      expect(confirmedData.registrations.every((r: any) => r.status === 'CONFIRMED')).toBe(true);

      const pendingRegistrationsResponse = await fetch('/api/user/registrations?status=PENDING', {
        headers: {
          'Authorization': `Bearer ${authToken}`,
        },
      });
      
      expect(pendingRegistrationsResponse.status).toBe(200);
      
      const pendingData = await pendingRegistrationsResponse.json();
      expect(pendingData.registrations.every((r: any) => r.status === 'PENDING')).toBe(true);
    });

    it('should display registration details with tournament information', async () => {
      const registrationsResponse = await fetch('/api/user/registrations', {
        headers: {
          'Authorization': `Bearer ${authToken}`,
        },
      });
      
      expect(registrationsResponse.status).toBe(200);
      
      const registrationsData = await registrationsResponse.json();
      
      if (registrationsData.registrations.length > 0) {
        const registration = registrationsData.registrations[0];
        
        // Check registration fields
        expect(registration).toHaveProperty('id');
        expect(registration).toHaveProperty('userId', testUser.id);
        expect(registration).toHaveProperty('tournamentId');
        expect(registration).toHaveProperty('status');
        expect(registration).toHaveProperty('registrationDate');
        
        // Check tournament information
        expect(registration).toHaveProperty('tournament');
        expect(registration.tournament).toHaveProperty('id');
        expect(registration.tournament).toHaveProperty('name');
        expect(registration.tournament).toHaveProperty('map');
        expect(registration.tournament).toHaveProperty('startDate');
        expect(registration.tournament).toHaveProperty('status');
      }
    });

    it('should handle empty registrations gracefully', async () => {
      const newUserToken = 'new-user-token';
      
      const registrationsResponse = await fetch('/api/user/registrations', {
        headers: {
          'Authorization': `Bearer ${newUserToken}`,
        },
      });
      
      expect(registrationsResponse.status).toBe(200);
      
      const registrationsData = await registrationsResponse.json();
      expect(registrationsData.registrations).toEqual([]);
      expect(registrationsData.total).toBe(0);
    });

    it('should require authentication for user data', async () => {
      const unauthenticatedResponse = await fetch('/api/user/registrations');
      
      expect(unauthenticatedResponse.status).toBe(401);
      
      const errorData = await unauthenticatedResponse.json();
      expect(errorData).toHaveProperty('error');
      expect(errorData.error).toContain('unauthorized');
    });
  });
});
