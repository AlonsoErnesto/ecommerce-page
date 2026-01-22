import { Switch as HeadlessSwitch } from '@headlessui/react'

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

interface SwitchProperties {
  checked: boolean
  onChange: (checked: boolean) => void
  screenReaderLabel?: string
  className?: string
  size?: 'sm' | 'md'
}

export function Switch({ checked, onChange, screenReaderLabel, className = '', size = 'md' }: SwitchProperties) {
  const isSmall = size === 'sm'
  const switchWidth = isSmall ? 'w-9' : 'w-11'
  const switchHeight = isSmall ? 'h-5' : 'h-6'
  const toggleSize = isSmall ? 'h-4 w-4' : 'h-5 w-5'
  const translateActive = isSmall ? 'translate-x-4' : 'translate-x-5'

  return (
    <HeadlessSwitch
      checked={checked}
      onChange={onChange}
      className={classNames(
        checked ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-zinc-700',
        `relative inline-flex ${switchHeight} ${switchWidth} flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2`,
        className,
      )}
    >
      <span className="sr-only">{screenReaderLabel || 'Use setting'}</span>
      <span
        aria-hidden="true"
        className={classNames(
          checked ? translateActive : 'translate-x-0',
          `pointer-events-none inline-block ${toggleSize} transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`,
        )}
      />
    </HeadlessSwitch>
  )
}
