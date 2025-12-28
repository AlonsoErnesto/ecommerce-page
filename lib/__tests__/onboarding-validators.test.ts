import { canContinueOnboarding, createOnboardingPayload, isValidRole, isValidUserId } from '../onboarding-validators'

describe('Onboarding Validators', () => {
  describe('isValidRole', () => {
    it('should return true for vendedor', () => {
      expect(isValidRole('vendedor')).toBe(true)
    })

    it('should return true for cliente', () => {
      expect(isValidRole('cliente')).toBe(true)
    })

    it('should return false for invalid role', () => {
      expect(isValidRole('admin')).toBe(false)
      expect(isValidRole('user')).toBe(false)
      expect(isValidRole('')).toBe(false)
    })
  })

  describe('canContinueOnboarding', () => {
    it('should return true when valid role is selected', () => {
      expect(canContinueOnboarding('vendedor')).toBe(true)
      expect(canContinueOnboarding('cliente')).toBe(true)
    })

    it('should return false when no role is selected', () => {
      expect(canContinueOnboarding(undefined)).toBe(false)
    })

    it('should return false for invalid role', () => {
      expect(canContinueOnboarding('invalid')).toBe(false)
    })
  })

  describe('isValidUserId', () => {
    it('should return true for valid UUID', () => {
      expect(isValidUserId('123e4567-e89b-12d3-a456-426614174000')).toBe(true)
      expect(isValidUserId('550e8400-e29b-41d4-a716-446655440000')).toBe(true)
    })

    it('should return false for invalid UUID', () => {
      expect(isValidUserId('not-a-uuid')).toBe(false)
      expect(isValidUserId('12345')).toBe(false)
      expect(isValidUserId('')).toBe(false)
    })

    it('should handle uppercase UUIDs', () => {
      expect(isValidUserId('123E4567-E89B-12D3-A456-426614174000')).toBe(true)
    })
  })

  describe('createOnboardingPayload', () => {
    const validUserId = '123e4567-e89b-12d3-a456-426614174000'

    it('should create payload with vendedor role', () => {
      const payload = createOnboardingPayload(validUserId, 'vendedor')

      expect(payload).toEqual({
        userId: validUserId,
        role: 'vendedor',
      })
    })

    it('should create payload with cliente role', () => {
      const payload = createOnboardingPayload(validUserId, 'cliente')

      expect(payload).toEqual({
        userId: validUserId,
        role: 'cliente',
      })
    })

    it('should throw error for invalid user ID', () => {
      expect(() => createOnboardingPayload('invalid-id', 'vendedor')).toThrow('Invalid user ID format')
    })

    it('should throw error for invalid role', () => {
      // @ts-expect-error Testing invalid role
      expect(() => createOnboardingPayload(validUserId, 'admin')).toThrow('Invalid role')
    })
  })
})
