import { useState, useMemo } from 'react'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts'
import { MetricCard } from '../components/MetricCard'
import { fmtMoeda, fmtDataCurta, fmtData } from '../utils/format'
import { TrendingUp, TrendingDown, Fuel, Wrench, Route, Calendar } from 'lucide-react'

// ─── helpers ────────────────────────────────────────────────────────────────
function subtractDays(days) {
  const d = new Date()
  d.setDate(d.getDate() - days)
  return d.toISOString().split('T')[0]
}
function todayISO() { return new Date().toISOString().split('T')[0] }

// ─── Tooltip customizado ────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-xl p-3 text-xs shadow-lg">
      <p className="font-medium text-stone-700 dark:text-stone-300 mb-2">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }} className="mb-0.5">
          {p.name}: {p.name === 'km' ? p.value + ' km' : fmtMoeda(Number(p.value))}
        </p>
      ))}
    </div>
  )
}

// ─── Card de análise com ícone ───────────────────────────────────────────────
function AnaliseItem({ icon: Icon, label, value, sub, color }) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-stone-100 dark:border-stone-800 last:border-0">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${color}`}>
        <Icon size={15} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-stone-500 dark:text-stone-400">{label}</p>
        {sub && <p className="text-xs text-stone-400 dark:text-stone-500">{sub}</p>}
      </div>
      <p className="text-sm font-semibold font-mono text-stone-900 dark:text-stone-100 text-right">{value}</p>
    </div>
  )
}

