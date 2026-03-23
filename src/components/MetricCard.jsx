export function MetricCard({ label, value, sub, color = 'default' }) {
  const colorMap = {
    green: 'text-emerald-600 dark:text-emerald-400',
    red:   'text-red-500 dark:text-red-400',
    orange:'text-orange-500',
    default: 'text-stone-900 dark:text-stone-100',
  }
  return (
    <div className="bg-white dark:bg-stone-900 rounded-2xl p-4 border border-stone-200 dark:border-stone-800">
      <p className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-widest mb-1">{label}</p>
      <p className={`text-xl font-semibold font-mono ${colorMap[color]}`}>{value}</p>
      {sub && <p className="text-xs text-stone-400 dark:text-stone-500 mt-1">{sub}</p>}
    </div>
  )
}
