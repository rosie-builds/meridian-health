import React, { useEffect, useRef, useState } from 'react'
import { useApp, Link } from '../store'
import { Reveal, Btn, SectionHead, Pulse, Marquee, Icon, Arrow, Monogram } from '../components/ui'
import { DeptCard, FeaturedDeptCard, DoctorCard, ArticleCard, MapArt, StatPill } from '../components/cards'
import { DEPARTMENTS } from '../data/departments'
import { DOCTORS, nextAvailable } from '../data/doctors'
import { CAPABILITIES, PROCESS, ARTICLES, NEWS, LOCATIONS, PORTAL_SAMPLE } from '../data/content'

function Hero() {
  const { t, pick, lang } = useApp()
  const imgRef = useRef(null)
  const [next] = useState(() => nextAvailable('ayesha-rahman'))

  useEffect(() => {
    const el = imgRef.current
    if (!el) return
    let raf = 0
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--px', (dx * 10).toFixed(2) + 'px')
        el.style.setProperty('--py', (dy * 10).toFixed(2) + 'px')
      })
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  const dateLabel = next.date.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' })

  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <Reveal className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            {t('A global academic medical centre', 'مركز طبي أكاديمي عالمي')}
          </Reveal>
          <h1 className="hero-title">
            <span className="line">
              <span>{t('Medicine, at the', 'الطب، عند')}</span>
            </span>
            <span className="line">
              <span>{t('edge of what is', 'حدود ما')}</span>
            </span>
            <span className="line">
              <span className="italic">{t('known.', 'نعرفه.')}</span>
            </span>
          </h1>
          <Reveal delay={220}>
            <p className="hero-lede">
              {t(
                'Eighteen departments, one building, and a team that meets in the same room. Meridian treats the everyday and the cases other hospitals send on — with the reasoning written down and explained.',
                'ثمانية عشر قسمًا في مبنى واحد، وفريق يجتمع في الغرفة نفسها. تعالج ميريديان الحالات اليومية والحالات التي تحوّلها مستشفيات أخرى — بمنطق مكتوب ومشروح.'
              )}
            </p>
          </Reveal>
          <Reveal delay={300} className="hero-actions">
            <Btn to="/book" variant="solid">
              {t('Book an appointment', 'احجز موعدًا')}
              <Arrow />
            </Btn>
            <Btn to="/doctors" variant="ghost">
              {t('Find a doctor', 'ابحث عن طبيب')}
            </Btn>
          </Reveal>
          <Reveal delay={380} className="hero-facts">
            <span><Icon name="cross" /> {t('Consultant-led, 24/7 emergency', 'إشراف استشاري وطوارئ ٢٤/٧')}</span>
            <span><Icon name="scan" /> {t('Imaging and labs on site', 'تصوير ومختبرات في الموقع')}</span>
            <span><Icon name="mind" /> {t('Interpreters for international patients', 'مترجمون للمرضى الدوليين')}</span>
          </Reveal>
        </div>

        <div className="hero-media">
          <div className="hero-frame" ref={imgRef}>
            <img src="/img/hero-atrium.jpg" alt={t('The atrium at Meridian Central', 'بهو ميريديان سنترال')} />
            <div className="hero-frame-tint" aria-hidden="true" />
            <Pulse className="hero-pulse" />
            <div className="float-card float-emergency">
              <span className="dot-live" aria-hidden="true" />
              <span>
                <em>{t('Emergency', 'الطوارئ')}</em>
                <strong className="num-ltr">+44 20 5550 0100</strong>
              </span>
            </div>
            <div className="float-card float-next">
              <span className="float-label">{t('Next appointment', 'أقرب موعد')}</span>
              <strong>{dateLabel}</strong>
              <span className="float-time">{next.time} · {t('Cardiology', 'القلب')}</span>
            </div>
          </div>
          <div className="hero-caption">
            <span>{t('Meridian Central, London', 'ميريديان سنترال، لندن')}</span>
            <span className="hero-caption-line" aria-hidden="true" />
            <span>{t('Est. 1998', 'تأسست ١٩٩٨')}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Capabilities() {
  const { t, lang } = useApp()
  return (
    <section className="band">
      <div className="wrap cap-grid">
        {CAPABILITIES.map((c, i) => (
          <StatPill key={i} icon={c.icon} title={c.title} text={c.text} delay={i * 70} />
        ))}
      </div>
      <div className="wrap">
        <Marquee items={DEPARTMENTS.map((d) => (lang === 'ar' ? d.short.ar : d.short.en))} />
      </div>
    </section>
  )
}

function CareNow() {
  const { t } = useApp()
  const cards = [
    {
      to: '/emergency',
      tone: 'alert',
      icon: 'cross',
      kicker: t('Emergency', 'الطوارئ'),
      title: t('Come in, or call ahead', 'احضر، أو اتصل قبل الحضور'),
      text: t('Chest pain, breathlessness, sudden weakness, heavy bleeding — the department is open every hour of the year.', 'ألم صدر، ضيق نفس، ضعف مفاجئ، نزيف شديد — القسم مفتوح كل ساعة في السنة.'),
      cta: t('Emergency information', 'معلومات الطوارئ'),
    },
    {
      to: '/book',
      tone: 'brand',
      icon: 'pulse',
      kicker: t('Same week', 'في الأسبوع نفسه'),
      title: t('Book a consultant clinic', 'احجز عيادة استشاري'),
      text: t('Choose the specialty, see real clinic slots, and get a written confirmation with what to bring.', 'اختر التخصص، واطّلع على مواعيد حقيقية، واحصل على تأكيد مكتوب بما تحتاج إحضاره.'),
      cta: t('Book now', 'احجز الآن'),
    },
    {
      to: '/patients',
      tone: 'plain',
      icon: 'mind',
      kicker: t('Not sure where to start', 'لا تعرف من أين تبدأ'),
      title: t('Ask the appointments team', 'اسأل فريق المواعيد'),
      text: t('Describe the problem and we will route you to the right clinic, or tell you it can wait for your family doctor.', 'صِف المشكلة وسنوجّهك إلى العيادة المناسبة، أو نخبرك أنها تحتمل الانتظار لطبيبك.'),
      cta: t('How to reach us', 'كيف تصل إلينا'),
    },
  ]
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead
          eyebrow={t('Care now', 'رعاية الآن')}
          title={t('Three ways in, depending on how urgent it is.', 'ثلاثة أبواب للدخول، حسب درجة الاستعجال.')}
          action={<Btn to="/contact" variant="ghost">{t('Contact the hospital', 'تواصل مع المستشفى')}<Arrow /></Btn>}
        />
        <div className="care-grid">
          {cards.map((c, i) => (
            <Reveal key={c.to} delay={i * 80} className={'care-card care-' + c.tone}>
              <Link to={c.to} className="care-inner">
                <span className="care-icon"><Icon name={c.icon} /></span>
                <span className="care-kicker">{c.kicker}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <span className="care-cta">{c.cta}<Arrow /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Centres() {
  const { t, pick } = useApp()
  const featured = DEPARTMENTS.filter((d) => d.featured)
  return (
    <section className="section section-tint">
      <div className="wrap">
        <SectionHead
          eyebrow={t('Centres of excellence', 'مراكز التميّز')}
          title={t('Where the difficult cases end up.', 'حيث تنتهي الحالات الصعبة.')}
          lede={t(
            'Six programmes built around a single condition, with the surgeons, physicians and imaging specialists who treat it sitting in the same clinic.',
            'ستة برامج مبنية حول حالة واحدة، يجتمع فيها الجراحون والأطباء وأخصائيو التصوير الذين يعالجونها في العيادة نفسها.'
          )}
          action={<Btn to="/departments" variant="ghost">{t('All 18 departments', 'كل الأقسام الثمانية عشر')}<Arrow /></Btn>}
        />
        <div className="feature-grid">
          {featured.map((d, i) => (
            <FeaturedDeptCard key={d.slug} dept={d} delay={i * 60} big={i === 0} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Doctors() {
  const { t, pick } = useApp()
  const featured = DOCTORS.filter((d) => d.featured)
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead
          eyebrow={t('Consultants', 'الاستشاريون')}
          title={t('The person who will actually see you.', 'الشخص الذي سيراك فعلًا.')}
          lede={t('Every profile lists languages, clinics and training. You can book directly from a profile.', 'كل ملف يوضح اللغات والعيادات والتدريب. ويمكنك الحجز مباشرة من الملف.')}
          action={<Btn to="/doctors" variant="ghost">{t('Search all consultants', 'ابحث في كل الاستشاريين')}<Arrow /></Btn>}
        />
        <div className="doc-grid">
          {featured.map((d, i) => (
            <DoctorCard key={d.slug} doctor={d} delay={i * 70} />
          ))}
          <Reveal delay={featured.length * 70} className="doc-card doc-card-cta">
            <Link to="/doctors" className="doc-inner">
              <span className="doc-cta-mark"><Icon name="cross" /></span>
              <span className="doc-name">{t('18 consultants', '١٨ استشاريًا')}</span>
              <span className="doc-title">{t('Across 18 departments, four campuses and twelve languages.', 'في ١٨ قسمًا وأربعة مواقع واثنتي عشرة لغة.')}</span>
              <span className="doc-cta">{t('Open the directory', 'افتح الدليل')}<Arrow /></span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Process() {
  const { t, pick } = useApp()
  return (
    <section className="section section-tint">
      <div className="wrap process-grid">
        <div className="process-copy">
          <SectionHead
            eyebrow={t('How care works here', 'كيف تسير الرعاية هنا')}
            title={t('Four steps, and you know all of them before you start.', 'أربع خطوات، تعرفها كلها قبل أن تبدأ.')}
            lede={t('No queue without an explanation, no test without a reason, no bill you did not see coming.', 'لا انتظار بلا تفسير، ولا فحص بلا سبب، ولا فاتورة لم تتوقعها.')}
          />
          <Reveal delay={160}>
            <div className="process-quote">
              <p>
                {t(
                  '“The clinic ran forty minutes late and someone came out twice to explain why. That has never happened to me in a hospital before.”',
                  '«تأخرت العيادة أربعين دقيقة، وخرج أحدهم مرتين ليشرح السبب. لم يحدث هذا لي في مستشفى من قبل.»'
                )}
              </p>
              <span>{t('Patient feedback, sample text', 'رأي مريض، نص توضيحي')}</span>
            </div>
          </Reveal>
        </div>
        <ol className="steps">
          {PROCESS.map((s, i) => (
            <Reveal as="li" key={i} delay={i * 90} className="step">
              <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="step-line" aria-hidden="true" />
              <div>
                <h3>{pick(s.title)}</h3>
                <p>{pick(s.text)}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function PortalTeaser() {
  const { t, pick } = useApp()
  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="portal-teaser">
          <div className="portal-copy">
            <span className="pill pill-light">{t('Patient portal', 'بوابة المريض')}</span>
            <h2 className="h2">{t('Your results, letters and appointments in one place.', 'نتائجك وخطاباتك ومواعيدك في مكان واحد.')}</h2>
            <p>
              {t(
                'Bloods and imaging appear as soon as they are reported, with the clinician’s comment attached. Repeat prescriptions, invoices and messages sit beside them.',
                'تظهر التحاليل والصور بمجرد اعتماد التقرير، مع تعليق الطبيب. وتأتي الوصفات المتكررة والفواتير والرسائل بجانبها.'
              )}
            </p>
            <ul className="ticks">
              <li>{t('Results with the reporting clinician’s note', 'النتائج مع ملاحظة الطبيب المُقرِّر')}</li>
              <li>{t('Repeat prescriptions and pharmacy collection', 'الوصفات المتكررة والاستلام من الصيدلية')}</li>
              <li>{t('Messages with your named coordinator', 'رسائل مع منسّقك بالاسم')}</li>
            </ul>
            <Btn to="/portal" variant="light">{t('Open the portal preview', 'افتح معاينة البوابة')}<Arrow /></Btn>
          </div>
          <div className="portal-mock" aria-hidden="true">
            <div className="mock-bar">
              <span /><span /><span />
              <em>portal.meridian.health</em>
            </div>
            <div className="mock-body">
              <div className="mock-head">
                <span>{t('Good morning, Nadia', 'صباح الخير، نادية')}</span>
                <span className="mock-tag">{t('Sample data', 'بيانات توضيحية')}</span>
              </div>
              <div className="mock-row">
                <span className="mock-label">{t('Next appointment', 'الموعد القادم')}</span>
                <span>{pick(PORTAL_SAMPLE.appointments[0].what)}</span>
                <em>{PORTAL_SAMPLE.appointments[0].when}</em>
              </div>
              {PORTAL_SAMPLE.results.slice(0, 2).map((r, i) => (
                <div className="mock-row" key={i}>
                  <span className="mock-label">{t('Result', 'نتيجة')}</span>
                  <span>{pick(r.what)}</span>
                  <em className="ok">{pick(r.status)}</em>
                </div>
              ))}
              <div className="mock-row">
                <span className="mock-label">{t('Message', 'رسالة')}</span>
                <span>{pick(PORTAL_SAMPLE.messages[0].text)}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Locations() {
  const { t, pick } = useApp()
  return (
    <section className="section section-tint">
      <div className="wrap">
        <SectionHead
          eyebrow={t('Four campuses', 'أربعة مواقع')}
          title={t('One group, four cities.', 'مجموعة واحدة، أربع مدن.')}
          lede={t('Each campus has its own emergency provision, clinics and specialists. Choose the one nearest you.', 'لكل موقع قسم طوارئ وعيادات وأخصائيون. اختر الأقرب إليك.')}
          action={<Btn to="/locations" variant="ghost">{t('All locations', 'كل المواقع')}<Arrow /></Btn>}
        />
        <div className="loc-grid">
          {LOCATIONS.map((loc, i) => (
            <Reveal key={loc.id} delay={i * 70} className="loc-card">
              <Link to="/locations" className="loc-inner">
                <MapArt seed={i} className="loc-map" />
                <span className="loc-body">
                  <span className="loc-city">{pick(loc.city)}</span>
                  <span className="loc-name">{pick(loc.name)}</span>
                  <span className="loc-role">{pick(loc.role)}</span>
                  <span className="loc-hours">{pick(loc.hours)}</span>
                  <span className="loc-cta">{pick(loc.address)}<Arrow /></span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Library() {
  const { t } = useApp()
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead
          eyebrow={t('Health library', 'المكتبة الصحية')}
          title={t('Written by the clinicians who treat it.', 'بقلم الأطباء الذين يعالجونها.')}
          lede={t('Plain-language explanations, reviewed by a consultant, with the limits of the evidence stated.', 'شروح بلغة واضحة، تُراجع من استشاري، مع بيان حدود الدليل.')}
          action={<Btn to="/library" variant="ghost">{t('All articles', 'كل المقالات')}<Arrow /></Btn>}
        />
        <div className="article-grid">
          {ARTICLES.slice(0, 3).map((a, i) => (
            <ArticleCard key={a.slug} article={a} delay={i * 70} />
          ))}
        </div>
      </div>
    </section>
  )
}

function News() {
  const { t, pick, lang } = useApp()
  return (
    <section className="section">
      <div className="wrap news-grid">
        <div>
          <SectionHead eyebrow={t('Newsroom', 'غرفة الأخبار')} title={t('What is changing at Meridian.', 'ما يتغيّر في ميريديان.')} />
          <Reveal delay={120}>
            <Btn to="/news" variant="ghost">{t('All news', 'كل الأخبار')}<Arrow /></Btn>
          </Reveal>
        </div>
        <ul className="news-list">
          {NEWS.slice(0, 3).map((n, i) => (
            <Reveal as="li" key={i} delay={i * 80} className="news-item">
              <span className="news-date">
                {new Date(n.date).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
              <span className="news-tag">{pick(n.tag)}</span>
              <h3>{pick(n.title)}</h3>
              <p>{pick(n.body)}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function SecondOpinion() {
  const { t } = useApp()
  return (
    <section className="section">
      <div className="wrap">
        <Reveal className="cta-band">
          <div className="cta-band-copy">
            <h2 className="h2">{t('Already have a diagnosis? Get a second reading.', 'لديك تشخيص بالفعل؟ احصل على رأي ثانٍ.')}</h2>
            <p>
              {t(
                'Send your reports and imaging. A consultant in the relevant department reviews them and replies with a written opinion, whether or not you travel to us.',
                'أرسل تقاريرك وصورك. يراجعها استشاري في القسم المعني ويرد برأي مكتوب، سواء سافرت إلينا أم لا.'
              )}
            </p>
          </div>
          <div className="cta-band-actions">
            <Btn to="/international" variant="light">{t('Second opinion service', 'خدمة الرأي الثاني')}<Arrow /></Btn>
            <Btn to="/contact" variant="outline-light">{t('Talk to the international desk', 'تحدث مع المكتب الدولي')}</Btn>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Capabilities />
      <CareNow />
      <Centres />
      <Doctors />
      <Process />
      <PortalTeaser />
      <Locations />
      <Library />
      <News />
      <SecondOpinion />
    </>
  )
}
