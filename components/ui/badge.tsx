interface BadgeProperties {
  children: React.ReactNode
  intent?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
  size?: 'sm' | 'md'
  className?: string
}

const intents = {
  primary:
    'bg-indigo-50 text-indigo-700 ring-indigo-700/10 dark:bg-indigo-900/30 dark:text-indigo-400 dark:ring-indigo-400/30',
  secondary:
    'bg-slate-50 text-slate-700 ring-slate-600/20 dark:bg-slate-800/50 dark:text-slate-400 dark:ring-slate-400/20',
  success:
    'bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-900/30 dark:text-green-400 dark:ring-green-400/30',
  warning:
    'bg-yellow-50 text-yellow-800 ring-yellow-600/20 dark:bg-yellow-900/30 dark:text-yellow-500 dark:ring-yellow-400/30',
  danger: 'bg-red-50 text-red-700 ring-red-600/10 dark:bg-red-900/30 dark:text-red-400 dark:ring-red-400/30',
}

const sizes = {
  sm: 'px-1.5 py-0.5 text-xs',
  md: 'px-2.5 py-0.5 text-sm',
}

export function Badge({ children, intent = 'primary', size = 'sm', className = '' }: BadgeProperties) {
  return (
    <span
      className={`inline-flex items-center rounded-md font-medium ring-1 ring-inset ${intents[intent]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  )
}
