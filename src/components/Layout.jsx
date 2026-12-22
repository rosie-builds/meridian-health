import React, { useEffect, useState } from 'react'
import { useApp, Link } from '../store'
import { ThemeToggle, LangToggle, Pulse, Arrow, Icon } from './ui'

const NAV = [
  { to: '/departments', en: 'Departments', ar: 'الأقسام' },
  { to: '/doctors', en: 'Find a doctor', ar: 'ابحث عن طبيب' },
  { to: '/book', en: 'Appointments', ar: 'المواعيد' },
  { to: '/emergency', en: 'Emergency', ar: 'الطوارئ' },
  { to: '/patients', en: 'Patients', ar: 'المرضى' },
  { to: '/library', en: 'Health library', ar: 'المكتبة الصحية' },
  { to: '/about', en: 'About', ar: 'عن ميريديان' },
]

export function Nav() {
  const { t, path, lang } = useApp()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [path])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const isActive = (to) => path === to || path.startsWith(to + '/')

  return (
    <>
      <div className="topbar">
        <div className="wrap topbar-inner">
          <span className="topbar-emergency">
            <span className="dot-live" aria-hidden="true" />
            <span className="topbar-label">{t('Emergency department open 24/7', 'قسم الطوارئ مفتوح ٢٤/٧')}</span>
            <a href="tel:+442055500100" className="topbar-phone">+44 20 5550 0100</a>
          </span>
          <span className="topbar-right">
            <span className="topbar-note">{t('London · Dubai · Cairo · Singapore', 'لندن · دبي · القاهرة · سنغافورة')}</span>
            <LangToggle />
            <ThemeToggle />
          </span>
        </div>
      </div>

      <header className={'nav' + (scrolled ? ' nav-scrolled' : '')}>
        <div className="wrap nav-inner">
          <Link to="/" className="brand" aria-label="Meridian Health — home">
            <span className="brand-mark" aria-hidden="true">
              <Pulse />
            </span>
            <span className="brand-text">
              <span className="brand-name">MERIDIAN</span>
              <span className="brand-sub">{t('HEALTH GROUP', 'مجموعة ميريديان الصحية')}</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label={t('Primary', 'التنقل الرئيسي')}>
            {NAV.map((item) => (
              <Link key={item.to} to={item.to} className={'nav-link' + (isActive(item.to) ? ' active' : '')}>
                {lang === 'ar' ? item.ar : item.en}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <Link to="/book" className="btn btn-solid btn-sm nav-cta">
              {t('Book an appointment', 'احجز موعدًا')}
              <Arrow />
            </Link>
            <button className={'burger' + (open ? ' open' : '')} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t('Menu', 'القائمة')}>
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={'drawer' + (open ? ' open' : '')} aria-hidden={!open}>
        <div className="drawer-inner">
          <nav className="drawer-links">
            {NAV.map((item, i) => (
              <Link key={item.to} to={item.to} className="drawer-link" style={{ '--i': i }}>
                <span className="drawer-index">{String(i + 1).padStart(2, '0')}</span>
                {lang === 'ar' ? item.ar : item.en}
                <Arrow />
              </Link>
            ))}
            <Link to="/locations" className="drawer-link" style={{ '--i': NAV.length }}>
              <span className="drawer-index">{String(NAV.length + 1).padStart(2, '0')}</span>
              {t('Locations', 'المواقع')}
              <Arrow />
            </Link>
            <Link to="/contact" className="drawer-link" style={{ '--i': NAV.length + 1 }}>
              <span className="drawer-index">{String(NAV.length + 2).padStart(2, '0')}</span>
              {t('Contact', 'تواصل معنا')}
              <Arrow />
            </Link>
          </nav>
          <div className="drawer-foot">
            <a href="tel:+442055500100" className="drawer-emergency">
              <Icon name="cross" />
              <span>
                <em>{t('Emergency, 24 hours', 'الطوارئ، ٢٤ ساعة')}</em>
                +44 20 5550 0100
              </span>
            </a>
            <div className="drawer-toggles">
              <LangToggle />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export function Footer() {
  const { t, lang } = useApp()
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-brand-mark">
              <span className="brand-name">MERIDIAN</span>
              <span className="brand-sub">{t('HEALTH GROUP', 'مجموعة ميريديان الصحية')}</span>
            </div>
            <p>
              {t(
                'A group of academic medical campuses in London, Dubai, Cairo and Singapore. Consultant-led care, diagnostics under one roof, and an international desk for patients who travel.',
                'مجموعة من الحرم الطبية الأكاديمية في لندن ودبي والقاهرة وسنغافورة. رعاية بإشراف استشاري، وتشخيص تحت سقف واحد، ومكتب دولي للمرضى المسافرين.'
              )}
            </p>
            <div className="footer-emergency">
              <span className="dot-live" aria-hidden="true" />
              <a href="tel:+442055500100">+44 20 5550 0100</a>
              <span>{t('Emergency, 24/7', 'الطوارئ، ٢٤/٧')}</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>{t('Care', 'الرعاية')}</h4>
            <Link to="/departments">{t('Departments & centres', 'الأقسام والمراكز')}</Link>
            <Link to="/doctors">{t('Find a doctor', 'ابحث عن طبيب')}</Link>
            <Link to="/book">{t('Book an appointment', 'احجز موعدًا')}</Link>
            <Link to="/emergency">{t('Emergency & urgent care', 'الطوارئ والرعاية العاجلة')}</Link>
          </div>

          <div className="footer-col">
            <h4>{t('Patients', 'المرضى')}</h4>
            <Link to="/patients">{t('Visiting Meridian', 'زيارة ميريديان')}</Link>
            <Link to="/insurance">{t('Insurance & billing', 'التأمين والفواتير')}</Link>
            <Link to="/international">{t('International patients', 'المرضى الدوليون')}</Link>
            <Link to="/portal">{t('Patient portal', 'بوابة المريض')}</Link>
          </div>

          <div className="footer-col">
            <h4>{t('About', 'عن المجموعة')}</h4>
            <Link to="/about">{t('Who we are', 'من نحن')}</Link>
            <Link to="/locations">{t('Locations', 'المواقع')}</Link>
            <Link to="/news">{t('Newsroom', 'الأخبار')}</Link>
            <Link to="/library">{t('Health library', 'المكتبة الصحية')}</Link>
            <Link to="/contact">{t('Contact', 'تواصل معنا')}</Link>
          </div>
        </div>

        <div className="footer-legal">
          <p>
            {lang === 'ar'
              ? 'ميريديان هيلث علامة خيالية أُنشئت لعرض هذا التصميم. المحتوى والأطباء والأسعار والأرقام أمثلة توضيحية وليست نصيحة طبية أو عرضًا حقيقيًا.'
              : 'Meridian Health is a fictional brand created for this design demonstration. Content, clinicians, prices and figures are sample data — not medical advice and not a real offer.'}
          </p>
          <p>
            {t('In an emergency call your local emergency number.', 'في حالة الطوارئ اتصل برقم الطوارئ في بلدك.')}
          </p>
          <span className="footer-copy">© 2026 Meridian Health — design demonstration</span>
        </div>
      </div>
    </footer>
  )
}
