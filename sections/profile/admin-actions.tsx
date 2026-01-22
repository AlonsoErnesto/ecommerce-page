import {
  ChevronRightIcon,
  FolderPlusIcon,
  PlusIcon,
  Square3Stack3DIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline'

const actions = [
  {
    title: 'Add Product',
    description: 'Create a new listing for your store.',
    icon: PlusIcon,
    color: 'text-pink-600 dark:text-pink-400',
    background: 'bg-pink-500/10',
    ring: 'hover:ring-pink-500/20',
    action: '#',
  },
  {
    title: 'Create Section',
    description: 'Organize products into new categories.',
    icon: FolderPlusIcon,
    color: 'text-purple-600 dark:text-purple-400',
    background: 'bg-purple-500/10',
    ring: 'hover:ring-purple-500/20',
    action: '#',
  },
  {
    title: 'Inventory',
    description: 'Manage stock levels and variants.',
    icon: Square3Stack3DIcon,
    color: 'text-amber-600 dark:text-amber-400',
    background: 'bg-amber-500/10', // Changed from yellow to amber for better visibility
    ring: 'hover:ring-amber-500/20',
    action: '#',
  },
  {
    title: 'Manage Customers',
    description: 'View customer details and history.',
    icon: UserGroupIcon,
    color: 'text-emerald-600 dark:text-emerald-400',
    background: 'bg-emerald-500/10', // Changed from green
    ring: 'hover:ring-emerald-500/20',
    action: '#',
  },
]

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

export function AdminActions() {
  return (
    <div className="mb-8">
      {/* Optional: We can hide this header if the parent already has one, or keep it as a sub-header */}
      <h2 className="text-sm font-medium text-muted-foreground mb-4">Quick Actions</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {actions.map((action, actionIndex) => (
          <a
            key={actionIndex}
            href={action.action}
            className={classNames(
              'group relative flex items-center gap-x-4 rounded-2xl border border-border/50 p-4 transition-all duration-300 hover:bg-muted/50 hover:shadow-md',
              'bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm',
            )}
          >
            <div
              className={classNames(
                action.background,
                action.color,
                'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110',
              )}
            >
              <action.icon className="h-6 w-6" aria-hidden="true" />
            </div>

            <div className="flex-1 min-w-0">
              <span className="absolute inset-0" aria-hidden="true" />
              <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                {action.title}
              </p>
              <p className="mt-1 text-xs text-muted-foreground line-clamp-1">{action.description}</p>
            </div>

            <div className="flex-shrink-0 text-muted-foreground group-hover:text-primary transition-colors">
              <ChevronRightIcon className="h-5 w-5" />
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
