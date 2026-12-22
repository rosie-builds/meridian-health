import React, { useState } from 'react'
import { useApp, Link } from '../store'
import { Reveal, Btn, SectionHead, PageHead, Icon, Arrow, Monogram, Pulse } from '../components/ui'
import { ArticleCard, Crumbs, MapArt, catName } from '../components/cards'
import { ARTICLES, NEWS, LOCATIONS } from '../data/content'
import { DOCTORS, doctorBySlug } from '../data/doctors'
import { DEPARTMENTS, deptBySlug } from '../data/departments'
import { NotFound } from './Clinical'

/* ============================ health library ============================ */

export function Library() {
  const { t, pick } = useApp()
  const [cat, setCat] = useState('all')
  const cats = Array.from(new Set(ARTICLES.map((a) => pick(a.cat))))
  const list = ARTICLES.filter((a) => cat === 'all' || pick(a.cat) === cat)

  return (
    <>
      <PageHead
        eyebrow={t('Health library', 'المكتبة الصحية')}
        title={t('Plain answers, written by clinicians.', 'إجابات واضحة بقلم الأطباء.')}
        lede={t(
          'General information, reviewed by a consultant at Meridian, with the limits of the evidence stated. It is not a substitute for being examined.',
          'معلومات عامة يراجعها استشاري في ميريديان، مع بيان حدود الدليل. وهي ليست بديلًا عن الفحص.'
        )}
      >
        <div className="chips">
          <button className={'chip' + (cat === 'all' ? ' on' : '')} onClick={() => setCat('all')}>{t('All topics', 'كل الموضوعات')}</button>
          {cats.map((c) => (
            <button key={c} className={'chip' + (cat === c ? ' on' : '')} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
      </PageHead>
      <section className="section section-tight">
        <div className="wrap">
          <div className="article-grid article-grid-wide">
            {list.map((a, i) => <ArticleCard key={a.slug} article={a} delay={(i % 6) * 50} />)}
          </div>
        </div>
      </section>
    </>
  )
}

export function Article({ slug }) {
  const { t, pick, lang } = useApp()
  const article = ARTICLES.find((a) => a.slug === slug)
  if (!article) return <NotFound />
  const author = doctorBySlug(article.author)
  const related = ARTICLES.filter((a) => a.slug !== slug).slice(0, 3)

  return (
    <>
      <article className="section section-tight">
        <div className="wrap article-body">
          <Crumbs items={[{ label: t('Health library', 'المكتبة الصحية'), to: '/library' }, { label: pick(article.title) }]} />
          <Reveal className="article-head">
            <span className="pill pill-soft">{pick(article.cat)}</span>
            <h1 className="h1">{pick(article.title)}</h1>
            <p className="lede wide">{pick(article.excerpt)}</p>
            <div className="article-meta">
              <span>{new Date(article.date).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              <span>·</span>
              <span>{article.read} {t('min read', 'دقائق قراءة')}</span>
              <span>·</span>
              <span>{t('Reviewed by', 'مراجعة')} {author ? pick(author.name) : '—'}</span>
            </div>
          </Reveal>

          <div className="article-content">
            {article.body.map((sec, i) => (
              <Reveal key={i} delay={i * 40}>
                <h2 className="h3">{pick(sec.h)}</h2>
                <p>{pick(sec.p)}</p>
              </Reveal>
            ))}
            <Reveal className="note">
              <Icon name="mind" />
              <p>{t('This article is general information, not medical advice for your situation. If symptoms are new, severe or getting worse, speak to a clinician.', 'هذا المقال معلومات عامة وليس نصيحة طبية لحالتك. إذا كانت الأعراض جديدة أو شديدة أو تتفاقم فتحدث مع طبيب.')}</p>
            </Reveal>
          </div>

          {author ? (
            <Reveal className="author-card">
              <Monogram name={pick(author.name)} photo={author.photo} size="md" />
              <div>
                <strong>{pick(author.name)}</strong>
                <span>{pick(author.title)}</span>
              </div>
              <Link to={'/doctors/' + author.slug} className="text-link">{t('Profile', 'الملف')}<Arrow /></Link>
            </Reveal>
          ) : null}
        </div>
      </article>

      <section className="section section-tint">
        <div className="wrap">
          <SectionHead eyebrow={t('Keep reading', 'اقرأ أيضًا')} title={t('Related articles', 'مقالات ذات صلة')} />
          <div className="article-grid">
            {related.map((a, i) => <ArticleCard key={a.slug} article={a} delay={i * 60} />)}
          </div>
        </div>
      </section>
    </>
  )
}

/* ============================ news ============================ */

export function News() {
  const { t, pick, lang } = useApp()
  return (
    <>
      <PageHead
        eyebrow={t('Newsroom', 'غرفة الأخبار')}
        title={t('Announcements, research and service changes.', 'إعلانات وأبحاث وتغييرات في الخدمة.')}
        lede={t('Everything published here is sample content for this demonstration. Press enquiries go to the communications office through the contact page.', 'كل ما يُنشر هنا محتوى توضيحي لهذا العرض. واستفسارات الصحافة تُوجَّه إلى مكتب الاتصال عبر صفحة التواصل.')}
      />
      <section className="section section-tight">
        <div className="wrap">
          <ul className="news-feed">
            {NEWS.map((n, i) => (
              <Reveal as="li" key={i} delay={i * 60} className="news-row">
                <div className="news-row-date">
                  <span className="news-day">{new Date(n.date).getDate()}</span>
                  <span className="news-month">{new Date(n.date).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { month: 'short', year: 'numeric' })}</span>
                </div>
                <div className="news-row-body">
                  <span className="pill pill-soft">{pick(n.tag)}</span>
                  <h2 className="h3">{pick(n.title)}</h2>
                  <p>{pick(n.body)}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

/* ============================ locations ============================ */

export function Locations() {
  const { t, pick } = useApp()
  return (
    <>
      <PageHead
        eyebrow={t('Locations', 'المواقع')}
        title={t('Four campuses, one standard of care.', 'أربعة مواقع، ومعيار رعاية واحد.')}
        lede={t('Addresses, hours, departments and how to get there. Each campus has its own emergency provision except Singapore, which runs urgent care until 23:00.', 'العناوين والساعات والأقسام وطريقة الوصول. لكل موقع قسم طوارئ ما عدا سنغافورة حيث تعمل الرعاية العاجلة حتى ٢٣:٠٠.')}
      />
      <section className="section section-tight">
        <div className="wrap">
          {LOCATIONS.map((loc, i) => (
            <Reveal key={loc.id} delay={i * 50} className="loc-row" id={loc.id}>
              <div className="loc-row-media">
                <MapArt seed={i} className="loc-row-map" />
                <span className="loc-row-pin"><Icon name="cross" /></span>
              </div>
              <div className="loc-row-body">
                <div className="loc-row-head">
                  <div>
                    <span className="loc-city">{pick(loc.city)}</span>
                    <h2 className="h2">{pick(loc.name)}</h2>
                    <span className="loc-role">{pick(loc.role)}</span>
                  </div>
                  <span className="pill pill-soft">{pick(loc.city)}</span>
                </div>
                <div className="loc-facts">
                  <div><span>{t('Address', 'العنوان')}</span><strong>{pick(loc.address)}</strong></div>
                  <div><span>{t('Phone', 'الهاتف')}</span><strong><a href={'tel:' + loc.phone.replace(/\s/g, '')}>{loc.phone}</a></strong></div>
                  <div><span>{t('Hours', 'الساعات')}</span><strong>{pick(loc.hours)}</strong></div>
                </div>
                <p className="loc-note">{pick(loc.note)}</p>
                <div className="loc-depts">
                  {loc.depts.map((d) => {
                    const dept = deptBySlug(d)
                    return dept ? <Link key={d} to={'/departments/' + d} className="pill pill-link">{pick(dept.short)}</Link> : null
                  })}
                </div>
                <div className="loc-actions">
                  <a
                    className="btn btn-ghost btn-sm"
                    href={'https://www.openstreetmap.org/?mlat=' + loc.coords[0] + '&mlon=' + loc.coords[1] + '#map=15/' + loc.coords[0] + '/' + loc.coords[1]}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {t('Open in a map', 'افتح في الخريطة')}<Arrow />
                  </a>
                  <Btn to="/book" variant="solid" className="btn-sm">{t('Book at this campus', 'احجز في هذا الموقع')}</Btn>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}

/* ============================ about ============================ */

export function About() {
  const { t, pick } = useApp()
  const leaders = DOCTORS.filter((d) => d.photo)
  return (
    <>
      <PageHead
        eyebrow={t('About Meridian', 'عن ميريديان')}
        title={t('A hospital group built around one idea: explain the reasoning.', 'مجموعة مستشفيات حولها فكرة واحدة: اشرح المنطق.')}
        lede={t(
          'Meridian opened its first campus in 1998 with forty beds and a rule that has not changed: every plan is written down, in language the patient can repeat at home.',
          'افتتحت ميريديان أول موقع لها عام ١٩٩٨ بأربعين سريرًا وقاعدة لم تتغيّر: كل خطة تُكتب بلغة يستطيع المريض تكرارها في بيته.'
        )}
      />

      <section className="section section-tight">
        <div className="wrap">
          <div className="about-grid">
            <Reveal className="about-media">
              <img src="/img/campus-exterior.jpg" alt="" />
            </Reveal>
            <div className="about-copy">
              <Reveal>
                <h2 className="h3">{t('What we are', 'ما نحن')}</h2>
                <p>{t('Four campuses, eighteen departments and a shared clinical record. Specialists hold substantive posts here, which means the person who sees you in clinic also operates, teaches and sits on the board that decides your treatment.', 'أربعة مواقع وثمانية عشر قسمًا وسجل إكلينيكي مشترك. يشغل الأخصائيون وظائف دائمة هنا، أي أن من يراك في العيادة يجري الجراحة ويُدرّس ويجلس في المجلس الذي يقرر علاجك.')}</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="h3">{t('How we are organised', 'كيف نُنظَّم')}</h2>
                <p>{t('Departments are grouped into six centres so that a patient with, say, a heart valve problem and kidney disease is discussed once, by both teams, rather than twice in separate buildings.', 'تُجمَّع الأقسام في ستة مراكز حتى يُناقش مريض يعاني مثلًا مشكلة في الصمام ومرضًا كلويًا مرة واحدة بواسطة الفريقين، لا مرتين في مبنيين منفصلين.')}</p>
              </Reveal>
              <Reveal delay={160}>
                <h2 className="h3">{t('Research and teaching', 'البحث والتعليم')}</h2>
                <p>{t('Clinical trials run inside the same departments that provide routine care, and fellows rotate through both. Patients are never enrolled without a separate, written conversation about what the trial does and does not offer.', 'تُجرى التجارب الإكلينيكية داخل الأقسام نفسها التي تقدم الرعاية اليومية، ويتناوب الأطباء الزملاء بينهما. ولا يُسجَّل أي مريض دون محادثة مكتوبة منفصلة عما تقدمه التجربة وما لا تقدمه.')}</p>
              </Reveal>
            </div>
          </div>

          <SectionHead eyebrow={t('Leadership', 'القيادة')} title={t('The clinicians who run the departments.', 'الأطباء الذين يديرون الأقسام.')} />
          <div className="doc-grid">
            {leaders.map((d, i) => (
              <Reveal key={d.slug} delay={i * 60} className="doc-card">
                <Link to={'/doctors/' + d.slug} className="doc-inner">
                  <Monogram name={pick(d.name)} photo={d.photo} size="lg" />
                  <span className="doc-name">{pick(d.name)}</span>
                  <span className="doc-title">{pick(d.title)}</span>
                  <span className="doc-cta">{t('View profile', 'عرض الملف')}<Arrow /></span>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="values-grid">
            {[
              { h: { en: 'Written down', ar: 'مكتوب' }, p: { en: 'Every decision that affects you is recorded and given to you, including the ones we got wrong.', ar: 'كل قرار يمسّك يُسجَّل ويُعطى لك، بما في ذلك ما أخطأنا فيه.' } },
              { h: { en: 'No silent bills', ar: 'لا فواتير مفاجئة' }, p: { en: 'Costs are quoted before treatment, and anything uncertain is named as uncertain.', ar: 'تُقدَّر التكاليف قبل العلاج، ويُسمّى غير المؤكد غير مؤكد.' } },
              { h: { en: 'One coordinator', ar: 'منسّق واحد' }, p: { en: 'Complex care gets a named person who answers, rather than a department number.', ar: 'الرعاية المعقدة لها شخص بالاسم يجيب، لا رقم قسم.' } },
              { h: { en: 'Honest limits', ar: 'حدود صادقة' }, p: { en: 'When a test will not change the plan, we say so. When another hospital does it better, we say that too.', ar: 'حين لا يغيّر الفحص الخطة نقول ذلك. وحين يؤدي مستشفى آخر الأمر أفضل نقول ذلك أيضًا.' } },
            ].map((v, i) => (
              <Reveal key={i} delay={i * 60} className="value-card">
                <h3>{pick(v.h)}</h3>
                <p>{pick(v.p)}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="cta-band cta-band-quiet">
            <div className="cta-band-copy">
              <h2 className="h2">{t('Work here.', 'اعمل معنا.')}</h2>
              <p>{t('Nursing, allied health, radiology and clinical fellow posts are advertised through the contact page. We reply to every application.', 'تُعلن وظائف التمريض والمهن المساندة والأشعة وزمالات الأطباء عبر صفحة التواصل. ونرد على كل طلب.')}</p>
            </div>
            <div className="cta-band-actions">
              <Btn to="/contact" variant="light">{t('Contact the recruitment office', 'تواصل مع مكتب التوظيف')}<Arrow /></Btn>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

/* ============================ contact ============================ */

export function Contact() {
  const { t, pick } = useApp()
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', topic: 'appointments', message: '' })
  const [err, setErr] = useState('')

  function submit(e) {
    e.preventDefault()
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || !form.message.trim()) {
      setErr(t('Please add your name, a valid email and a message.', 'أضف اسمك وبريدًا صحيحًا ورسالة.'))
      return
    }
    setErr('')
    setSent(true)
  }

  return (
    <>
      <PageHead
        eyebrow={t('Contact', 'تواصل')}
        title={t('Reach the right desk the first time.', 'اصل إلى المكتب الصحيح من أول مرة.')}
        lede={t('Appointments, billing, international patients, recruitment or press — pick the topic and it goes to that team. In an emergency, call, do not write.', 'المواعيد أو الفواتير أو المرضى الدوليون أو التوظيف أو الصحافة — اختر الموضوع ليصل إلى الفريق المعني. وفي الطوارئ اتصل ولا تكتب.')}
      />

      <section className="section section-tight">
        <div className="wrap contact-grid">
          <Reveal className="contact-form-card">
            {sent ? (
              <div className="contact-sent">
                <span className="confirmed-mark"><Icon name="pulse" /></span>
                <h2 className="h3">{t('Message ready to send.', 'الرسالة جاهزة للإرسال.')}</h2>
                <p className="fineprint">{t('This is a design demonstration, so nothing was transmitted. In a live system this message would reach the team below and you would receive a reference by email.', 'هذا عرض تصميمي، ولم يُرسل شيء. في نظام حقيقي كانت الرسالة ستصل إلى الفريق أدناه وستستلم رقمًا مرجعيًا بالبريد.')}</p>
                <div className="summary summary-compact">
                  <div><dt>{t('Topic', 'الموضوع')}</dt><dd>{form.topic}</dd></div>
                  <div><dt>{t('From', 'من')}</dt><dd>{form.name} · {form.email}</dd></div>
                  <div><dt>{t('Message', 'الرسالة')}</dt><dd>{form.message}</dd></div>
                </div>
                <button className="btn btn-ghost" onClick={() => { setSent(false); setForm({ name: '', email: '', topic: 'appointments', message: '' }) }}>{t('Write another', 'اكتب رسالة أخرى')}</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <h2 className="h3">{t('Send a message', 'أرسل رسالة')}</h2>
                <div className="form-grid">
                  <label className="field">
                    <span>{t('Your name', 'اسمك')}</span>
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </label>
                  <label className="field">
                    <span>{t('Email', 'البريد الإلكتروني')}</span>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </label>
                  <label className="field field-wide">
                    <span>{t('Topic', 'الموضوع')}</span>
                    <select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
                      <option value="appointments">{t('Appointments', 'المواعيد')}</option>
                      <option value="billing">{t('Insurance and billing', 'التأمين والفواتير')}</option>
                      <option value="international">{t('International patients / second opinion', 'المرضى الدوليون / رأي ثانٍ')}</option>
                      <option value="records">{t('Medical records', 'السجلات الطبية')}</option>
                      <option value="feedback">{t('Feedback or complaint', 'ملاحظة أو شكوى')}</option>
                      <option value="recruitment">{t('Recruitment', 'التوظيف')}</option>
                      <option value="press">{t('Press', 'الصحافة')}</option>
                    </select>
                  </label>
                  <label className="field field-wide">
                    <span>{t('Message', 'الرسالة')}</span>
                    <textarea rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={t('Include a reference number if you have one.', 'أضف الرقم المرجعي إن وُجد.')} />
                  </label>
                </div>
                {err ? <p className="err">{err}</p> : null}
                <p className="fineprint">{t('Do not send medical records or card details through this form.', 'لا ترسل سجلات طبية أو بيانات بطاقات عبر هذا النموذج.')}</p>
                <button className="btn btn-solid" type="submit">{t('Send message', 'أرسل الرسالة')}<Arrow /></button>
              </form>
            )}
          </Reveal>

          <div className="contact-side">
            <Reveal className="side-card">
              <h3>{t('Telephone', 'الهاتف')}</h3>
              <ul className="contact-lines">
                <li><span>{t('Emergency', 'الطوارئ')}</span><a href="tel:+442055500100">+44 20 5550 0100</a></li>
                <li><span>{t('Appointments', 'المواعيد')}</span><a href="tel:+442055500110">+44 20 5550 0110</a></li>
                <li><span>{t('International desk', 'المكتب الدولي')}</span><a href="tel:+97145550180">+971 4 555 0180</a></li>
                <li><span>{t('Billing', 'الفواتير')}</span><a href="tel:+442055500120">+44 20 5550 0120</a></li>
              </ul>
            </Reveal>
            <Reveal delay={70} className="side-card side-quiet">
              <h3>{t('Medical records', 'السجلات الطبية')}</h3>
              <p>{t('To request a copy of your records, or to correct something in them, write to the records office with your Meridian ID and photo ID. Requests are answered within 21 days.', 'لطلب نسخة من سجلك أو تصحيح خطأ فيه، اكتب إلى مكتب السجلات مع رقم ملفك وهوية مصوّرة. ويُرد على الطلبات خلال ٢١ يومًا.')}</p>
            </Reveal>
            <Reveal delay={140} className="side-card side-emergency">
              <h3>{t('In an emergency', 'في حالة طارئة')}</h3>
              <p>{t('Call your local emergency number. Do not use this form.', 'اتصل برقم الطوارئ في بلدك. لا تستخدم هذا النموذج.')}</p>
              <a href="tel:+442055500100" className="side-phone">+44 20 5550 0100</a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
