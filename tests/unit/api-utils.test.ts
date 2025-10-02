import { createApiResponse, createApiError, validateRequiredFields, validatePaginationParams } from '@/lib/api-utils';

describe('API Utils', () => {
  describe('createApiResponse', () => {
    it('should create a successful API response', () => {
      const data = { message: 'Success' };
      const response = createApiResponse(data, 200, 'Operation completed');
      
      expect(response.status).toBe(200);
      expect(response.headers.get('content-type')).toContain('application/json');
    });
  });

  describe('createApiError', () => {
    it('should create an error API response', () => {
      const response = createApiError('Something went wrong', 400, 'VALIDATION_ERROR');
      
      expect(response.status).toBe(400);
      expect(response.headers.get('content-type')).toContain('application/json');
    });
  });

  describe('validateRequiredFields', () => {
    it('should pass validation for all required fields', () => {
      const data = { name: 'Test', email: 'test@example.com' };
      const requiredFields = ['name', 'email'];
      
      expect(() => validateRequiredFields(data, requiredFields)).not.toThrow();
    });

    it('should throw error for missing required fields', () => {
      const data = { name: 'Test' };
      const requiredFields = ['name', 'email'];
      
      expect(() => validateRequiredFields(data, requiredFields)).toThrow('Missing required fields: email');
    });
  });

  describe('validatePaginationParams', () => {
    it('should validate valid pagination parameters', () => {
      const result = validatePaginationParams('10', '20');
      
      expect(result.limit).toBe(10);
      expect(result.offset).toBe(20);
    });

    it('should use default values for undefined parameters', () => {
      const result = validatePaginationParams();
      
      expect(result.limit).toBe(20);
      expect(result.offset).toBe(0);
    });

    it('should throw error for invalid limit', () => {
      expect(() => validatePaginationParams('invalid', '0')).toThrow('Invalid limit parameter');
    });

    it('should throw error for negative offset', () => {
      expect(() => validatePaginationParams('10', '-1')).toThrow('Invalid offset parameter');
    });
  });
});
