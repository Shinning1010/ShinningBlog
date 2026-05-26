'use client'

import { cn } from '@/lib/utils'

interface AvatarProps {
  src?: string | null
  alt?: string
  fallback?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

export function Avatar({ src, alt, fallback, size = 'md', className }: AvatarProps) {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg',
  }

  const getFallback = () => {
    if (fallback) return fallback
    if (alt) return alt[0]?.toUpperCase()
    return 'U'
  }

  return (
    <div
      className={cn(
        'relative rounded-full overflow-hidden flex-shrink-0',
        'bg-gradient-to-br from-blue-500 to-purple-600',
        'flex items-center justify-center',
        sizes[size],
        className
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt || ''}
          className="w-full h-full object-cover"
        />
      ) : (
        <span className="font-medium text-white">
          {getFallback()}
        </span>
      )}
    </div>
  )
}
