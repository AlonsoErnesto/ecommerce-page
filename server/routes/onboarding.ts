import { zValidator } from '@hono/zod-validator'
import { Hono } from 'hono'
import { z } from 'zod'

import { profileService } from '@/server/services/profile-service'

const onboarding = new Hono()

onboarding.post(
  '/',
  zValidator(
    'json',
    z.object({
      userId: z.string().uuid(),
      role: z.enum(['vendedor', 'cliente']),
    }),
  ),
  async (c) => {
    const { userId, role } = c.req.valid('json')

    try {
      const profile = await profileService.updateRole(userId, role)
      return c.json({
        success: true,
        data: profile,
      })
    } catch (error) {
      console.error('Onboarding Error:', error)
      return c.json({ success: false, error: 'Failed to update profile' }, 500)
    }
  },
)

export default onboarding
