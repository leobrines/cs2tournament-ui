import { describe, it, expect } from '@jest/globals';

describe('User API Contracts', () => {
  describe('GET /api/user/registrations', () => {
    it('should return user registrations for authenticated user', async () => {
      const mockToken = 'mock_jwt_token';
      
      const response = await fetch('/api/user/registrations', {
        headers: {
          'Authorization': `Bearer ${mockToken}`
        }
      });
      
      expect(response.status).toBe(200);
      
      const data = await response.json();
      expect(data).toHaveProperty('registrations');
      expect(data).toHaveProperty('total');
      expect(Array.isArray(data.registrations)).toBe(true);
      
      // Each registration should have required fields
      data.registrations.forEach((registration: any) => {
        expect(registration).toHaveProperty('id');
        expect(registration).toHaveProperty('userId');
        expect(registration).toHaveProperty('tournamentId');
        expect(registration).toHaveProperty('status');
        expect(registration).toHaveProperty('registrationDate');
        expect(registration).toHaveProperty('tournament');
        expect(registration.tournament).toHaveProperty('name');
        expect(registration.tournament).toHaveProperty('map');
        expect(registration.tournament).toHaveProperty('startDate');
      });
    });

    it('should filter registrations by status', async () => {
      const mockToken = 'mock_jwt_token';
      
      const response = await fetch('/api/user/registrations?status=CONFIRMED', {
        headers: {
          'Authorization': `Bearer ${mockToken}`
        }
      });
      
      expect(response.status).toBe(200);
      
      const data = await response.json();
      expect(data.registrations.every((r: any) => r.status === 'CONFIRMED')).toBe(true);
    });

    it('should return 401 for unauthenticated request', async () => {
      const response = await fetch('/api/user/registrations');
      
      expect(response.status).toBe(401);
      
      const data = await response.json();
      expect(data).toHaveProperty('error');
    });

    it('should return empty array for user with no registrations', async () => {
      const mockToken = 'new_user_token';
      
      const response = await fetch('/api/user/registrations', {
        headers: {
          'Authorization': `Bearer ${mockToken}`
        }
      });
      
      expect(response.status).toBe(200);
      
      const data = await response.json();
      expect(data.registrations).toEqual([]);
      expect(data.total).toBe(0);
    });
  });
});
