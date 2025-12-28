import { createMetadata } from '@/lib/metadata'
import SectionAnimated from '@/sections/search/section-animated'

export const metadata = createMetadata({
  title: 'Search',
  description: 'Artículos sobre desarrollo web',
  path: '/search',
})

export default function TestMotionPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8">
      <h1 className="text-2xl font-bold">Framer Motion Verify</h1>

      <SectionAnimated />
    </div>
  )
}
