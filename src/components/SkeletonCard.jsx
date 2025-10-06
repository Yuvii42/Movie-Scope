export default function SkeletonCard() {
  return (
    <div className="card overflow-hidden">
      <div className="aspect-[2/3] animate-pulse bg-slate-800" />
      <div className="p-3">
        <div className="mb-2 h-4 w-3/4 animate-pulse rounded bg-slate-800" />
        <div className="h-8 w-full animate-pulse rounded bg-slate-800" />
      </div>
    </div>
  )
}
