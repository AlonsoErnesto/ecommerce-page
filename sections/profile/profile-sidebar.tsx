import { CheckBadgeIcon, ClockIcon, MapPinIcon } from '@heroicons/react/24/solid'

import { ConfigThemeButton } from '@/components/section/profile/config-theme-button'
import { Avatar } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const bestSellingProducts = [
  { name: 'Gaming Mouse Pro', company: 'Logitech', status: 'In Stock' },
  { name: 'Mechanical Keyboard', company: 'Keychron', status: 'Low Stock' },
]

const storeRankings = [
  { name: 'Best Seller Rank', role: 'Top 1%', period: 'This Month' },
  { name: 'Customer Satisfaction', role: '4.9/5', period: 'All Time' },
]

export function ProfileSidebar() {
  return (
    <Card className="h-full border-none shadow-none bg-transparent relative">
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 h-full flex flex-col overflow-hidden">
        {/* Scrollable Content Wrapper */}
        <div className="relative flex-1 min-h-0">
          <div className="h-full overflow-y-auto p-6 space-y-8">
            {/* Header */}
            <div className="shrink-0 relative">
              <div className="absolute inset-x-0 top-0 h-36 flex items-end justify-center pointer-events-none">
                <div className="h-34 w-full bg-red-900 rounded-md"></div>
                <ConfigThemeButton />
              </div>

              <div className="relative w-full  -mt-4 flex items-end h-38">
                <Avatar
                  src="https://github.com/shadcn.png"
                  size="xl"
                  rounded="rounded-2xl"
                  className="w-24 h-24 -mb-4 ml-5"
                />
                <span className="absolute top-4 right-2 bg-blue-500 text-white text-[10px] px-1.5 py-0.5 rounded-full flex items-center border-2 border-white dark:border-zinc-900">
                  <CheckBadgeIcon className="w-3 h-3 mr-0.5" /> Verified
                </span>
              </div>
              <h2 className="mt-8 text-2xl font-bold text-foreground flex items-center  gap-2">
                Alonso Ernesto
                <Badge
                  intent="primary"
                  size="sm"
                  className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
                >
                  Seller
                </Badge>
              </h2>

              <div className="mt-4">
                <h1 className="text-sm text-foreground">Stacks sells</h1>
              </div>
              <div className="mt-2 flex flex-wrap justify-start gap-2">
                {['Technology', 'Hardware', 'Accessories', 'Gaming'].map((tag) => (
                  <Badge
                    key={tag}
                    className="px-2 py-1 bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-slate-400 text-xs rounded-md"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="mt-4">
                <h1 className="text-sm text-foreground">Stacks sells</h1>
              </div>
              <div className="mt-2 flex flex-wrap justify-start gap-2">
                <Badge
                  intent="secondary"
                  className="px-2 py-1 bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-slate-400 text-xs rounded-md"
                >
                  Remote
                </Badge>
                <Badge
                  intent="secondary"
                  className="px-2 py-1 bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-slate-400 text-xs rounded-md"
                >
                  Full-time
                </Badge>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 text-left">
                <div className="p-3 bg-slate-50 dark:bg-zinc-800/50 rounded-lg border border-slate-100 dark:border-zinc-800">
                  <p className="text-xs text-muted-foreground mb-1">Location</p>
                  <p className="text-sm font-medium flex items-center gap-1">
                    <MapPinIcon className="w-3 h-3" /> London, UK
                  </p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-zinc-800/50 rounded-lg border border-slate-100 dark:border-zinc-800">
                  <p className="text-xs text-muted-foreground mb-1">Timezone</p>
                  <p className="text-sm font-medium flex items-center gap-1">
                    <ClockIcon className="w-3 h-3" /> UTC+1 (BST)
                  </p>
                </div>
              </div>
            </div>

            {/* Best Selling */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4">Best Selling Products</h3>
              <div className="space-y-4">
                {bestSellingProducts.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded bg-gray-100 dark:bg-zinc-800 flex items-center justify-center text-xs font-bold text-gray-500">
                      {item.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.company}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Store Rankings */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-4">Store Rankings</h3>
              <div className="space-y-4">
                {storeRankings.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded bg-gray-100 dark:bg-zinc-800 flex items-center justify-center text-xs font-bold text-gray-500">
                      {item.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.name}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{item.role}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full" />
                        <span>{item.period}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Gradient for visual cue - Absolutely positioned in the wrapper */}
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white dark:from-zinc-900 to-transparent pointer-events-none" />
        </div>

        {/* Actions - Fixed at bottom */}
        <div className="p-6 pt-2 shrink-0 bg-white dark:bg-zinc-900 z-10">
          <div className="flex">
            <Button className="flex-1 bg-slate-900 text-white hover:bg-slate-800 dark:bg-zinc-100 dark:text-zinc-900 cursor-pointer">
              Edit profile
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
