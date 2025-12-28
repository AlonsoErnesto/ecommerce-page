import { Hono } from 'hono'
import { handle } from 'hono/vercel'

import onboarding from '@/server/routes/onboarding'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const app = new Hono().basePath('/api')

// Routes
app.route('/onboarding', onboarding)

export const GET = handle(app)
export const POST = handle(app)
export const PATCH = handle(app)
export const DELETE = handle(app)
export const PUT = handle(app)
