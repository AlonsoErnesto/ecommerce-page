/**
 * Validates if a role string is a valid Role enum value
 */
export function isValidRole(role: string): role is 'vendedor' | 'cliente' {
  return role === 'vendedor' || role === 'cliente'
}

/**
 * Validates if user has selected a role before continuing
 */
export function canContinueOnboarding(selectedRole: string | undefined): boolean {
  return selectedRole !== undefined && isValidRole(selectedRole)
}

/**
 * Validates user ID format (basic UUID check)
 */
export function isValidUserId(userId: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  return uuidRegex.test(userId)
}

/**
 * Creates onboarding payload with validated data
 */
export function createOnboardingPayload(userId: string, role: 'vendedor' | 'cliente') {
  if (!isValidUserId(userId)) {
    throw new Error('Invalid user ID format')
  }

  if (!isValidRole(role)) {
    throw new Error('Invalid role')
  }

  return {
    userId,
    role,
  }
}
