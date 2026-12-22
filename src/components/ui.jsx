import React, { useEffect, useRef, useState } from 'react'
import { useApp, Link } from '../store'

/* ---------------- reveal on scroll ---------------- */
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      el.classList.add('in')
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('in')
            io.disconnect()
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={'reveal ' + className} style={{ '--d': delay + 'ms' }} {...rest}>
      {children}
    </Tag>
  )
}

/* ---------------- buttons ---------------- */
export function Btn({ to, href, children, variant = 'solid', className = '', ...rest }) {
  const cls = 'btn btn-' + variant + ' ' + className
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  return <a href={href} className={cls} {...rest}>{children}</a>
}

/* ---------------- section heading ---------------- */
export function SectionHead({ eyebrow, title, lede, action, align = 'start' }) {
  return (
    <div className={'sec-head align-' + align}>
      <div className="sec-head-text">
        {eyebrow ? (
          <Reveal className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            {eyebrow}
          </Reveal>
        ) : null}
        <Reveal delay={60}>
          <h2 className="h2">{title}</h2>
        </Reveal>
        {lede ? (
          <Reveal delay={120}>
            <p className="lede">{lede}</p>
          </Reveal>
        ) : null}
      </div>
      {action ? <Reveal delay={140} className="sec-head-action">{action}</Reveal> : null}
    </div>
  )
}

/* ---------------- animated ECG line ---------------- */
export function Pulse({ className = '', tone = 'accent' }) {
  return (
    <svg className={'pulse pulse-' + tone + ' ' + className} viewBox="0 0 640 64" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <path
        className="pulse-path"
        d="M0 32h120l10 0 8-16 12 34 14-40 12 40 10-18h34l8 0 10-12 12 24 10-12h60l10 0 8-14 12 30 12-34 12 34 10-16h48l10 0 10-10 12 20 10-10h64"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength="1"
      />
    </svg>
  )
}

