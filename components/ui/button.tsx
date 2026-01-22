'use client'

import { Button as HeadlessButton } from '@headlessui/react'
import { ReactNode } from 'react'

type ButtonProperties = {
  children?: ReactNode
  className?: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg' | 'full'
  rounded?: 'sm' | 'md' | 'lg' | 'full'
  iconLeft?: ReactNode
  iconRight?: ReactNode
  iconOnly?: boolean
} & React.ButtonHTMLAttributes<HTMLButtonElement>

export function Button({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  rounded = 'md',
  iconLeft,
  iconRight,
  iconOnly = false,
  ...properties
}: ButtonProperties) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-medium ' +
    'transition-all duration-150 ease-out ' +
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ' +
    'active:scale-[0.98] ' +
    'disabled:opacity-50 disabled:pointer-events-none'

  const variantClasses = {
    primary:
      'bg-primary-500 text-white border border-primary-500 ' +
      'hover:opacity-90 hover:scale-[1.01] ' +
      'focus-visible:ring-primary-500',

    secondary:
      'bg-gray-100 text-gray-800 border border-gray-300 ' +
      'hover:bg-gray-200 hover:scale-[1.01] ' +
      'focus-visible:ring-gray-400',

    outline:
      'bg-transparent text-gray-800 border border-gray-300 ' +
      'hover:bg-gray-50 hover:scale-[1.01] ' +
      'focus-visible:ring-gray-400',

    ghost:
      'bg-transparent text-gray-800 border border-transparent ' +
      'hover:bg-gray-100 hover:scale-[1.01] ' +
      'focus-visible:ring-gray-400',
  }

  const sizeClasses = {
    sm: iconOnly ? 'h-8 w-8 text-sm' : 'px-3 py-1.5 text-sm',
    md: iconOnly ? 'h-10 w-10 text-base' : 'px-4 py-2 text-base',
    lg: iconOnly ? 'h-12 w-12 text-lg' : 'px-5 py-3 text-lg',
    full: 'w-full px-5 py-3 text-lg',
  }

  const roundedClasses = {
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full',
  }

  return (
    <HeadlessButton
      className={[baseClasses, variantClasses[variant], sizeClasses[size], roundedClasses[rounded], className].join(
        ' ',
      )}
      {...properties}
    >
      {iconLeft && <span className="shrink-0">{iconLeft}</span>}

      {!iconOnly && children}

      {iconRight && <span className="shrink-0">{iconRight}</span>}
    </HeadlessButton>
  )
}
