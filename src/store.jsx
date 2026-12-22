import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'

const Ctx = createContext(null)

function readHash() {
  const raw = window.location.hash.replace(/^#/, '')
  return raw || '/'
}

export function AppProvider({ children }) {
  const boot = (() => {
    try {
      const qp = new URLSearchParams(window.location.search)
      return { theme: qp.get('theme'), lang: qp.get('lang') }
    } catch {
      return { theme: null, lang: null }
    }
  })()

  const [lang, setLangState] = useState(() => {
    try { return boot.lang || localStorage.getItem('mh-lang') || 'en' } catch { return 'en' }
  })
  const [theme, setThemeState] = useState(() => {
    try {
      return (
        boot.theme ||
        localStorage.getItem('mh-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      )
    } catch { return 'light' }
  })
  const [route, setRoute] = useState(readHash)

  useEffect(() => {
    const onHash = () => setRoute(readHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try { localStorage.setItem('mh-lang', lang) } catch {}
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('mh-theme', theme) } catch {}
  }, [theme])

  const setLang = useCallback((l) => setLangState(l), [])
  const toggleTheme = useCallback(() => setThemeState((t) => (t === 'dark' ? 'light' : 'dark')), [])

  const navigate = useCallback((to, opts = {}) => {
    const target = to.startsWith('#') ? to.slice(1) : to
    if (window.location.hash.replace(/^#/, '') === target) {
      if (!opts.keepScroll) window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }
    window.location.hash = target
    if (!opts.keepScroll) window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const value = useMemo(() => {
    const t = (en, ar) => (lang === 'ar' ? ar || en : en)
    const pick = (obj) => {
      if (obj == null) return obj
      if (typeof obj === 'string') return obj
      return (lang === 'ar' && obj.ar) || obj.en || ''
    }
    const [pathPart, queryPart] = route.split('?')
    const path = pathPart.replace(/\/+$/, '') || '/'
    const params = new URLSearchParams(queryPart || '')
    return { lang, setLang, theme, toggleTheme, t, pick, route, path, params, navigate }
  }, [lang, theme, route, setLang, toggleTheme, navigate])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useApp() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useApp outside provider')
  return ctx
}

export function Link({ to, children, className = '', onClick, ...rest }) {
  const { navigate } = useApp()
  return (
    <a
      href={'#' + to}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return
        e.preventDefault()
        if (onClick) onClick(e)
        navigate(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
