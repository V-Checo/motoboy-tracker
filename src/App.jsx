import { useState } from 'react'
import { Header } from './components/Header'
import { NavTabs } from './components/NavTabs'
import { Registro } from './pages/Registro'
import { Dashboard } from './pages/Dashboard'
import { Historico } from './pages/Historico'
import { useRegistros } from './hooks/useRegistros'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const [tab, setTab] = useState('registro')
  const { dark, toggle } = useTheme()
  const { registros, salvar, remover, getUltimos, agruparPorDia } = useRegistros()

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 transition-colors duration-300">
      <Header dark={dark} toggleTheme={toggle} />
      <main className="max-w-2xl mx-auto px-4 py-6">
        <NavTabs active={tab} onChange={setTab} />
        {tab === 'registro'  && <Registro onSalvar={salvar} />}
        {tab === 'dashboard' && <Dashboard getUltimos={getUltimos} registros={registros} agruparPorDia={agruparPorDia} />}
        {tab === 'historico' && <Historico registros={registros} onRemover={remover} agruparPorDia={agruparPorDia} />}
      </main>
    </div>
  )
}