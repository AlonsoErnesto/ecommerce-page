import { Role } from '@prisma/client'

import prisma from '@/lib/prisma'

export const profileService = {
  async updateRole(userId: string, role: Role) {
    return await prisma.profile.upsert({
      where: { id: userId },
      update: { userRole: role },
      create: {
        id: userId,
        userRole: role,
      },
    })
  },
}