// ─── Resumo mensal ───────────────────────────────────────────────────────────
function ResumoMensal({ registros }) {
  const porMes = useMemo(() => {
    const map = {}
    registros.forEach(r => {
      const mes = r.data.slice(0, 7) // "2025-03"
      if (!map[mes]) map[mes] = { ganho: 0, gasolina: 0, manutencao: 0, km: 0, dias: 0 }
      map[mes].ganho      += r.ganho
      map[mes].gasolina   += r.gasolina
      map[mes].manutencao += r.manutencao
      map[mes].km         += r.km
      map[mes].dias       += 1
    })
    return Object.entries(map)
      .sort(([a], [b]) => b.localeCompare(a))
      .map(([mes, v]) => ({
        mes,
        label: new Date(mes + '-15').toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }),
        ...v,
        lucro: v.ganho - v.gasolina - v.manutencao,
      }))
  }, [registros])

  if (porMes.length === 0) return null

  return (
    <div className="mt-6">
      <p className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-widest mb-3">Resumo por mês</p>
      <div className="space-y-2">
        {porMes.map(m => (
          <div key={m.mes} className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold capitalize">{m.label}</p>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-stone-400">{m.dias} dia{m.dias !== 1 ? 's' : ''}</span>
                <span className={`text-sm font-semibold font-mono ${m.lucro >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}`}>
                  {fmtMoeda(m.lucro)}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                { label: 'Ganho',    value: fmtMoeda(m.ganho),    color: 'text-emerald-600 dark:text-emerald-400' },
                { label: 'Gasolina', value: fmtMoeda(m.gasolina), color: 'text-orange-500' },
                { label: 'Manutenção',value: fmtMoeda(m.manutencao), color: 'text-yellow-600 dark:text-yellow-400' },
                { label: 'KMs',      value: m.km.toFixed(0)+'km', color: 'text-blue-500' },
              ].map(item => (
                <div key={item.label} className="bg-stone-50 dark:bg-stone-800/50 rounded-xl p-2">
                  <p className="text-xs text-stone-400 dark:text-stone-500 mb-0.5">{item.label}</p>
                  <p className={`text-xs font-mono font-medium ${item.color}`}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Componente principal ────────────────────────────────────────────────────
const PERIODS = [
  { label: 'Hoje',    value: 'hoje' },
  { label: '7 dias',  value: '7' },
  { label: '15 dias', value: '15' },
  { label: '30 dias', value: '30' },
  { label: 'Custom',  value: 'custom' },
]

export function Dashboard({ getUltimos, registros }) {
  const [periodo, setPeriodo] = useState('7')
  const [dataInicio, setDataInicio] = useState(subtractDays(7))
  const [dataFim, setDataFim]       = useState(todayISO())

  // Filtra registros conforme o período selecionado
  const dados = useMemo(() => {
    if (periodo === 'hoje') {
      const hoje = todayISO()
      return registros.filter(r => r.data === hoje)
    }
    if (periodo === 'custom') {
      return registros
        .filter(r => r.data >= dataInicio && r.data <= dataFim)
        .sort((a, b) => a.data.localeCompare(b.data))
    }
    return getUltimos(Number(periodo))
  }, [periodo, dataInicio, dataFim, registros, getUltimos])

  // ── Cálculos principais ──────────────────────────────────────────────────
  const totalGanho    = dados.reduce((s, r) => s + r.ganho, 0)
  const totalGasolina = dados.reduce((s, r) => s + r.gasolina, 0)
  const totalMan      = dados.reduce((s, r) => s + r.manutencao, 0)
  const totalGasto    = totalGasolina + totalMan
  const lucro         = totalGanho - totalGasto
  const totalKm       = dados.reduce((s, r) => s + r.km, 0)
  const diasTrabalhados = dados.length

  const mediaGanhoDia = diasTrabalhados > 0 ? totalGanho / diasTrabalhados : 0
  const mediaKmDia    = diasTrabalhados > 0 ? totalKm / diasTrabalhados : 0
  const ganhoPorKm    = totalKm > 0 ? totalGanho / totalKm : 0
  const lucroPorKm    = totalKm > 0 ? lucro / totalKm : 0
  const margem        = totalGanho > 0 ? (lucro / totalGanho) * 100 : 0

  const melhorDia     = dados.reduce((best, r) => (!best || r.ganho > best.ganho ? r : best), null)
  const maiorKmDia    = dados.reduce((best, r) => (!best || r.km > best.km ? r : best), null)

  // ── Dados para gráficos ──────────────────────────────────────────────────
  const chartData = dados.map(r => ({
    data:       fmtDataCurta(r.data),
    ganho:      r.ganho,
    gasolina:   r.gasolina,
    manutencao: r.manutencao,
    km:         r.km,
    lucro:      r.ganho - r.gasolina - r.manutencao,
  }))

  const pieData = [
    { name: 'Lucro',      value: Math.max(lucro, 0),    color: '#22c55e' },
    { name: 'Gasolina',   value: totalGasolina,          color: '#f97316' },
    { name: 'Manutenção', value: totalMan,               color: '#eab308' },
  ].filter(d => d.value > 0)

  return (
    <div>
      {/* ── Cabeçalho e filtros ── */}
      <div className="mb-5">
        <h2 className="text-lg font-semibold">Dashboard</h2>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {PERIODS.map(p => (
            <button key={p.value} onClick={() => setPeriodo(p.value)}
              className={`px-3 py-1 text-xs font-medium rounded-lg transition-all ${
                periodo === p.value
                  ? 'bg-orange-500 text-white'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-700'
              }`}>
              {p.label}
            </button>
          ))}
        </div>

        {/* Seletor de datas customizadas */}
        {periodo === 'custom' && (
          <div className="flex gap-2 mt-3 items-center flex-wrap">
            <div className="flex items-center gap-1.5">
              <Calendar size={13} className="text-stone-400" />
              <input type="date" value={dataInicio} onChange={e => setDataInicio(e.target.value)}
                className="text-xs px-2.5 py-1.5 rounded-lg border border-stone-200 dark:border-stone-700
                           bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100
                           focus:outline-none focus:ring-2 focus:ring-orange-500/40 focus:border-orange-500" />
            </div>
            <span className="text-xs text-stone-400">até</span>
            <input type="date" value={dataFim} onChange={e => setDataFim(e.target.value)}
              className="text-xs px-2.5 py-1.5 rounded-lg border border-stone-200 dark:border-stone-700
                         bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100
                         focus:outline-none focus:ring-2 focus:ring-orange-500/40 focus:border-orange-500" />
          </div>
        )}
      </div>

      {dados.length === 0 ? (
        <div className="text-center py-16 text-stone-400 dark:text-stone-600">
          <p className="text-sm">Nenhum dado para este período.</p>
          <p className="text-xs mt-1">Adicione registros na aba Registrar.</p>
        </div>
      ) : (
        <>
          {/* ── Cards de resumo ── */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <MetricCard label="Ganho total"   value={fmtMoeda(totalGanho)}  color="green" sub={`${diasTrabalhados} dia${diasTrabalhados !== 1 ? 's' : ''} trabalhado${diasTrabalhados !== 1 ? 's' : ''}`} />
            <MetricCard label="Gastos total"  value={fmtMoeda(totalGasto)}  color="red"   sub={`Gas. ${fmtMoeda(totalGasolina)} · Man. ${fmtMoeda(totalMan)}`} />
            <MetricCard label="Lucro líquido" value={fmtMoeda(lucro)}       color={lucro >= 0 ? 'green' : 'red'} sub={`Margem de ${margem.toFixed(1)}%`} />
            <MetricCard label="KMs rodados"   value={totalKm.toFixed(0) + ' km'} sub={`Média ${mediaKmDia.toFixed(0)} km/dia`} />
          </div>

          {/* ── Painel de análise KM ── */}
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-4 mb-4">
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-widest mb-1">Análise de KM</p>
            <AnaliseItem icon={Route}      label="Total de KMs"      value={totalKm.toFixed(1) + ' km'} color="bg-blue-50 dark:bg-blue-950/40 text-blue-500" />
            <AnaliseItem icon={Route}      label="Média por dia"     value={mediaKmDia.toFixed(1) + ' km'} color="bg-blue-50 dark:bg-blue-950/40 text-blue-500" />
            <AnaliseItem icon={TrendingUp} label="Ganho por km"      value={fmtMoeda(ganhoPorKm)} sub="receita bruta ÷ km" color="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600" />
            <AnaliseItem icon={TrendingUp} label="Lucro por km"      value={fmtMoeda(lucroPorKm)} sub="lucro líquido ÷ km" color="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600" />
            {maiorKmDia && (
              <AnaliseItem icon={Calendar}  label="Maior km em um dia" value={maiorKmDia.km.toFixed(0) + ' km'} sub={fmtData(maiorKmDia.data)} color="bg-blue-50 dark:bg-blue-950/40 text-blue-500" />
            )}
          </div>

          {/* ── Painel de análise financeira ── */}
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-4 mb-6">
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-widest mb-1">Análise financeira</p>
            <AnaliseItem icon={TrendingUp}  label="Receita bruta"     value={fmtMoeda(totalGanho)}    color="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600" />
            <AnaliseItem icon={Fuel}        label="Gasto gasolina"    value={fmtMoeda(totalGasolina)} sub={`${((totalGasolina/totalGanho)*100).toFixed(1)}% da receita`} color="bg-orange-50 dark:bg-orange-950/40 text-orange-500" />
            <AnaliseItem icon={Wrench}      label="Gasto manutenção"  value={fmtMoeda(totalMan)}      sub={`${((totalMan/totalGanho)*100).toFixed(1)}% da receita`}   color="bg-yellow-50 dark:bg-yellow-950/40 text-yellow-600" />
            <AnaliseItem icon={TrendingDown} label="Total de gastos"  value={fmtMoeda(totalGasto)}    sub={`${((totalGasto/totalGanho)*100).toFixed(1)}% da receita`}  color="bg-red-50 dark:bg-red-950/40 text-red-500" />
            <AnaliseItem icon={TrendingUp}  label="Lucro líquido"     value={fmtMoeda(lucro)}         sub={`Margem de ${margem.toFixed(1)}%`}                          color="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600" />
            <AnaliseItem icon={Calendar}    label="Média de ganho/dia" value={fmtMoeda(mediaGanhoDia)} color="bg-stone-50 dark:bg-stone-800/50 text-stone-500" />
            {melhorDia && (
              <AnaliseItem icon={TrendingUp} label="Melhor dia"       value={fmtMoeda(melhorDia.ganho)} sub={fmtData(melhorDia.data)} color="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600" />
            )}
          </div>

          {/* ── Gráfico de barras: ganho vs gastos ── */}
          <p className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-widest mb-3">Ganho vs Gastos por dia</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.15)" />
              <XAxis dataKey="data" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => 'R$' + v} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="ganho"      name="ganho"      fill="#22c55e" radius={[4,4,0,0]} />
              <Bar dataKey="gasolina"   name="gasolina"   fill="#f97316" radius={[4,4,0,0]} />
              <Bar dataKey="manutencao" name="manutenção" fill="#eab308" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-2 mb-6 justify-center flex-wrap">
            {[['#22c55e','Ganho'],['#f97316','Gasolina'],['#eab308','Manutenção']].map(([c,l]) => (
              <span key={l} className="flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
                <span className="w-2.5 h-2.5 rounded-sm" style={{ background: c }} />
                {l}
              </span>
            ))}
          </div>

          {/* ── Gráfico de linha: KMs ── */}
          <p className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-widest mb-3">KMs rodados por dia</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.15)" />
              <XAxis dataKey="data" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => v + 'km'} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="km" name="km" stroke="#3b82f6" strokeWidth={2}
                dot={{ r: 3, fill: '#3b82f6' }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>

          {/* ── Gráfico de pizza: distribuição ── */}
          {pieData.length > 1 && (
            <>
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-widest mt-6 mb-3">Distribuição da receita</p>
              <div className="flex items-center gap-4">
                <ResponsiveContainer width="50%" height={160}>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70}
                      dataKey="value" stroke="none">
                      {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip formatter={(v) => fmtMoeda(v)} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-1 space-y-2">
                  {pieData.map(d => (
                    <div key={d.name} className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5 text-stone-500 dark:text-stone-400">
                        <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: d.color }} />
                        {d.name}
                      </span>
                      <span className="font-mono font-medium text-stone-700 dark:text-stone-300">
                        {totalGanho > 0 ? ((d.value / totalGanho) * 100).toFixed(1) : 0}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ── Resumo mensal ── */}
          <ResumoMensal registros={registros} />
        </>
      )}
    </div>
  )
}
