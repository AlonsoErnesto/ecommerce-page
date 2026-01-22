import { CalendarDaysIcon, CameraIcon, EnvelopeIcon, MapPinIcon, PencilSquareIcon } from '@heroicons/react/24/outline'

import { Avatar } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export function ProfileHeader() {
  return (
    <div className="relative mb-8 group">
      {/* Cover Image */}
      <div className="h-48 md:h-64 w-full rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 overflow-hidden relative shadow-lg">
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
        <Button
          variant="secondary"
          size="sm"
          className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2"
        >
          <CameraIcon className="w-4 h-4" />
          Change Cover
        </Button>
      </div>

      {/* Profile Info Card */}
      <div className="relative px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end -mt-16 md:-mt-20 mb-4 gap-6">
          {/* Avatar */}
          <div className="relative">
            <div className="rounded-full p-1.5 bg-background shadow-2xl ring-4 ring-background">
              <Avatar size="xl" src="https://github.com/shadcn.png" alt="Alonso Ernesto" fallback="AE" />
            </div>
            <div className="absolute bottom-4 right-2 w-5 h-5 bg-green-500 rounded-full border-4 border-background" />
          </div>

          {/* User Details */}
          <div className="flex-1 mb-2 md:mb-4 pt-16 md:pt-0">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Alonso Ernesto</h1>
                <div className="flex flex-wrap items-center gap-2 text-muted-foreground mt-1">
                  <Badge intent="primary">Seller Pro</Badge>
                  <span className="hidden md:inline text-border mx-1">|</span>
                  <span className="flex items-center text-sm">
                    <MapPinIcon className="w-4 h-4 mr-1" />
                    London, UK
                  </span>
                  <span className="hidden md:inline text-border mx-1">|</span>
                  <span className="flex items-center text-sm">
                    <CalendarDaysIcon className="w-4 h-4 mr-1" />
                    Joined March 2024
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button variant="outline" className="hidden md:flex gap-2">
                  <EnvelopeIcon className="w-4 h-4" />
                  Message
                </Button>
                <Button className="gap-2">
                  <PencilSquareIcon className="w-4 h-4" />
                  Edit Profile
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
