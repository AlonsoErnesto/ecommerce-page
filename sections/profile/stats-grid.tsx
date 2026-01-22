import { ArrowTrendingUpIcon } from '@heroicons/react/20/solid'
import { ChatBubbleBottomCenterTextIcon, CurrencyDollarIcon, ServerIcon, StarIcon } from '@heroicons/react/24/outline'

import { Card } from '@/components/ui/card'

const stats = [
  {
    label: 'Total Revenue',
    value: '$45,231.89',
    subtext: '+20.1% from last month',
    icon: CurrencyDollarIcon,
    trend: 'up',
    trendValue: '20.1%',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-500/10',
  },
  {
    label: 'Availability',
    value: '99.9%',
    subtext: 'No downtime',
    icon: ServerIcon,
    trend: 'neutral',
    trendValue: '0%',
    color: 'text-blue-600',
    bgColor: 'bg-blue-500/10',
  },
  {
    label: 'Customer Rating',
    value: '4.9',
    subtext: 'Star Seller status',
    icon: StarIcon,
    trend: 'up',
    trendValue: '4%', // Simulated
    color: 'text-amber-500',
    bgColor: 'bg-amber-500/10',
  },
  {
    label: 'Response Rate',
    value: '98%',
    subtext: 'Avg. 2m response',
    icon: ChatBubbleBottomCenterTextIcon,
    trend: 'up',
    trendValue: '12%',
    color: 'text-violet-600',
    bgColor: 'bg-violet-500/10',
  },
]

export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 border-border/50 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl"
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div
                className={`p-2 rounded-xl ${stat.bgColor} ${stat.color} ring-1 ring-inset ring-black/5 dark:ring-white/5`}
              >
                <stat.icon className="w-5 h-5" />
              </div>
              {stat.trend === 'up' && (
                <div className="flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">
                  <ArrowTrendingUpIcon className="w-3 h-3" />
                  {stat.trendValue}
                </div>
              )}
            </div>

            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              <h3 className="text-2xl font-bold tracking-tight text-foreground">{stat.value}</h3>
            </div>

            <p className="mt-2 text-xs text-muted-foreground">{stat.subtext}</p>
          </div>

          {/* Decorative Gradient Background on Hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </Card>
      ))}
    </div>
  )
}
