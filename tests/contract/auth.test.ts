import { describe, it, expect } from '@jest/globals';

describe('Authentication API Contracts', () => {
  describe('POST /api/auth/steam', () => {
    it('should redirect to Steam OpenID when initiating authentication', async () => {
      const response = await fetch('/api/auth/steam');
      
      expect(response.status).toBe(302);
      expect(response.headers.get('location')).toMatch(/steamcommunity\.com\/openid\/login/);
    });
  });

  describe('GET /api/auth/callback/steam', () => {
    it('should handle successful Steam authentication callback', async () => {
      const mockCode = 'mock_steam_code';
      const mockState = 'mock_state';
      
      const response = await fetch(`/api/auth/callback/steam?code=${mockCode}&state=${mockState}`);
      
      expect(response.status).toBe(200);
      
      const data = await response.json();
      expect(data).toHaveProperty('user');
      expect(data).toHaveProperty('session');
      expect(data.user).toHaveProperty('steamId');
      expect(data.user).toHaveProperty('displayName');
      expect(data.session).toHaveProperty('token');
      expect(data.session).toHaveProperty('expiresAt');
    });

    it('should return 400 for invalid authentication callback', async () => {
      const response = await fetch('/api/auth/callback/steam?code=invalid&state=invalid');
      
      expect(response.status).toBe(400);
      
      const data = await response.json();
      expect(data).toHaveProperty('error');
      expect(data).toHaveProperty('message');
    });
  });

  describe('GET /api/auth/session', () => {
    it('should return session information for authenticated user', async () => {
      const mockToken = 'mock_jwt_token';
      
      const response = await fetch('/api/auth/session', {
        headers: {
          'Authorization': `Bearer ${mockToken}`
        }
      });
      
      expect(response.status).toBe(200);
      
      const data = await response.json();
      expect(data).toHaveProperty('user');
      expect(data).toHaveProperty('isAuthenticated');
      expect(data.isAuthenticated).toBe(true);
      expect(data.user).toHaveProperty('id');
      expect(data.user).toHaveProperty('steamId');
      expect(data.user).toHaveProperty('displayName');
    });

    it('should return 401 for unauthenticated request', async () => {
      const response = await fetch('/api/auth/session');
      
      expect(response.status).toBe(401);
      
      const data = await response.json();
      expect(data).toHaveProperty('error');
    });
  });

  describe('POST /api/auth/logout', () => {
    it('should logout authenticated user', async () => {
      const mockToken = 'mock_jwt_token';
      
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${mockToken}`
        }
      });
      
      expect(response.status).toBe(200);
    });

    it('should return 401 for unauthenticated logout request', async () => {
      const response = await fetch('/api/auth/logout', {
        method: 'POST'
      });
      
      expect(response.status).toBe(401);
    });
  });
});
