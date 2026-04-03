export function CardSkeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`skeleton rounded-2xl ${className}`} />
  )
}

export function MetricGridSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {Array.from({ length: 8 }).map((_, i) => (
        <CardSkeleton key={i} className="h-28" />
      ))}
    </div>
  )
}

export function ChartSkeleton({ height = 280 }: { height?: number }) {
  return (
    <div className="skeleton rounded-2xl w-full" style={{ height }} />
  )
}