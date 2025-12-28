import { PageTransition } from '@/components/layout/page-transition'
import { NavbarMain } from '@/layout/navbar-main'

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <NavbarMain />
      <main className="flex-1 w-full min-h-screen md:pl-20 pb-32 md:pb-0">
        <PageTransition>{children}</PageTransition>
      </main>
    </div>
  )
}
