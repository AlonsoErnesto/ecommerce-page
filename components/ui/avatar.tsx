import Image from 'next/image'

interface AvatarProperties {
  src?: string
  alt?: string
  fallback?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  rounded?: string
}

const sizes = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-base',
  xl: 'h-18 w-18 text-xl',
}

export function Avatar({
  src,
  alt,
  fallback,
  size = 'md',
  className = '',
  rounded = 'rounded-full',
}: AvatarProperties) {
  const sizeClasses = sizes[size]

  return (
    <div className={`relative inline-block ${sizeClasses} ${className}`}>
      {src ? (
        <Image
          fill
          src={src}
          alt={alt || 'Avatar'}
          className={`${rounded} object-cover ring-2 ring-white dark:ring-zinc-800`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-100 text-slate-500 ring-2 ring-white dark:bg-zinc-800 dark:text-zinc-400 dark:ring-zinc-800 font-medium uppercase">
          {fallback || '??'}
        </div>
      )}

      {/* Online indicator example - can be made prop based later if needed */}
      {/* <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-400 ring-2 ring-white" /> */}
    </div>
  )
}
