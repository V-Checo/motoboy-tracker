export function NavTabs({ active, onChange }) {
  const tabs = [
    { id: 'registro', label: 'Registrar' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'historico', label: 'Histórico' },
  ]
  return (
    <div className="flex gap-1 bg-stone-100 dark:bg-stone-900 rounded-xl p-1 mb-6">
      {tabs.map(tab => (
        <button key={tab.id} onClick={() => onChange(tab.id)}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
            active === tab.id
              ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-sm'
              : 'text-stone-500 dark:text-stone-400 hover:text-stone-700 dark:hover:text-stone-300'
          }`}>
          {tab.label}
        </button>
      ))}
    </div>
  )
}
