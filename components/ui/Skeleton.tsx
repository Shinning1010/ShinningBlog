'use client'

import { cn } from '@/lib/utils'

interface SkeletonProps {
  className?: string
  variant?: 'text' | 'circular' | 'rectangular'
  width?: string | number
  height?: string | number
}

export function Skeleton({ className, variant = 'text', width, height }: SkeletonProps) {
  const variants = {
    text: 'rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  }

  return (
    <div
      className={cn('skeleton', variants[variant], className)}
      style={{
        width: width,
        height: height,
      }}
    />
  )
}

// 文章卡片骨架屏
export function PostCardSkeleton() {
  return (
    <div className="bg-[#1f2937] border border-[#374151] rounded-xl p-6 space-y-4">
      <Skeleton className="w-full h-48" variant="rectangular" />
      <div className="space-y-2">
        <Skeleton className="w-3/4 h-6" />
        <Skeleton className="w-full h-4" />
        <Skeleton className="w-2/3 h-4" />
      </div>
      <div className="flex items-center space-x-3 pt-4">
        <Skeleton variant="circular" width={32} height={32} />
        <Skeleton className="w-24 h-4" />
      </div>
    </div>
  )
}

// 用户信息骨架屏
export function UserCardSkeleton() {
  return (
    <div className="bg-[#1f2937] border border-[#374151] rounded-xl p-6">
      <div className="flex items-center space-x-4">
        <Skeleton variant="circular" width={64} height={64} />
        <div className="space-y-2 flex-1">
          <Skeleton className="w-32 h-5" />
          <Skeleton className="w-48 h-4" />
        </div>
      </div>
    </div>
  )
}
