'use client'

import { Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react'
import { ChevronDown } from 'lucide-react'
import { Fragment, ReactNode } from 'react'

export type DropdownOption = {
  value: string
  label: string
  icon?: ReactNode
  disabled?: boolean
  divider?: boolean
}

type DropdownProperties = {
  options: DropdownOption[]
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  className?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'full'
  rounded?: 'sm' | 'md' | 'lg' | 'full'
  iconLeft?: ReactNode
  iconRight?: ReactNode
  disabled?: boolean
  direction?: 'left' | 'right'
  testId?: string
}

export function Dropdown({
  options,
  value,
  onChange,
  placeholder = 'Options',
  className = '',
  variant = 'secondary',
  size = 'md',
  rounded = 'md',
  iconLeft,
  iconRight,
  disabled = false,
  direction = 'left',
  testId,
}: DropdownProperties) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-medium ' +
    'transition-all duration-150 ease-out ' +
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ' +
    'active:scale-[0.98] ' +
    'disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed'

  const variantClasses = {
    primary:
      'bg-neutral-900/50 text-white border border-neutral-700 ' +
      'hover:opacity-90 hover:scale-[1.01] ' +
      'focus-visible:ring-neutral-900',

    secondary:
      'bg-white text-gray-700 border border-gray-300 shadow-sm ' +
      'hover:bg-gray-100 hover:scale-[1.01] ' +
      'focus:ring focus:ring-gray-100',

    ghost:
      'bg-transparent text-gray-800 border border-transparent ' +
      'hover:bg-gray-100 hover:scale-[1.01] ' +
      'focus-visible:ring-gray-400',
  }

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm min-w-[120px]',
    md: 'px-4 py-2 text-sm min-w-[160px]',
    lg: 'px-5 py-3 text-base min-w-[200px]',
    full: 'w-full h-full px-5 py-3 text-base',
  }

  const roundedClasses = {
    sm: 'rounded-sm',
    md: 'rounded-lg',
    lg: 'rounded-xl',
    full: 'rounded-full',
  }

  const selectedOption = options.find((option) => option.value === value)
  const displayText = selectedOption?.label || placeholder

  const menuClasses = {
    primary: 'bg-neutral-900 border-neutral-700 text-white',
    secondary: 'bg-white border-gray-200 text-gray-700',
    ghost: 'bg-white border-gray-200 text-gray-700',
  }

  return (
    <Menu as="div" className={`relative ${size === 'full' ? 'w-full' : 'inline-block'}`}>
      <MenuButton
        disabled={disabled}
        data-testid={testId}
        className={[baseClasses, variantClasses[variant], sizeClasses[size], roundedClasses[rounded], className].join(
          ' ',
        )}
      >
        {iconLeft && <span className="shrink-0">{iconLeft}</span>}

        <span>{displayText}</span>

        {iconRight || (
          <ChevronDown
            className={`h-5 w-5 transition-transform ${variant === 'primary' ? 'text-white' : 'text-gray-400'}`}
          />
        )}
      </MenuButton>

      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <MenuItems
          className={`absolute ${direction === 'left' ? 'left-0' : 'right-0'} z-10 mt-2 min-w-full origin-top-${direction} rounded-lg border shadow-lg focus:outline-none ${menuClasses[variant]}`}
        >
          <div className="p-1">
            {options.map((option, index) => (
              <Fragment key={option.value}>
                {option.divider && index > 0 && <div className="my-1 border-t border-gray-100" />}
                <MenuItem disabled={option.disabled}>
                  {({ focus }) => {
                    // Define styles based on variant
                    const getItemStyles = () => {
                      const isSelected = option.value === value

                      if (variant === 'primary') {
                        if (isSelected) return 'bg-neutral-800/70 text-primary-300 font-semibold'
                        if (focus) return 'bg-neutral-800/40 text-white'
                        return 'bg-primary-500 text-white'
                      }

                      if (variant === 'secondary') {
                        if (isSelected) return 'bg-primary-50 text-primary-600 font-semibold'
                        if (focus) return 'bg-gray-100 text-gray-900'
                        return 'bg-white text-gray-700'
                      }

                      if (variant === 'ghost') {
                        if (isSelected) return 'bg-gray-100 text-gray-900 font-semibold'
                        if (focus) return 'bg-gray-100 text-gray-900'
                        return 'bg-transparent text-gray-800'
                      }

                      return 'bg-white text-gray-700'
                    }

                    return (
                      <button
                        onClick={() => onChange?.(option.value)}
                        className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors ${getItemStyles()} ${option.disabled ? 'cursor-not-allowed opacity-50' : ''}`}
                      >
                        {option.icon && <span className="shrink-0">{option.icon}</span>}
                        <span>{option.label}</span>
                      </button>
                    )
                  }}
                </MenuItem>
              </Fragment>
            ))}
          </div>
        </MenuItems>
      </Transition>
    </Menu>
  )
}
