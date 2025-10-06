export default function EmptyState({ title, description, action }) {
  return (
    <div className="mx-auto max-w-lg text-center">
      <div className="mx-auto mb-4 h-14 w-14 rounded-xl bg-slate-900 ring-1 ring-slate-800 flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 24 24" className="text-slate-400" aria-hidden="true">
          <path fill="currentColor" d="M19 3H5a2 2 0 0 0-2 2v14l4-4h12a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2" />
        </svg>
      </div>
      <h2 className="text-xl font-semibold">{title}</h2>
      {description && <p className="mt-2 text-slate-400">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
