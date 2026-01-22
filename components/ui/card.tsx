import { ReactNode } from 'react'

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

interface CardProperties {
  children: ReactNode
  className?: string
}

export function Card({ children, className = '' }: CardProperties) {
  return (
    <div
      className={classNames(
        'overflow-hidden rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-sm',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className = '' }: CardProperties) {
  return (
    <div className={classNames('px-6 py-5 border-b border-slate-200 dark:border-zinc-800', className)}>{children}</div>
  )
}

export function CardTitle({ children, className = '' }: CardProperties) {
  return (
    <h3 className={classNames('text-base font-semibold leading-6 text-slate-900 dark:text-white', className)}>
      {children}
    </h3>
  )
}

export function CardDescription({ children, className = '' }: CardProperties) {
  return <p className={classNames('mt-1 text-sm text-slate-500 dark:text-zinc-400', className)}>{children}</p>
}

export function CardContent({ children, className = '' }: CardProperties) {
  return <div className={classNames('px-6 py-5', className)}>{children}</div>
}

export function CardFooter({ children, className = '' }: CardProperties) {
  return (
    <div
      className={classNames(
        'px-6 py-4 bg-slate-50 dark:bg-zinc-800/50 border-t border-slate-200 dark:border-zinc-800',
        className,
      )}
    >
      {children}
    </div>
  )
}
