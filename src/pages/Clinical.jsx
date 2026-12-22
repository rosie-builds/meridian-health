import React, { useMemo, useState } from 'react'
import { useApp, Link } from '../store'
import { Reveal, Btn, SectionHead, PageHead, Icon, Arrow, Monogram, Pulse } from '../components/ui'
import { DeptCard, DoctorCard, Crumbs, catName } from '../components/cards'
import { DEPARTMENTS, CATEGORIES, deptBySlug } from '../data/departments'
import { DOCTORS, doctorBySlug, doctorsByDept, nextAvailable, slotsFor } from '../data/doctors'
import { LOCATIONS, INSURERS } from '../data/content'

/* ============================ departments ============================ */

export function Departments() {
  const { t, pick } = useApp()
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')

  const list = DEPARTMENTS.filter((d) => {
    const inCat = cat === 'all' || d.category === cat
    const hay = (pick(d.name) + ' ' + pick(d.tagline) + ' ' + pick(d.treats).join(' ')).toLowerCase()
    return inCat && (q.trim() === '' || hay.includes(q.trim().toLowerCase()))
  })

  return (
    <>
      <PageHead
        eyebrow={t('Clinical services', 'الخدمات الإكلينيكية')}
        title={t('Eighteen departments, one corridor.', 'ثمانية عشر قسمًا في ممر واحد.')}
        lede={t(
          'Each department runs its own clinics and has its own consultants, but shares imaging, laboratories and theatres — so a referral between two specialties is a walk, not a new referral letter.',
          'كل قسم يدير عياداته ولديه استشاريوه، لكنه يتشارك التصوير والمختبرات وغرف العمليات — فالإحالة بين تخصصين تصبح مشيًا قصيرًا لا خطابًا جديدًا.'
        )}
      >
        <div className="filters">
          <div className="chips">
            <button className={'chip' + (cat === 'all' ? ' on' : '')} onClick={() => setCat('all')}>
              {t('All departments', 'كل الأقسام')}
            </button>
            {CATEGORIES.map((c) => (
              <button key={c.id} className={'chip' + (cat === c.id ? ' on' : '')} onClick={() => setCat(c.id)}>
                {pick(c)}
              </button>
            ))}
          </div>
          <label className="search">
            <Icon name="scan" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t('Search a condition or department', 'ابحث عن حالة أو قسم')}
              aria-label={t('Search departments', 'ابحث في الأقسام')}
            />
          </label>
        </div>
      </PageHead>

      <section className="section section-tight">
        <div className="wrap">
          <div className="dept-grid">
            {list.map((d, i) => (
              <DeptCard key={d.slug} dept={d} delay={(i % 6) * 50} />
            ))}
          </div>
          {list.length === 0 ? <p className="empty">{t('No department matches that search.', 'لا يوجد قسم مطابق لهذا البحث.')}</p> : null}
        </div>
      </section>
    </>
  )
}

