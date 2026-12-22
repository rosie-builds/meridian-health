import React from 'react'
import { useApp, Link } from '../store'
import { Reveal, Icon, Arrow, Monogram } from './ui'
import { CATEGORIES } from '../data/departments'

export function catName(id) {
  const c = CATEGORIES.find((x) => x.id === id)
  return c || { en: id, ar: id }
}

export function DeptCard({ dept, delay = 0, size = 'md' }) {
  const { pick, t } = useApp()
  return (
    <Reveal delay={delay} className={'dept-card dept-' + size}>
      <Link to={'/departments/' + dept.slug} className="dept-card-inner">
        <div className="dept-card-top">
          <span className="dept-icon">
            <Icon name={dept.icon} />
          </span>
          <span className="dept-cat">{pick(catName(dept.category))}</span>
        </div>
        <h3>{pick(dept.name)}</h3>
        <p>{pick(dept.tagline)}</p>
        <span className="dept-link">
          {t('Explore the department', 'استكشف القسم')}
          <Arrow />
        </span>
      </Link>
    </Reveal>
  )
}

export function FeaturedDeptCard({ dept, delay = 0, big = false }) {
  const { pick, t } = useApp()
  return (
    <Reveal delay={delay} className={'feature-card' + (big ? ' feature-big' : '')}>
      <Link to={'/departments/' + dept.slug} className="feature-inner">
        <img src={dept.image} alt="" loading="lazy" />
        <span className="feature-shade" aria-hidden="true" />
        <span className="feature-body">
          <span className="feature-cat">{pick(catName(dept.category))}</span>
          <span className="feature-title">{pick(dept.name)}</span>
          <span className="feature-text">{pick(dept.tagline)}</span>
          <span className="feature-cta">
            {t('View department', 'عرض القسم')}
            <Arrow />
          </span>
        </span>
      </Link>
    </Reveal>
  )
}

export function DoctorCard({ doctor, delay = 0 }) {
  const { pick, t, lang } = useApp()
  const dept = doctor.dept
  return (
    <Reveal delay={delay} className="doc-card">
      <Link to={'/doctors/' + doctor.slug} className="doc-inner">
        <Monogram name={pick(doctor.name)} photo={doctor.photo} size="lg" />
        <span className="doc-name">{pick(doctor.name)}</span>
        <span className="doc-title">{pick(doctor.title)}</span>
        <span className="doc-meta">
          <span>{pick(doctor.langs).slice(0, 2).join(' · ')}</span>
        </span>
        <span className="doc-cta">
          {t('View profile', 'عرض الملف')}
          <Arrow />
        </span>
      </Link>
    </Reveal>
  )
}

export function ArticleCard({ article, delay = 0 }) {
  const { pick, t } = useApp()
  return (
    <Reveal delay={delay} className="article-card">
      <Link to={'/library/' + article.slug} className="article-inner">
        <span className="article-top">
          <span className="pill pill-soft">{pick(article.cat)}</span>
          <span className="article-read">{article.read} {t('min read', 'دقائق قراءة')}</span>
        </span>
        <h3>{pick(article.title)}</h3>
        <p>{pick(article.excerpt)}</p>
        <span className="article-cta">
          {t('Read', 'اقرأ')}
          <Arrow />
        </span>
      </Link>
    </Reveal>
  )
}

export function MapArt({ seed = 0, label = '', className = '' }) {
  const s = seed % 4
  const streets = [
    'M0 62 H320 M0 128 H320 M0 196 H320 M58 0 V240 M150 0 V240 M232 0 V240',
    'M0 40 H320 M0 110 H320 M0 182 H320 M40 0 V240 M118 0 V240 M210 0 V240 M280 0 V240',
    'M0 78 H320 M0 150 H320 M0 210 H320 M80 0 V240 M190 0 V240 M260 0 V240',
    'M0 54 H320 M0 122 H320 M0 190 H320 M64 0 V240 M146 0 V240 M244 0 V240',
  ]
  const diagonals = ['M0 200 L120 120 L200 160 L320 40', 'M0 30 L110 110 L190 70 L320 180', 'M0 220 L90 140 L210 190 L320 90', 'M0 20 L100 90 L220 60 L320 160']
  return (
    <svg className={'mapart ' + className} viewBox="0 0 320 240" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="320" height="240" className="map-bg" />
      <path d={streets[s]} className="map-street" strokeWidth="7" />
      <path d={streets[s]} className="map-street-thin" strokeWidth="1.6" />
      <path d={diagonals[s]} className="map-road" strokeWidth="9" />
      <path d={diagonals[s]} className="map-road-line" strokeWidth="1.4" />
      <rect x={s % 2 ? 176 : 24} y={s % 2 ? 24 : 150} width="66" height="52" rx="8" className="map-park" />
      <rect x="18" y="18" width="30" height="30" rx="4" className="map-block" />
      <rect x="56" y="18" width="44" height="30" rx="4" className="map-block-2" />
      <rect x="212" y="86" width="38" height="24" rx="4" className="map-block" />
      <rect x="256" y="86" width="46" height="24" rx="4" className="map-block-2" />
      <rect x="96" y="150" width="34" height="34" rx="4" className="map-block-2" />
      <rect x="138" y="150" width="52" height="34" rx="4" className="map-block" />
      <rect x="204" y="158" width="40" height="26" rx="4" className="map-block-2" />
      <rect x="20" y="96" width="26" height="26" rx="4" className="map-block-2" />
      <path d="M0 214 Q 80 196 150 214 T 320 206 L320 240 L0 240 Z" className="map-water" />
      <circle cx="160" cy="120" r="28" className="map-pulse" />
      <circle cx="160" cy="120" r="10" className="map-dot" />
      <circle cx="160" cy="120" r="3.4" className="map-dot-core" />
      {label ? <text x="160" y="106" className="map-label" textAnchor="middle">{label}</text> : null}
    </svg>
  )
}

export function Crumbs({ items }) {
  const { t } = useApp()
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link to="/">{t('Home', 'الرئيسية')}</Link>
      {items.map((it, i) => (
        <span key={i} className="crumb">
          <span className="crumb-sep" aria-hidden="true">/</span>
          {it.to ? <Link to={it.to}>{it.label}</Link> : <span>{it.label}</span>}
        </span>
      ))}
    </nav>
  )
}

export function StatPill({ icon, title, text, delay = 0 }) {
  const { pick } = useApp()
  return (
    <Reveal delay={delay} className="cap">
      <span className="cap-icon">
        <Icon name={icon} />
      </span>
      <h3>{pick(title)}</h3>
      <p>{pick(text)}</p>
    </Reveal>
  )
}