/* ---------------- marquee ---------------- */
export function Marquee({ items, separator = '·' }) {
  const row = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((item, i) => (
          <span className="marquee-item" key={i}>
            {item}
            <span className="marquee-dot">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------------- monogram avatar ---------------- */
const MONO_TONES = ['#0d4f4a', '#1d6b62', '#2a7f74', '#135a54', '#256e66', '#0f5a52']
export function Monogram({ name, size = 'md', photo }) {
  const initials = name
    .replace(/^(Dr|Professor|Prof)\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
  const tone = MONO_TONES[name.length % MONO_TONES.length]
  if (photo) {
    return (
      <span className={'mono mono-' + size + ' mono-photo'}>
        <img src={photo} alt={name} loading="lazy" />
      </span>
    )
  }
  return (
    <span className={'mono mono-' + size} style={{ background: tone }} aria-hidden="true">
      {initials}
    </span>
  )
}

/* ---------------- icon set (monoline, hand drawn) ---------------- */
const P = {
  heart: <path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9z" />,
  pulse: <path d="M3 12h4l2-5 3 10 2-5h7" />,
  brain: (
    <>
      <path d="M9 5.5A3.5 3.5 0 0 0 5.6 9 3 3 0 0 0 5 14.6 3.2 3.2 0 0 0 8 19h1.5V5.5z" />
      <path d="M15 5.5A3.5 3.5 0 0 1 18.4 9 3 3 0 0 1 19 14.6 3.2 3.2 0 0 1 16 19h-1.5V5.5z" />
      <path d="M9 5.5h6M12 4v16" />
    </>
  ),
  bone: <path d="M7 7a2 2 0 1 1 2.5-2.5l5 5A2 2 0 1 1 17 17l-5-5A2 2 0 1 1 7 7zM4.5 12a2 2 0 1 1 2 2M12 19.5a2 2 0 1 0 2-2" />,
  child: (
    <>
      <circle cx="12" cy="7" r="3" />
      <path d="M7 21v-3a5 5 0 0 1 10 0v3M9 7.5h.01M15 7.5h.01" />
    </>
  ),
  woman: (
    <>
      <circle cx="12" cy="6" r="3" />
      <path d="M12 9v6m-4 6 4-6 4 6" />
    </>
  ),
  stomach: <path d="M9 4v5a5 5 0 0 0 5 5h1a4 4 0 0 1 0 8H9M7 4h5" />,
  lungs: <path d="M12 4v9M12 9c0-2-1.5-3-3-3s-3 2-3 5v3a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M12 9c0-2 1.5-3 3-3s3 2 3 5v3a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2" />,
  kidney: <path d="M13 5c3 0 4 2.5 4 5.5S15.5 19 12.5 19c-1.4 0-2-1-2-2.2 0-1.6 1.5-2.3 1.5-4S11 9.6 11 7.4C11 6 11.7 5 13 5z" />,
  eye: (
    <>
      <path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="2.6" />
    </>
  ),
  ear: <path d="M8 9a4 4 0 1 1 8 0c0 3-3 3.5-3 6a2.5 2.5 0 0 1-4.8.9M11 21a4 4 0 0 0 4-4" />,
  skin: <path d="M4 8c2.5 0 3-2 5.5-2S12.5 8 15 8s3-1.5 5-1.5M4 13c2.5 0 3-2 5.5-2S12.5 13 15 13s3-1.5 5-1.5M4 18c2.5 0 3-2 5.5-2S12.5 18 15 18s3-1.5 5-1.5" />,
  hormone: (
    <>
      <path d="M9 3h6M10 3v5l-3 6a4 4 0 0 0 3.6 6h2.8A4 4 0 0 0 17 14l-3-6V3" />
      <path d="M7.5 14h9" />
    </>
  ),
  mind: <path d="M12 20a8 8 0 1 1 8-8c0 2.5-1.5 4-3 4.6V20H8v-3.4C6.5 16 5 14.5 5 12" />,
  cross: (
    <>
      <path d="M12 3v18M3 12h18" />
    </>
  ),
  scan: (
    <>
      <path d="M4 8V6a2 2 0 0 1 2-2h2M20 8V6a2 2 0 0 0-2-2h-2M4 16v2a2 2 0 0 0 2 2h2M20 16v2a2 2 0 0 1-2 2h-2" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  move: <path d="M4 17c3 0 4-3 7-3s4 3 7 3M6 8h4M8 6v4M15 7h4M17 5v4" />,
  tooth: <path d="M8 4c-2 0-3 1.6-3 4 0 3 1 4 1.5 7 .3 1.6.7 4 2 4s1-3 2.5-3 1.2 3 2.5 3 1.7-2.4 2-4c.5-3 1.5-4 1.5-7 0-2.4-1-4-3-4-1.4 0-2 1-3 1s-1.6-1-3-1z" />,
  lab: (
    <>
      <path d="M9 3h6M10 3v6l-4 8a2 2 0 0 0 1.8 3h8.4A2 2 0 0 0 18 17l-4-8V3" />
      <path d="M7.5 15h9" />
    </>
  ),
}

export function Icon({ name, className = '' }) {
  return (
    <svg className={'icon ' + className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[name] || P.cross}
    </svg>
  )
}

/* ---------------- small arrow ---------------- */
export function Arrow({ className = '' }) {
  return (
    <svg className={'arrow ' + className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

/* ---------------- theme + language toggles ---------------- */
export function ThemeToggle() {
  const { theme, toggleTheme, t } = useApp()
  return (
    <button className="toggle" onClick={toggleTheme} aria-label={t('Switch to dark mode', 'التبديل إلى الوضع الداكن')} title={t('Light / dark', 'فاتح / داكن')}>
      <span className={'toggle-knob ' + theme} />
      <svg className="toggle-ico sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19" />
      </svg>
      <svg className="toggle-ico moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
      </svg>
    </button>
  )
}

export function LangToggle() {
  const { lang, setLang } = useApp()
  return (
    <div className="langtoggle" role="group" aria-label="Language">
      <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>EN</button>
      <button className={lang === 'ar' ? 'on' : ''} onClick={() => setLang('ar')} aria-pressed={lang === 'ar'}>ع</button>
    </div>
  )
}

/* ---------------- scroll progress ---------------- */
export function ScrollProgress() {
  const [w, setW] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setW(max > 0 ? (h.scrollTop / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return <div className="progress" style={{ transform: 'scaleX(' + w / 100 + ')' }} aria-hidden="true" />
}

/* ---------------- page shell ---------------- */
export function PageHead({ eyebrow, title, lede, children }) {
  const { t } = useApp()
  return (
    <header className="page-head">
      <div className="wrap">
        {eyebrow ? (
          <Reveal className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            {eyebrow}
          </Reveal>
        ) : null}
        <Reveal delay={60}>
          <h1 className="h1">{title}</h1>
        </Reveal>
        {lede ? (
          <Reveal delay={120}>
            <p className="lede wide">{lede}</p>
          </Reveal>
        ) : null}
        {children ? <Reveal delay={160}>{children}</Reveal> : null}
      </div>
    </header>
  )
}
