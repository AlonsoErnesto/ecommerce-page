import { ProfileSidebar } from '@/sections/profile/profile-sidebar'
import { StatsGrid } from '@/sections/profile/stats-grid'

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-[#F8F9FC] dark:bg-black/50 p-4 md:p-8">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar (3 cols) */}
        <div className="lg:col-span-3">
          <div className="sticky top-8 h-[calc(100vh-4rem)]">
            <ProfileSidebar />
          </div>
        </div>

        {/* Right Content (9 cols) */}
        <div className="lg:col-span-9 space-y-6 h-1400">
          {/* Top Stats */}
          <StatsGrid />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">{/* <AdminActions /> */}</div>
            <div className="space-y-6">{/* <CustomizationPanel /> */}</div>
          </div>

          {/* Bottom: Recent Sales */}
          <div>{/* <RecentSales /> */}</div>
        </div>
      </div>
    </div>
  )
}