export function DepartmentDetail({ slug }) {
  const { t, pick } = useApp()
  const dept = deptBySlug(slug)
  if (!dept) return <NotFound />
  const team = doctorsByDept(dept.slug)
  const related = DEPARTMENTS.filter((d) => d.category === dept.category && d.slug !== dept.slug)

  return (
    <>
      <section className="dept-hero">
        <div className="wrap">
          <Crumbs items={[{ label: t('Departments', 'الأقسام'), to: '/departments' }, { label: pick(dept.name) }]} />
          <div className="dept-hero-grid">
            <div>
              <Reveal className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                {pick(catName(dept.category))}
              </Reveal>
              <Reveal delay={60}>
                <h1 className="h1">{pick(dept.name)}</h1>
              </Reveal>
              <Reveal delay={120}>
                <p className="lede wide">{pick(dept.tagline)}</p>
              </Reveal>
              <Reveal delay={180} className="hero-actions">
                <Btn to={'/book?dept=' + dept.slug} variant="solid">{t('Book in this department', 'احجز في هذا القسم')}<Arrow /></Btn>
                <Btn to="/doctors" variant="ghost">{t('See the consultants', 'تعرّف على الاستشاريين')}</Btn>
              </Reveal>
            </div>
            <Reveal delay={100} className="dept-hero-media">
              <img src={dept.image} alt="" />
              <span className="dept-hero-icon"><Icon name={dept.icon} /></span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap dept-body">
          <div className="dept-prose">
            <Reveal>
              <h2 className="h3">{t('The department', 'القسم')}</h2>
              {pick(dept.overview).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Reveal>
            <Reveal delay={80} className="two-col">
              <div>
                <h3 className="h4">{t('What we treat', 'ما نعالجه')}</h3>
                <ul className="list-lines">
                  {pick(dept.treats).map((x, i) => (
                    <li key={i}>{x}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="h4">{t('Services', 'الخدمات')}</h3>
                <ul className="list-lines">
                  {pick(dept.services).map((x, i) => (
                    <li key={i}>{x}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={120} className="note">
              <Icon name="mind" />
              <p>
                {t(
                  'Not sure whether you need this department? Call the appointments team on +44 20 5550 0100 and describe the problem — they will route you or tell you to see your family doctor first.',
                  'لست متأكدًا من حاجتك لهذا القسم؟ اتصل بفريق المواعيد على ‎+44 20 5550 0100‎ وصف المشكلة — سيوجّهونك أو ينصحونك بزيارة طبيبك أولًا.'
                )}
              </p>
            </Reveal>
          </div>

          <aside className="dept-side">
            <Reveal className="side-card">
              <h3>{t('Consultants', 'الاستشاريون')}</h3>
              {team.length ? (
                <ul className="side-docs">
                  {team.map((d) => (
                    <li key={d.slug}>
                      <Link to={'/doctors/' + d.slug}>
                        <Monogram name={pick(d.name)} photo={d.photo} size="sm" />
                        <span>
                          <strong>{pick(d.name)}</strong>
                          <em>{pick(d.title).split('·')[0]}</em>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>{t('Consultant profiles are being updated. Call the department for the current clinic list.', 'تُحدَّث ملفات الاستشاريين. اتصل بالقسم لقائمة العيادات الحالية.')}</p>
              )}
              <Btn to={'/book?dept=' + dept.slug} variant="solid" className="btn-full">{t('Book', 'احجز')}<Arrow /></Btn>
            </Reveal>
            <Reveal delay={80} className="side-card side-quiet">
              <h3>{t('Where this runs', 'أين يُقدَّم')}</h3>
              <ul className="side-locs">
                {LOCATIONS.filter((l) => l.depts.includes(dept.slug)).map((l) => (
                  <li key={l.id}>
                    <strong>{pick(l.city)}</strong>
                    <span>{pick(l.name)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>
        </div>
      </section>

      {related.length ? (
        <section className="section section-tint">
          <div className="wrap">
            <SectionHead eyebrow={t('Related', 'ذات صلة')} title={t('Departments that work with this one.', 'أقسام تعمل مع هذا القسم.')} />
            <div className="dept-grid">
              {related.map((d, i) => (
                <DeptCard key={d.slug} dept={d} delay={i * 60} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}

/* ============================ doctors ============================ */

export function Doctors() {
  const { t, pick } = useApp()
  const [q, setQ] = useState('')
  const [dept, setDept] = useState('all')
  const [lang, setLang] = useState('all')
  const [loc, setLoc] = useState('all')

  const allLangs = useMemo(() => {
    const set = new Set()
    DOCTORS.forEach((d) => pick(d.langs).forEach((l) => set.add(l)))
    return Array.from(set).sort()
  }, [pick])

  const list = DOCTORS.filter((d) => {
    const hay = (pick(d.name) + ' ' + pick(d.title) + ' ' + pick(d.focus).join(' ')).toLowerCase()
    if (q.trim() && !hay.includes(q.trim().toLowerCase())) return false
    if (dept !== 'all' && d.dept !== dept) return false
    if (lang !== 'all' && !pick(d.langs).includes(lang)) return false
    if (loc !== 'all' && !d.locations.includes(loc)) return false
    return true
  })

  return (
    <>
      <PageHead
        eyebrow={t('Find a doctor', 'ابحث عن طبيب')}
        title={t('Search by name, specialty or language.', 'ابحث بالاسم أو التخصص أو اللغة.')}
        lede={t(
          'Every consultant here holds a substantive post at Meridian and runs clinics at the campuses listed. Availability shown is the next clinic slot, not a call-centre estimate.',
          'كل استشاري هنا يشغل وظيفة دائمة في ميريديان ويدير عيادات في المواقع المذكورة. والموعد المعروض هو أقرب موعد عيادة فعلي.'
        )}
      >
        <div className="filters filters-docs">
          <label className="search">
            <Icon name="scan" />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('Name, specialty or condition', 'الاسم أو التخصص أو الحالة')} aria-label={t('Search consultants', 'ابحث في الاستشاريين')} />
          </label>
          <label className="select">
            <span>{t('Department', 'القسم')}</span>
            <select value={dept} onChange={(e) => setDept(e.target.value)}>
              <option value="all">{t('All departments', 'كل الأقسام')}</option>
              {DEPARTMENTS.map((d) => (
                <option key={d.slug} value={d.slug}>{pick(d.name)}</option>
              ))}
            </select>
          </label>
          <label className="select">
            <span>{t('Language', 'اللغة')}</span>
            <select value={lang} onChange={(e) => setLang(e.target.value)}>
              <option value="all">{t('Any language', 'أي لغة')}</option>
              {allLangs.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </label>
          <label className="select">
            <span>{t('Campus', 'الموقع')}</span>
            <select value={loc} onChange={(e) => setLoc(e.target.value)}>
              <option value="all">{t('Any campus', 'أي موقع')}</option>
              {LOCATIONS.map((l) => (
                <option key={l.id} value={l.id}>{pick(l.city)}</option>
              ))}
            </select>
          </label>
        </div>
      </PageHead>

      <section className="section section-tight">
        <div className="wrap">
          <p className="result-count">
            {list.length} {t('consultants', 'استشاريًا')}
          </p>
          <div className="doc-grid doc-grid-wide">
            {list.map((d, i) => (
              <DoctorCard key={d.slug} doctor={d} delay={(i % 6) * 40} />
            ))}
          </div>
          {list.length === 0 ? <p className="empty">{t('Nothing matches those filters. Try clearing one.', 'لا نتائج لهذه المرشحات. جرّب إزالة أحدها.')}</p> : null}
        </div>
      </section>
    </>
  )
}

export function DoctorDetail({ slug }) {
  const { t, pick, lang } = useApp()
  const doc = doctorBySlug(slug)
  if (!doc) return <NotFound />
  const dept = deptBySlug(doc.dept)
  const next = nextAvailable(doc.slug)
  const dateLabel = next.date.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
  const others = DOCTORS.filter((d) => d.dept === doc.dept && d.slug !== doc.slug).slice(0, 3)

  return (
    <>
      <section className="section section-tight">
        <div className="wrap">
          <Crumbs items={[{ label: t('Doctors', 'الأطباء'), to: '/doctors' }, { label: pick(doc.name) }]} />
          <div className="profile">
            <Reveal className="profile-media">
              <Monogram name={pick(doc.name)} photo={doc.photo} size="xl" />
              <div className="profile-card">
                <span className="profile-card-label">{t('Next clinic', 'أقرب عيادة')}</span>
                <strong>{dateLabel}</strong>
                <span className="profile-card-time">{next.time}</span>
                <Btn to={'/book?doctor=' + doc.slug} variant="solid" className="btn-full">{t('Book this slot', 'احجز هذا الموعد')}<Arrow /></Btn>
              </div>
            </Reveal>
            <div className="profile-body">
              <Reveal className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                {dept ? pick(dept.name) : ''}
              </Reveal>
              <Reveal delay={60}>
                <h1 className="h1">{pick(doc.name)}</h1>
              </Reveal>
              <Reveal delay={100}>
                <p className="profile-title">{pick(doc.title)}</p>
              </Reveal>
              <Reveal delay={140}>
                <p className="lede">{pick(doc.bio)}</p>
              </Reveal>
              <Reveal delay={180} className="profile-grid">
                <div>
                  <h3 className="h4">{t('Clinical focus', 'الاهتمام الإكلينيكي')}</h3>
                  <ul className="list-lines">
                    {pick(doc.focus).map((f, i) => <li key={i}>{f}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="h4">{t('Training', 'التدريب')}</h3>
                  <ul className="list-lines">
                    {pick(doc.training).map((f, i) => <li key={i}>{f}</li>)}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={220} className="profile-meta">
                <div><span>{t('Languages', 'اللغات')}</span><strong>{pick(doc.langs).join(' · ')}</strong></div>
                <div><span>{t('Clinics', 'العيادات')}</span><strong>{pick(doc.clinics)}</strong></div>
                <div>
                  <span>{t('Campuses', 'المواقع')}</span>
                  <strong>{doc.locations.map((id) => pick(LOCATIONS.find((l) => l.id === id).city)).join(' · ')}</strong>
                </div>
              </Reveal>
              <Reveal delay={260} className="hero-actions">
                <Btn to={'/book?doctor=' + doc.slug} variant="solid">{t('Book an appointment', 'احجز موعدًا')}<Arrow /></Btn>
                <Btn to="/contact" variant="ghost">{t('Ask a question first', 'اسأل سؤالًا أولًا')}</Btn>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {others.length ? (
        <section className="section section-tint">
          <div className="wrap">
            <SectionHead eyebrow={t('Also in this department', 'أيضًا في هذا القسم')} title={t('Other consultants', 'استشاريون آخرون')} />
            <div className="doc-grid">
              {others.map((d, i) => <DoctorCard key={d.slug} doctor={d} delay={i * 60} />)}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}

/* ============================ booking ============================ */

function isoDate(d) {
  return d.toISOString().slice(0, 10)
}

function nextDays(count) {
  const out = []
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  while (out.length < count) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() !== 5) out.push(new Date(d)) // Friday closed in this sample calendar
  }
  return out
}

export function Book() {
  const { t, pick, params, lang, navigate } = useApp()
  const [step, setStep] = useState(1)
  const [deptSlug, setDeptSlug] = useState(params.get('dept') || '')
  const [doctorSlug, setDoctorSlug] = useState(params.get('doctor') || '')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [form, setForm] = useState({ name: '', email: '', phone: '', dob: '', reason: '', insurer: 'self', patient: 'new' })
  const [errors, setErrors] = useState({})
  const [ref] = useState(() => 'MH-' + Math.random().toString(36).slice(2, 7).toUpperCase())

  const days = useMemo(() => nextDays(10), [])
  const doc = doctorSlug ? doctorBySlug(doctorSlug) : null
  const dept = deptSlug ? deptBySlug(deptSlug) : doc ? deptBySlug(doc.dept) : null
  const slots = doctorSlug && date ? slotsFor(doctorSlug, date) : []

  const canNext = step === 1 ? Boolean(deptSlug || doctorSlug) : step === 2 ? Boolean(date && time) : true

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = t('Enter the patient’s full name', 'أدخل الاسم الكامل للمريض')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t('Enter a valid email address', 'أدخل بريدًا إلكترونيًا صحيحًا')
    if (form.phone.replace(/\D/g, '').length < 7) e.phone = t('Enter a phone number we can reach you on', 'أدخل رقم هاتف يمكننا الوصول إليه')
    if (!form.reason.trim()) e.reason = t('Tell the clinician briefly why you are coming', 'اذكر بإيجاز سبب الزيارة')
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function downloadIcs() {
    const d = date.replace(/-/g, '')
    const start = time.replace(':', '') + '00'
    const endHour = String(Number(time.slice(0, 2)) + 1).padStart(2, '0')
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Meridian Health//Appointments//EN',
      'BEGIN:VEVENT',
      'UID:' + ref + '@meridian.health',
      'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z',
      'DTSTART:' + d + 'T' + start,
      'DTEND:' + d + 'T' + endHour + time.slice(3) + '00',
      'SUMMARY:' + (doc ? 'Meridian appointment — ' + pick(doc.name) : 'Meridian appointment'),
      'LOCATION:Meridian Central, 1 Meridian Way, London W1',
      'DESCRIPTION:Reference ' + ref + '. Please arrive 15 minutes early with photo ID and your insurance details.',
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n')
    const blob = new Blob([ics], { type: 'text/calendar' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'meridian-' + ref + '.ics'
    a.click()
    URL.revokeObjectURL(url)
  }

  const stepNames = [
    { n: 1, en: 'Specialty', ar: 'التخصص' },
    { n: 2, en: 'Date & time', ar: 'التاريخ والوقت' },
    { n: 3, en: 'Your details', ar: 'بياناتك' },
    { n: 4, en: 'Confirm', ar: 'تأكيد' },
  ]

  return (
    <>
      <PageHead
        eyebrow={t('Appointments', 'المواعيد')}
        title={t('Book a consultant clinic.', 'احجز عيادة استشاري.')}
        lede={t(
          'Four steps and about two minutes. You will get a reference and a calendar file, and the clinic will confirm by email within one working day.',
          'أربع خطوات ونحو دقيقتين. ستحصل على رقم مرجعي وملف تقويم، وتؤكد العيادة بالبريد خلال يوم عمل واحد.'
        )}
      />

      <section className="section section-tight">
        <div className="wrap booking">
          <div className="booking-main">
            <ol className="stepper">
              {stepNames.map((s) => (
                <li key={s.n} className={'stepper-item' + (step === s.n ? ' current' : '') + (step > s.n ? ' done' : '')}>
                  <span className="stepper-num">{step > s.n ? '✓' : s.n}</span>
                  <span className="stepper-label">{pick(s)}</span>
                </li>
              ))}
            </ol>

            {step === 1 ? (
              <div className="step-panel">
                <h2 className="h3">{t('Which department?', 'أي قسم؟')}</h2>
                <div className="dept-pick">
                  {DEPARTMENTS.map((d) => (
                    <button
                      key={d.slug}
                      className={'pick-card' + (deptSlug === d.slug ? ' on' : '')}
                      onClick={() => { setDeptSlug(d.slug); setDoctorSlug(''); setDate(''); setTime('') }}
                    >
                      <span className="pick-icon"><Icon name={d.icon} /></span>
                      <span className="pick-name">{pick(d.short)}</span>
                    </button>
                  ))}
                </div>

                {deptSlug ? (
                  <div className="doctor-pick">
                    <h3 className="h4">{t('Choose a consultant, or take the first available', 'اختر استشاريًا أو أقرب موعد متاح')}</h3>
                    <div className="doctor-pick-grid">
                      <button
                        className={'pick-doc' + (doctorSlug === '' ? ' on' : '')}
                        onClick={() => { setDoctorSlug(''); setDate(''); setTime('') }}
                      >
                        <span className="pick-doc-mark"><Icon name="pulse" /></span>
                        <span>
                          <strong>{t('First available', 'أقرب موعد متاح')}</strong>
                          <em>{t('The next clinic slot in this department', 'أقرب موعد في هذا القسم')}</em>
                        </span>
                      </button>
                      {doctorsByDept(deptSlug).map((d) => (
                        <button
                          key={d.slug}
                          className={'pick-doc' + (doctorSlug === d.slug ? ' on' : '')}
                          onClick={() => { setDoctorSlug(d.slug); setDate(''); setTime('') }}
                        >
                          <Monogram name={pick(d.name)} photo={d.photo} size="sm" />
                          <span>
                            <strong>{pick(d.name)}</strong>
                            <em>{pick(d.title).split('·')[0]}</em>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

            {step === 2 ? (
              <div className="step-panel">
                <h2 className="h3">{t('Pick a day and a time.', 'اختر يومًا ووقتًا.')}</h2>
                <div className="day-row">
                  {days.map((d) => {
                    const v = isoDate(d)
                    return (
                      <button key={v} className={'day' + (date === v ? ' on' : '')} onClick={() => { setDate(v); setTime('') }}>
                        <span className="day-dow">{d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'short' })}</span>
                        <span className="day-num">{d.getDate()}</span>
                        <span className="day-mon">{d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { month: 'short' })}</span>
                      </button>
                    )
                  })}
                </div>
                {date ? (
                  slots.length ? (
                    <div className="slot-grid">
                      {slots.map((s) => (
                        <button key={s} className={'slot' + (time === s ? ' on' : '')} onClick={() => setTime(s)}>{s}</button>
                      ))}
                    </div>
                  ) : (
                    <p className="empty">{t('No slots left that day. Try another date.', 'لا مواعيد متبقية في هذا اليوم. جرّب تاريخًا آخر.')}</p>
                  )
                ) : (
                  <p className="hint">{t('Choose a date to see clinic times.', 'اختر تاريخًا لعرض أوقات العيادة.')}</p>
                )}
                <p className="fineprint">
                  {t('Times shown are in the campus’s local time. Slots are held for 15 minutes while you finish booking.', 'الأوقات بتوقيت الموقع المحلي. يُحجز الموعد لمدة ١٥ دقيقة أثناء إكمال الحجز.')}
                </p>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="step-panel">
                <h2 className="h3">{t('Who is the appointment for?', 'لمن الموعد؟')}</h2>
                <div className="form-grid">
                  <label className="field">
                    <span>{t('Full name', 'الاسم الكامل')}</span>
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t('As it appears on your ID', 'كما يظهر في هويتك')} />
                    {errors.name ? <em className="err">{errors.name}</em> : null}
                  </label>
                  <label className="field">
                    <span>{t('Email', 'البريد الإلكتروني')}</span>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                    {errors.email ? <em className="err">{errors.email}</em> : null}
                  </label>
                  <label className="field">
                    <span>{t('Phone', 'الهاتف')}</span>
                    <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+44 …" />
                    {errors.phone ? <em className="err">{errors.phone}</em> : null}
                  </label>
                  <label className="field">
                    <span>{t('Date of birth', 'تاريخ الميلاد')}</span>
                    <input type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} />
                  </label>
                  <label className="field field-wide">
                    <span>{t('Reason for the visit', 'سبب الزيارة')}</span>
                    <textarea rows="4" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} placeholder={t('A sentence or two is enough — symptoms, how long, anything you have already tried.', 'جملة أو اثنتان تكفي — الأعراض، ومنذ متى، وما جرّبته.')} />
                    {errors.reason ? <em className="err">{errors.reason}</em> : null}
                  </label>
                  <label className="field">
                    <span>{t('How are you paying?', 'كيف تدفع؟')}</span>
                    <select value={form.insurer} onChange={(e) => setForm({ ...form, insurer: e.target.value })}>
                      <option value="self">{t('Self-pay', 'دفع مباشر')}</option>
                      {INSURERS.map((ins) => (
                        <option key={ins.name} value={ins.name}>{ins.name}</option>
                      ))}
                    </select>
                  </label>
                  <label className="field">
                    <span>{t('Have you been to Meridian before?', 'هل زرت ميريديان من قبل؟')}</span>
                    <select value={form.patient} onChange={(e) => setForm({ ...form, patient: e.target.value })}>
                      <option value="new">{t('No, this is my first visit', 'لا، هذه أول زيارة')}</option>
                      <option value="existing">{t('Yes, I have a record here', 'نعم، لدي ملف هنا')}</option>
                    </select>
                  </label>
                </div>
              </div>
            ) : null}

            {step === 4 ? (
              <div className="step-panel">
                <h2 className="h3">{t('Check and confirm.', 'راجع وأكّد.')}</h2>
                <dl className="summary">
                  <div><dt>{t('Department', 'القسم')}</dt><dd>{dept ? pick(dept.name) : t('First available', 'أقرب موعد متاح')}</dd></div>
                  <div><dt>{t('Consultant', 'الاستشاري')}</dt><dd>{doc ? pick(doc.name) : t('First available consultant', 'أقرب استشاري متاح')}</dd></div>
                  <div><dt>{t('Date', 'التاريخ')}</dt><dd>{date ? new Date(date + 'T09:00').toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '—'}</dd></div>
                  <div><dt>{t('Time', 'الوقت')}</dt><dd>{time || '—'}</dd></div>
                  <div><dt>{t('Patient', 'المريض')}</dt><dd>{form.name || '—'}</dd></div>
                  <div><dt>{t('Contact', 'التواصل')}</dt><dd>{form.email}{form.phone ? ' · ' + form.phone : ''}</dd></div>
                  <div><dt>{t('Payment', 'الدفع')}</dt><dd>{form.insurer === 'self' ? t('Self-pay', 'دفع مباشر') : form.insurer}</dd></div>
                  <div><dt>{t('Campus', 'الموقع')}</dt><dd>{t('Meridian Central, London', 'ميريديان سنترال، لندن')}</dd></div>
                </dl>
                <p className="fineprint">
                  {t('This is a design demonstration: confirming stores nothing and sends nothing. No card details are collected.', 'هذا عرض تصميمي: التأكيد لا يحفظ ولا يرسل شيئًا. ولا تُجمع بيانات بطاقات.')}
                </p>
                <div className="confirm-actions">
                  <button className="btn btn-solid" onClick={() => setStep(5)}>{t('Confirm appointment', 'تأكيد الموعد')}<Arrow /></button>
                  <button className="btn btn-ghost" onClick={() => setStep(3)}>{t('Edit details', 'تعديل البيانات')}</button>
                </div>
              </div>
            ) : null}

            {step === 5 ? (
              <div className="step-panel confirmed">
                <span className="confirmed-mark"><Icon name="pulse" /></span>
                <h2 className="h3">{t('Appointment requested.', 'تم طلب الموعد.')}</h2>
                <p>
                  {t('Reference', 'الرقم المرجعي')} <strong>{ref}</strong> · {date ? new Date(date + 'T09:00').toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long' }) : ''} {time}
                </p>
                <p className="fineprint">
                  {t('In a live system this would email a confirmation to ', 'في نظام حقيقي كان سيُرسل تأكيد إلى ')}<strong>{form.email || '—'}</strong>{t(' and place a hold on the clinic list.', ' ويُحجز الموعد في قائمة العيادة.')}
                </p>
                <div className="confirm-actions">
                  <button className="btn btn-solid" onClick={downloadIcs}>{t('Add to calendar (.ics)', 'أضف إلى التقويم (.ics)')}</button>
                  <button className="btn btn-ghost" onClick={() => { setStep(1); setDate(''); setTime(''); setDoctorSlug(''); setDeptSlug('') }}>{t('Book another', 'احجز آخر')}</button>
                  <Btn to="/portal" variant="ghost">{t('See it in the portal', 'شاهده في البوابة')}</Btn>
                </div>
              </div>
            ) : null}

            {step < 5 ? (
              <div className="booking-nav">
                <button className="btn btn-ghost" disabled={step === 1} onClick={() => setStep(step - 1)}>{t('Back', 'رجوع')}</button>
                {step < 4 ? (
                  <button className="btn btn-solid" disabled={!canNext} onClick={() => { if (step === 3 && !validate()) return; setStep(step + 1) }}>
                    {t('Continue', 'متابعة')}<Arrow />
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>

          <aside className="booking-side">
            <div className="side-card">
              <h3>{t('What to bring', 'ماذا تحضر')}</h3>
              <ul className="ticks">
                <li>{t('Photo ID and your insurance card, if you have one', 'هوية مصوّرة وبطاقة التأمين إن وُجدت')}</li>
                <li>{t('A list of medicines, with doses', 'قائمة الأدوية بالجرعات')}</li>
                <li>{t('Any imaging or reports from elsewhere', 'أي صور أو تقارير من مكان آخر')}</li>
                <li>{t('Names and dates of previous operations', 'أسماء وتواريخ العمليات السابقة')}</li>
              </ul>
            </div>
            <div className="side-card side-quiet">
              <h3>{t('Urgent, but not an emergency?', 'عاجل لكن ليس طارئًا؟')}</h3>
              <p>{t('The rapid assessment clinic sees patients the same or next day for problems that cannot wait for a routine slot.', 'تستقبل عيادة التقييم السريع المرضى في اليوم نفسه أو التالي للمشكلات التي لا تحتمل الانتظار.' )}</p>
              <Btn to="/emergency" variant="ghost" className="btn-full">{t('Urgent care details', 'تفاصيل الرعاية العاجلة')}<Arrow /></Btn>
            </div>
            <div className="side-card side-emergency">
              <h3>{t('If this is an emergency', 'إذا كانت حالة طارئة')}</h3>
              <p>{t('Call your local emergency number now. Do not use this form.', 'اتصل برقم الطوارئ في بلدك الآن. لا تستخدم هذا النموذج.')}</p>
              <a href="tel:+442055500100" className="side-phone">+44 20 5550 0100</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

export function NotFound() {
  const { t } = useApp()
  return (
    <section className="section">
      <div className="wrap notfound">
        <Pulse className="nf-pulse" />
        <h1 className="h1">{t('That page has moved.', 'هذه الصفحة انتقلت.')}</h1>
        <p className="lede">{t('The link may be old, or the page may never have existed. The departments and the doctor directory are both one click away.', 'قد يكون الرابط قديمًا أو الصفحة لم توجد أصلًا. الأقسام ودليل الأطباء على بعد نقرة.')}</p>
        <div className="hero-actions">
          <Btn to="/" variant="solid">{t('Back to the homepage', 'إلى الصفحة الرئيسية')}<Arrow /></Btn>
          <Btn to="/departments" variant="ghost">{t('Browse departments', 'تصفح الأقسام')}</Btn>
        </div>
      </div>
    </section>
  )
}
