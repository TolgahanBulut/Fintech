import { cn } from '@/lib/clsx'

type SkeletonProps = { className?: string }

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn('animate-pulse rounded-lg bg-gray-200', className)}
      aria-hidden
    />
  )
}

export function SkeletonShimmer({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-lg bg-gray-200',
        'before:absolute before:inset-0 before:w-1/2 before:bg-gradient-to-r before:from-transparent before:via-white/50 before:to-transparent before:animate-shimmer',
        className
      )}
      aria-hidden
    />
  )
}
