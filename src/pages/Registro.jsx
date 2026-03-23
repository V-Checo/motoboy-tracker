import { useState } from 'react'
import { hojeISO } from '../utils/format'
import { CheckCircle } from 'lucide-react'

export function Registro({ onSalvar }) {
  const [form, setForm] = useState({ data: hojeISO(), km: '', ganho: '', gasolina: '', manutencao: '' })
  const [saved, setSaved] = useState(false)

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.data || !form.ganho) return
    onSalvar({
      data: form.data,
      km: parseFloat(form.km) || 0,
      ganho: parseFloat(form.ganho) || 0,
      gasolina: parseFloat(form.gasolina) || 0,
      manutencao: parseFloat(form.manutencao) || 0,
    })
    setSaved(true)
    setForm(prev => ({ ...prev, km: '', ganho: '', gasolina: '', manutencao: '' }))
    setTimeout(() => setSaved(false), 2500)
  }

  const inputCls = "w-full py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-orange-500/40 focus:border-orange-500 transition-colors"
  const labelCls = "block text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-1.5"

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-lg font-semibold">Registrar dia</h2>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-0.5">Preencha os dados do seu dia de trabalho</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className={labelCls}>Data</label>
          <input type="date" name="data" value={form.data} onChange={handleChange} required
            className={inputCls + " pl-3 pr-3"} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelCls}>KMs rodados</label>
            <div className="relative">
              <input type="number" name="km" value={form.km} onChange={handleChange} placeholder="120" min="0" step="0.1"
                className={inputCls + " pl-3 pr-8"} />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400">km</span>
            </div>
          </div>
          <div>
            <label className={labelCls}>Ganho corridas</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-stone-400">R$</span>
              <input type="number" name="ganho" value={form.ganho} onChange={handleChange} placeholder="180,00" min="0" step="0.01"
                className={inputCls + " pl-8 pr-3"} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Gasolina</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-stone-400">R$</span>
              <input type="number" name="gasolina" value={form.gasolina} onChange={handleChange} placeholder="40,00" min="0" step="0.01"
                className={inputCls + " pl-8 pr-3"} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Manutenção</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-stone-400">R$</span>
              <input type="number" name="manutencao" value={form.manutencao} onChange={handleChange} placeholder="0,00" min="0" step="0.01"
                className={inputCls + " pl-8 pr-3"} />
            </div>
          </div>
        </div>
        <button type="submit"
          className="w-full py-3 bg-orange-500 hover:bg-orange-600 active:scale-[0.98] text-white font-semibold text-sm rounded-xl transition-all duration-150 mt-2">
          Salvar registro
        </button>
        {saved && (
          <div className="flex items-center justify-center gap-2 text-emerald-600 dark:text-emerald-400 text-sm font-medium">
            <CheckCircle size={16} />
            Registro salvo com sucesso!
          </div>
        )}
      </form>
    </div>
  )
}
