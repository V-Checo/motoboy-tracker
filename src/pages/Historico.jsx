import { useState } from 'react'
import { fmtMoeda, fmtData } from '../utils/format'
import { Trash2, ChevronDown, ChevronUp } from 'lucide-react'

// Exibe as corridas individuais de um dia expandido
function CorridasDoDia({ corridas, onRemover }) {
  return (
    <div className="mt-3 space-y-2 border-t border-stone-100 dark:border-stone-800 pt-3">
      {corridas.map((c, i) => {
        const lucro = c.ganho - c.gasolina - c.manutencao
        return (
          <div key={c.id} className="flex items-center justify-between bg-stone-50 dark:bg-stone-800/50 rounded-xl px-3 py-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-stone-400 w-5">#{i + 1}</span>
              <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
                <span className="text-xs text-stone-500 dark:text-stone-400">
                  <span className="text-stone-400">km </span>
                  <span className="font-mono font-medium text-stone-700 dark:text-stone-300">{c.km.toFixed(1)}</span>
                </span>
                <span className="text-xs text-stone-500 dark:text-stone-400">
                  <span className="text-stone-400">ganho </span>
                  <span className="font-mono font-medium text-emerald-600 dark:text-emerald-400">{fmtMoeda(c.ganho)}</span>
                </span>
                <span className="text-xs text-stone-500 dark:text-stone-400">
                  <span className="text-stone-400">gas. </span>
                  <span className="font-mono font-medium text-orange-500">{fmtMoeda(c.gasolina)}</span>
                </span>
                <span className="text-xs text-stone-500 dark:text-stone-400">
                  <span className="text-stone-400">man. </span>
                  <span className="font-mono font-medium text-yellow-600 dark:text-yellow-400">{fmtMoeda(c.manutencao)}</span>
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0 ml-2">
              <span className={`text-xs font-mono font-semibold ${lucro >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}`}>
                {fmtMoeda(lucro)}
              </span>
              <button onClick={() => onRemover(c.id)}
                className="w-6 h-6 rounded-lg flex items-center justify-center text-stone-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function Historico({ registros, onRemover, agruparPorDia }) {
  const [expandido, setExpandido] = useState(null)

  // Agrupa todas as corridas por dia (mais recente primeiro)
  const diasAgrupados = agruparPorDia(registros)
    .sort((a, b) => b.data.localeCompare(a.data))

  if (diasAgrupados.length === 0) {
    return (
      <div className="text-center py-16 text-stone-400 dark:text-stone-600">
        <p className="text-sm">Nenhum registro ainda.</p>
        <p className="text-xs mt-1">Adicione sua primeira corrida na aba Registrar.</p>
      </div>
    )
  }

  const totalCorridas = registros.length

  return (
    <div>
      <div className="mb-5">
        <h2 className="text-lg font-semibold">Histórico</h2>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-0.5">
          {diasAgrupados.length} dia{diasAgrupados.length !== 1 ? 's' : ''} · {totalCorridas} corrida{totalCorridas !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="space-y-2">
        {diasAgrupados.map(dia => {
          const lucro = dia.ganho - dia.gasolina - dia.manutencao
          const aberto = expandido === dia.data
          const nCorridas = dia.corridas.length

          return (
            <div key={dia.data} className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-4">
              {/* Cabeçalho do dia — clicável para expandir */}
              <button
                onClick={() => setExpandido(aberto ? null : dia.data)}
                className="w-full text-left"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold">{fmtData(dia.data)}</p>
                    <p className="text-xs text-stone-400 mt-0.5">
                      {dia.km.toFixed(0)} km · {nCorridas} corrida{nCorridas !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-semibold font-mono ${lucro >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}`}>
                      {fmtMoeda(lucro)}
                    </span>
                    {aberto ? <ChevronUp size={14} className="text-stone-400" /> : <ChevronDown size={14} className="text-stone-400" />}
                  </div>
                </div>

                {/* Totais do dia */}
                <div className="grid grid-cols-3 gap-2 mt-3">
                  {[
                    { label: 'Ganho',     value: dia.ganho,      color: 'text-emerald-600 dark:text-emerald-400' },
                    { label: 'Gasolina',  value: dia.gasolina,   color: 'text-orange-500' },
                    { label: 'Manutenção',value: dia.manutencao, color: 'text-yellow-600 dark:text-yellow-400' },
                  ].map(item => (
                    <div key={item.label} className="bg-stone-50 dark:bg-stone-800/50 rounded-xl p-2.5 text-center">
                      <p className="text-xs text-stone-400 dark:text-stone-500">{item.label}</p>
                      <p className={`text-xs font-mono font-medium mt-0.5 ${item.color}`}>{fmtMoeda(item.value)}</p>
                    </div>
                  ))}
                </div>
              </button>

              {/* Corridas individuais — aparece ao expandir */}
              {aberto && (
                <CorridasDoDia corridas={dia.corridas} onRemover={onRemover} />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}