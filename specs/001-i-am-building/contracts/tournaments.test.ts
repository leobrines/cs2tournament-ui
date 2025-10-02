import { describe, it, expect } from '@jest/globals';

describe('Tournaments API Contracts', () => {
  describe('GET /api/tournaments', () => {
    it('should return list of tournaments', async () => {
      const response = await fetch('/api/tournaments');
      
      expect(response.status).toBe(200);
      
      const data = await response.json();
      expect(data).toHaveProperty('tournaments');
      expect(data).toHaveProperty('total');
      expect(data).toHaveProperty('limit');
      expect(data).toHaveProperty('offset');
      expect(Array.isArray(data.tournaments)).toBe(true);
    });

    it('should filter tournaments by status', async () => {
      const response = await fetch('/api/tournaments?status=REGISTRATION_OPEN');
      
      expect(response.status).toBe(200);
      
      const data = await response.json();
      expect(data.tournaments.every((t: any) => t.status === 'REGISTRATION_OPEN')).toBe(true);
    });

    it('should respect pagination parameters', async () => {
      const response = await fetch('/api/tournaments?limit=5&offset=10');
      
      expect(response.status).toBe(200);
      
      const data = await response.json();
      expect(data.limit).toBe(5);
      expect(data.offset).toBe(10);
      expect(data.tournaments.length).toBeLessThanOrEqual(5);
    });
  });

  describe('GET /api/tournaments/{id}', () => {
    it('should return tournament details', async () => {
      const tournamentId = 'mock_tournament_id';
      const response = await fetch(`/api/tournaments/${tournamentId}`);
      
      expect(response.status).toBe(200);
      
      const data = await response.json();
      expect(data).toHaveProperty('tournament');
      expect(data).toHaveProperty('registrations');
      expect(data).toHaveProperty('canRegister');
      expect(data).toHaveProperty('isRegistered');
      expect(data.tournament).toHaveProperty('id');
      expect(data.tournament).toHaveProperty('name');
      expect(data.tournament).toHaveProperty('map');
      expect(data.tournament).toHaveProperty('status');
      expect(Array.isArray(data.registrations)).toBe(true);
      expect(typeof data.canRegister).toBe('boolean');
      expect(typeof data.isRegistered).toBe('boolean');
    });

    it('should return 404 for non-existent tournament', async () => {
      const response = await fetch('/api/tournaments/non_existent_id');
      
      expect(response.status).toBe(404);
      
      const data = await response.json();
      expect(data).toHaveProperty('error');
    });
  });

  describe('POST /api/tournaments/{id}/register', () => {
    it('should register user for tournament', async () => {
      const tournamentId = 'mock_tournament_id';
      const mockToken = 'mock_jwt_token';
      
      const response = await fetch(`/api/tournaments/${tournamentId}/register`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${mockToken}`
        }
      });
      
      expect(response.status).toBe(201);
      
      const data = await response.json();
      expect(data).toHaveProperty('registration');
      expect(data).toHaveProperty('message');
      expect(data.registration).toHaveProperty('id');
      expect(data.registration).toHaveProperty('userId');
      expect(data.registration).toHaveProperty('tournamentId');
      expect(data.registration).toHaveProperty('status');
    });

    it('should return 401 for unauthenticated registration', async () => {
      const tournamentId = 'mock_tournament_id';
      
      const response = await fetch(`/api/tournaments/${tournamentId}/register`, {
        method: 'POST'
      });
      
      expect(response.status).toBe(401);
    });

    it('should return 409 for already registered user', async () => {
      const tournamentId = 'mock_tournament_id';
      const mockToken = 'mock_jwt_token';
      
      // First registration
      await fetch(`/api/tournaments/${tournamentId}/register`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${mockToken}`
        }
      });
      
      // Second registration should fail
      const response = await fetch(`/api/tournaments/${tournamentId}/register`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${mockToken}`
        }
      });
      
      expect(response.status).toBe(409);
    });

    it('should return 400 for full tournament', async () => {
      const tournamentId = 'full_tournament_id';
      const mockToken = 'mock_jwt_token';
      
      const response = await fetch(`/api/tournaments/${tournamentId}/register`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${mockToken}`
        }
      });
      
      expect(response.status).toBe(400);
    });
  });

  describe('DELETE /api/tournaments/{id}/unregister', () => {
    it('should unregister user from tournament', async () => {
      const tournamentId = 'mock_tournament_id';
      const mockToken = 'mock_jwt_token';
      
      const response = await fetch(`/api/tournaments/${tournamentId}/unregister`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${mockToken}`
        }
      });
      
      expect(response.status).toBe(200);
    });

    it('should return 401 for unauthenticated unregistration', async () => {
      const tournamentId = 'mock_tournament_id';
      
      const response = await fetch(`/api/tournaments/${tournamentId}/unregister`, {
        method: 'DELETE'
      });
      
      expect(response.status).toBe(401);
    });

    it('should return 404 for non-existent registration', async () => {
      const tournamentId = 'mock_tournament_id';
      const mockToken = 'mock_jwt_token';
      
      const response = await fetch(`/api/tournaments/${tournamentId}/unregister`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${mockToken}`
        }
      });
      
      expect(response.status).toBe(404);
    });
  });
});
