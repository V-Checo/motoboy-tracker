export function fmtMoeda(valor) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor)
}
export function fmtData(dataStr) {
  const [ano, mes, dia] = dataStr.split('-')
  return `${dia}/${mes}/${ano}`
}
export function fmtDataCurta(dataStr) {
  const [, mes, dia] = dataStr.split('-')
  return `${dia}/${mes}`
}
export function hojeISO() {
  return new Date().toISOString().split('T')[0]
}
