import { Sun, Moon, Bike } from 'lucide-react'
export function Header({ dark, toggleTheme }) {
  return (
    <header className="sticky top-0 z-10 bg-stone-50/80 dark:bg-stone-950/80 backdrop-blur border-b border-stone-200 dark:border-stone-800">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-orange-500 flex items-center justify-center">
            <Bike size={15} className="text-white" />
          </div>
          <span className="font-semibold text-sm tracking-tight">MotoTracker</span>
          <span className="text-xs text-stone-400 dark:text-stone-500 hidden sm:inline">— iFood</span>
        </div>
        <button onClick={toggleTheme}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-stone-500 hover:bg-stone-200 dark:hover:bg-stone-800 transition-colors">
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  )
}
