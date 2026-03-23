import { useState, useEffect } from 'react'
export function useTheme() {
  const [dark, setDark] = useState(() => {
    const s = localStorage.getItem('motoboy_theme')
    return s ? s === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('motoboy_theme', dark ? 'dark' : 'light')
  }, [dark])
  return { dark, toggle: () => setDark(d => !d) }
}
