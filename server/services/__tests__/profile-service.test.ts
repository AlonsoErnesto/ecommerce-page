import { Profile, Role } from '@prisma/client'

import { profileService } from '../profile-service'

// Mock the entire Prisma module before importing
jest.mock('@/lib/prisma', () => ({
  __esModule: true,
  default: {
    profile: {
      upsert: jest.fn(),
    },
  },
}))

// Import after mocking
import prisma from '@/lib/prisma'

const mockPrisma = prisma as jest.Mocked<typeof prisma>

// Helper to create a mock profile matching Prisma's Profile type
const createMockProfile = (userId: string, role: Role): Profile => ({
  id: userId,
  updatedAt: new Date(),
  // eslint-disable-next-line unicorn/no-null
  fullName: null,
  // eslint-disable-next-line unicorn/no-null
  avatarUrl: null,
  userRole: role,
})

describe('profileService', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('updateRole', () => {
    it('should update profile with vendedor role', async () => {
      const userId = 'user-123'
      const role = Role.vendedor

      const mockProfile = createMockProfile(userId, role)

      ;(mockPrisma.profile.upsert as jest.Mock).mockResolvedValue(mockProfile)

      const result = await profileService.updateRole(userId, role)

      expect(mockPrisma.profile.upsert).toHaveBeenCalledWith({
        where: { id: userId },
        update: { userRole: role },
        create: { id: userId, userRole: role },
      })
      expect(result.userRole).toBe(Role.vendedor)
      expect(result.id).toBe(userId)
    })

    it('should update profile with cliente role', async () => {
      const userId = 'user-456'
      const role = Role.cliente

      const mockProfile = createMockProfile(userId, role)

      ;(mockPrisma.profile.upsert as jest.Mock).mockResolvedValue(mockProfile)

      const result = await profileService.updateRole(userId, role)

      expect(result.userRole).toBe(Role.cliente)
    })

    it('should handle database errors gracefully', async () => {
      const userId = 'user-789'
      const role = Role.vendedor

      ;(mockPrisma.profile.upsert as jest.Mock).mockRejectedValue(new Error('Database connection failed'))

      await expect(profileService.updateRole(userId, role)).rejects.toThrow('Database connection failed')
    })

    it('should call upsert with correct parameters', async () => {
      const userId = 'test-user'
      const role = Role.cliente

      const mockProfile = createMockProfile(userId, role)

      ;(mockPrisma.profile.upsert as jest.Mock).mockResolvedValue(mockProfile)

      await profileService.updateRole(userId, role)

      expect(mockPrisma.profile.upsert).toHaveBeenCalledTimes(1)
      expect(mockPrisma.profile.upsert).toHaveBeenCalledWith({
        where: { id: userId },
        update: { userRole: role },
        create: { id: userId, userRole: role },
      })
    })
  })
})
