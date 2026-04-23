export function Spinner({ size = 'md', className = '' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' }
  return (
    <div className={`${sizes[size]} border-2 border-primary-600 border-t-transparent rounded-full animate-spin ${className}`} />
  )
}

export function PageLoader({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] gap-4">
      <Spinner size="lg" />
      <p className="text-slate-400 text-sm animate-pulse">{message}</p>
    </div>
  )
}

export function SkeletonCard() {
  return (
    <div className="card p-6 animate-pulse">
      <div className="h-4 bg-slate-800 rounded mb-3 w-2/3" />
      <div className="h-3 bg-slate-800 rounded mb-2 w-1/3" />
      <div className="space-y-2 mt-4">
        <div className="h-2 bg-slate-800 rounded w-full" />
        <div className="h-2 bg-slate-800 rounded w-5/6" />
        <div className="h-2 bg-slate-800 rounded w-4/6" />
      </div>
    </div>
  )
}
