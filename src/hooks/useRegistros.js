import { useState, useEffect } from 'react'

const KEY = 'motoboy_registros'

// Cada entrada salva é uma CORRIDA individual com id único.
// Estrutura: { id, data, km, ganho, gasolina, manutencao }

export function useRegistros() {
  const [registros, setRegistros] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(registros))
  }, [registros])

  // Adiciona SEMPRE uma nova corrida — nunca sobrescreve
  function salvar(reg) {
    const novaEntrada = {
      id: crypto.randomUUID(),   // id único por corrida
      data:       reg.data,
      km:         reg.km,
      ganho:      reg.ganho,
      gasolina:   reg.gasolina,
      manutencao: reg.manutencao,
    }
    setRegistros(prev => [...prev, novaEntrada])
  }

  // Remove uma corrida individual pelo id
  function remover(id) {
    setRegistros(prev => prev.filter(r => r.id !== id))
  }

  // Retorna corridas individuais dos últimos N dias
  function getUltimos(dias) {
    const limite = new Date()
    limite.setDate(limite.getDate() - dias)
    return registros
      .filter(r => new Date(r.data + 'T00:00:00') >= limite)
      .sort((a, b) => a.data.localeCompare(b.data) || 0)
  }

  // Agrupa corridas individuais por dia, somando os valores
  function agruparPorDia(lista) {
    const map = {}
    lista.forEach(r => {
      if (!map[r.data]) {
        map[r.data] = { data: r.data, km: 0, ganho: 0, gasolina: 0, manutencao: 0, corridas: [] }
      }
      map[r.data].km         += r.km
      map[r.data].ganho      += r.ganho
      map[r.data].gasolina   += r.gasolina
      map[r.data].manutencao += r.manutencao
      map[r.data].corridas.push(r)
    })
    return Object.values(map).sort((a, b) => a.data.localeCompare(b.data))
  }

  return { registros, salvar, remover, getUltimos, agruparPorDia }
}