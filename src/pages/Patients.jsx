import React, { useState } from 'react'
import { useApp, Link } from '../store'
import { Reveal, Btn, SectionHead, PageHead, Icon, Arrow, Pulse } from '../components/ui'
import { Crumbs, MapArt } from '../components/cards'
import { EMERGENCY_NUMBERS, INSURERS, INSURANCE_FAQ, INTERNATIONAL_STEPS, PORTAL_SAMPLE, LOCATIONS } from '../data/content'

/* ============================ patients hub ============================ */

export function Patients() {
  const { t, pick } = useApp()
  const cards = [
    { to: '/insurance', icon: 'cross', title: t('Insurance & billing', 'التأمين والفواتير'), text: t('Direct billing where we hold an agreement, written estimates where we do not, and the codes your insurer needs.', 'فاتورة مباشرة حيث يوجد اتفاق، وتقديرات مكتوبة حيث لا يوجد، والأكواد التي تحتاجها شركتك.') },
    { to: '/international', icon: 'mind', title: t('International patients', 'المرضى الدوليون'), text: t('Records review before you travel, visa letters, interpretation, transfers and a named coordinator.', 'مراجعة التقارير قبل السفر، وخطابات تأشيرة، وترجمة، وتنقلات، ومنسّق بالاسم.') },
    { to: '/portal', icon: 'pulse', title: t('Patient portal', 'بوابة المريض'), text: t('Results, appointments, prescriptions, invoices and messages with your care team in one place.', 'النتائج والمواعيد والوصفات والفواتير والرسائل مع فريقك في مكان واحد.') },
  ]
  return (
    <>
      <PageHead
        eyebrow={t('For patients', 'للمرضى')}
        title={t('Everything you need before, during and after a visit.', 'كل ما تحتاجه قبل الزيارة وأثناءها وبعدها.')}
        lede={t(
          'Visiting hours, insurance, records and the portal. If something is missing here, the patient services desk answers on +44 20 5550 0110 between 08:00 and 20:00.',
          'ساعات الزيارة والتأمين والسجلات والبوابة. وإن لم تجد ما تبحث عنه، يجيب مكتب خدمات المرضى على ‎+44 20 5550 0110‎ بين ٨:٠٠ و٢٠:٠٠.'
        )}
      />
      <section className="section section-tight">
        <div className="wrap">
          <div className="care-grid">
            {cards.map((c, i) => (
              <Reveal key={c.to} delay={i * 70} className="care-card care-plain">
                <Link to={c.to} className="care-inner">
                  <span className="care-icon"><Icon name={c.icon} /></span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <span className="care-cta">{t('Open', 'افتح')}<Arrow /></span>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="visit-grid">
            <Reveal className="visit-card">
              <h3 className="h4">{t('Visiting hours', 'ساعات الزيارة')}</h3>
              <ul className="list-lines">
                <li>{t('Adult wards: 11:00–13:00 and 16:00–20:00', 'أقسام الكبار: ١١:٠٠–١٣:٠٠ و١٦:٠٠–٢٠:٠٠')}</li>
                <li>{t('Children’s ward: parents at any time, other visitors 15:00–19:00', 'قسم الأطفال: الآباء في أي وقت، والزوار الآخرون ١٥:٠٠–١٩:٠٠')}</li>
                <li>{t('Intensive care: two named visitors per patient, by arrangement', 'العناية المركزة: زائران بالاسم لكل مريض، بترتيب مسبق')}</li>
                <li>{t('One visitor per bed in single rooms; quiet hours 13:00–15:00', 'زائر واحد لكل سرير في الغرف الفردية؛ ساعات الهدوء ١٣:٠٠–١٥:٠٠')}</li>
              </ul>
            </Reveal>
            <Reveal delay={80} className="visit-card">
              <h3 className="h4">{t('On the day', 'يوم الزيارة')}</h3>
              <ul className="list-lines">
                <li>{t('Arrive 15 minutes early for registration; 30 for imaging', 'احضر قبل الموعد بـ١٥ دقيقة للتسجيل؛ و٣٠ للتصوير')}</li>
                <li>{t('Bring photo ID, insurance card and a medicine list', 'أحضر هوية مصوّرة وبطاقة التأمين وقائمة الأدوية')}</li>
                <li>{t('Free wifi throughout; the guest desk is on the ground floor', 'واي فاي مجاني في كل المبنى؛ مكتب الضيوف في الطابق الأرضي')}</li>
                <li>{t('Interpreters can be booked with 24 hours’ notice', 'يمكن حجز مترجم بإشعار ٢٤ ساعة')}</li>
              </ul>
            </Reveal>
            <Reveal delay={160} className="visit-card">
              <h3 className="h4">{t('Getting here', 'الوصول إلينا')}</h3>
              <p>{t('Meridian Central is a six-minute walk from the nearest underground station, with step-free access from the street to every clinic floor.', 'ميريديان سنترال على بعد ست دقائق سيرًا من أقرب محطة مترو، مع وصول بلا درج من الشارع إلى كل طوابق العيادات.')}</p>
              <Link to="/locations" className="text-link">{t('All four campuses and directions', 'المواقع الأربعة والاتجاهات')}<Arrow /></Link>
            </Reveal>
            <Reveal delay={220} className="visit-card visit-quiet">
              <h3 className="h4">{t('Feedback and complaints', 'الملاحظات والشكاوى')}</h3>
              <p>{t('Every complaint is acknowledged within two working days and answered by a named manager. You do not need to be a current patient to raise one.', 'يُرد على كل شكوى خلال يومي عمل ويجيب عنها مدير بالاسم. ولا يشترط أن تكون مريضًا حاليًا لتقديمها.')}</p>
              <Link to="/contact" className="text-link">{t('Send feedback', 'أرسل ملاحظة')}<Arrow /></Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

/* ============================ emergency ============================ */

export function Emergency() {
  const { t, pick } = useApp()
  return (
    <>
      <section className="emg-hero">
        <div className="wrap">
          <Crumbs items={[{ label: t('Emergency', 'الطوارئ') }]} />
          <div className="emg-grid">
            <div>
              <Reveal className="emg-badge">
                <span className="dot-live" aria-hidden="true" />
                {t('Open now · 24 hours, every day', 'مفتوح الآن · ٢٤ ساعة يوميًا')}
              </Reveal>
              <Reveal delay={60}>
                <h1 className="h1">{t('Emergency & urgent care', 'الطوارئ والرعاية العاجلة')}</h1>
              </Reveal>
              <Reveal delay={120}>
                <p className="lede wide">
                  {t(
                    'If someone is seriously unwell or injured, call your local emergency number first. Come straight in if you can travel safely — you do not need an appointment, a referral or insurance to be seen.',
                    'إذا كان شخص ما في حالة خطيرة أو مصابًا، اتصل برقم الطوارئ في بلدك أولًا. واحضر مباشرة إن أمكنك الوصول بأمان — لا تحتاج موعدًا ولا إحالة ولا تأمينًا لتُرى.'
                  )}
                </p>
              </Reveal>
              <Reveal delay={180} className="emg-actions">
                <a href="tel:+442055500100" className="btn btn-alert">
                  <Icon name="cross" />
                  {t('Emergency line', 'خط الطوارئ')} +44 20 5550 0100
                </a>
                <Link to="/locations" className="btn btn-ghost">{t('Directions', 'الاتجاهات')}<Arrow /></Link>
              </Reveal>
            </div>
            <Reveal delay={140} className="emg-media">
              <img src="/img/emergency-bay.jpg" alt="" />
              <Pulse className="emg-pulse" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead
            eyebrow={t('Before you travel', 'قبل الحضور')}
            title={t('Emergency numbers, by country.', 'أرقام الطوارئ حسب البلد.')}
            lede={t('These are the public emergency numbers for the countries our patients most often call from. Check your own country’s number if it is not listed.', 'هذه أرقام الطوارئ العامة للبلاد التي يتصل منها مرضانا غالبًا. تحقق من رقم بلدك إن لم يكن مذكورًا.')}
          />
          <div className="num-grid">
            {EMERGENCY_NUMBERS.map((n, i) => (
              <Reveal key={n.number + i} delay={i * 50} className="num-card">
                <span className="num-country">{pick(n.country)}</span>
                <span className="num-value">{n.number}</span>
              </Reveal>
            ))}
          </div>

          <div className="two-col two-col-wide">
            <Reveal className="panel">
              <h3 className="h3">{t('Come to the emergency department', 'احضر إلى قسم الطوارئ')}</h3>
              <ul className="list-lines">
                <li>{t('Chest pain, pressure or tightness, especially with sweating or nausea', 'ألم أو ضغط أو ضيق في الصدر، خاصة مع تعرّق أو غثيان')}</li>
                <li>{t('Sudden weakness, numbness, facial droop or difficulty speaking', 'ضعف أو تنميل مفاجئ أو تدلّي الوجه أو صعوبة الكلام')}</li>
                <li>{t('Severe breathlessness, or breathing that is getting worse quickly', 'ضيق نفس شديد أو يتفاقم بسرعة')}</li>
                <li>{t('Heavy bleeding, a deep wound, a suspected fracture', 'نزيف شديد أو جرح عميق أو اشتباه كسر')}</li>
                <li>{t('A fever in a baby under three months, or a child who is drowsy or not feeding', 'حرارة عند طفل أقل من ثلاثة أشهر، أو طفل خامل أو يرفض الرضاعة')}</li>
                <li>{t('Confusion that has come on suddenly, or a seizure', 'ارتباك مفاجئ أو نوبة تشنّج')}</li>
              </ul>
            </Reveal>
            <Reveal delay={80} className="panel panel-quiet">
              <h3 className="h3">{t('Urgent care is probably enough', 'الرعاية العاجلة تكفي غالبًا')}</h3>
              <ul className="list-lines">
                <li>{t('Sprains, minor cuts and burns, minor eye injuries', 'التواءات وجروح وحروق بسيطة وإصابات عين بسيطة')}</li>
                <li>{t('Urinary symptoms without fever or back pain', 'أعراض بولية بدون حرارة أو ألم في الظهر')}</li>
                <li>{t('Ear pain, sore throat, sinus symptoms lasting more than a week', 'ألم أذن أو التهاب حلق أو جيوب يستمر أكثر من أسبوع')}</li>
                <li>{t('A rash that is spreading but not blistering', 'طفح ينتشر دون تقرحات')}</li>
                <li>{t('Prescription problems and repeat medicines', 'مشكلات الوصفات والأدوية المتكررة')}</li>
              </ul>
              <p className="fineprint">{t('Urgent care at Meridian Central runs 08:00–23:00, every day, without an appointment.', 'تعمل الرعاية العاجلة في ميريديان سنترال من ٨:٠٠ إلى ٢٣:٠٠ يوميًا وبدون موعد.')}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <SectionHead
            eyebrow={t('Inside the department', 'داخل القسم')}
            title={t('How the waiting works.', 'كيف يعمل الانتظار.')}
            lede={t('The department is not first-come, first-served. It is ordered by how unwell you are, which is why someone who arrives after you may be seen first.', 'القسم لا يعمل بترتيب الوصول بل بدرجة خطورة حالتك، ولهذا قد يُرى من وصل بعدك قبلك.')}
          />
          <div className="triage">
            {[
              { k: '1', t: { en: 'Arrival and triage', ar: 'الوصول والفرز' }, d: { en: 'A nurse takes observations and a short history within minutes of arrival. You are given a priority, not a place in a queue.', ar: 'تأخذ ممرضة العلامات الحيوية وتاريخًا قصيرًا في دقائق من الوصول. وتُعطى أولوية لا رقمًا في الطابور.' } },
              { k: '2', t: { en: 'Resuscitation', ar: 'الإنعاش' }, d: { en: 'Immediately life-threatening problems are seen at once, in the resuscitation bays next to the entrance.', ar: 'الحالات المهددة للحياة فورًا تُرى مباشرة في غرف الإنعاش بجوار المدخل.' } },
              { k: '3', t: { en: 'Majors and minors', ar: 'الحالات الكبرى والصغرى' }, d: { en: 'Most patients are streamed to majors (beds, monitors) or minors (sitting area, minor procedures). Children have a separate stream.', ar: 'يُوجَّه معظم المرضى إلى الحالات الكبرى (أسرّة وأجهزة مراقبة) أو الصغرى (منطقة جلوس وإجراءات بسيطة). وللأطفال مسار منفصل.' } },
              { k: '4', t: { en: 'Decision and plan', ar: 'القرار والخطة' }, d: { en: 'A senior clinician reviews every patient before discharge. You leave with a written plan, and any follow-up is booked before you go.', ar: 'يراجع طبيب أقدم كل مريض قبل الخروج. وتغادر بخطة مكتوبة، ويُحجز أي متابعة قبل مغادرتك.' } },
            ].map((s, i) => (
              <Reveal key={s.k} delay={i * 70} className="triage-step">
                <span className="triage-num">{s.k}</span>
                <h3>{pick(s.t)}</h3>
                <p>{pick(s.d)}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120} className="note">
            <Icon name="mind" />
            <p>
              {t(
                'Bring your medicines, or photographs of the boxes. Bring one person who can speak for you if you are able. If you are unsure whether to come, call and ask — the line is answered by a nurse, not a switchboard.',
                'أحضر أدويتك أو صور علبها. وأحضر شخصًا يستطيع الكلام عنك إن أمكن. وإن لم تكن متأكدًا من الحضور فاتصل واسأل — يجيب على الخط ممرض لا بدّالة.'
              )}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}

/* ============================ insurance ============================ */

export function Insurance() {
  const { t, pick } = useApp()
  return (
    <>
      <PageHead
        eyebrow={t('Patients', 'المرضى')}
        title={t('Insurance, estimates and billing.', 'التأمين والتقديرات والفواتير.')}
        lede={t(
          'We bill insurers directly where we hold an agreement. Where we do not, you pay and claim, and we give you an itemised invoice in the format your insurer needs.',
          'نفاتح شركات التأمين مباشرة حيث يوجد اتفاق. وحيث لا يوجد، تدفع وتطالب، ونمنحك فاتورة مفصّلة بالصيغة التي تحتاجها شركتك.'
        )}
      />
      <section className="section section-tight">
        <div className="wrap">
          <SectionHead eyebrow={t('Direct billing', 'الفاتورة المباشرة')} title={t('Insurers we work with directly.', 'شركات التأمين التي نتعامل معها مباشرة.')} lede={t('Sample list for this demonstration. Always confirm your specific policy and pre-authorisation with your insurer before treatment.', 'قائمة توضيحية لهذا العرض. تأكد دائمًا من بوليصتك والموافقة المسبقة مع شركتك قبل العلاج.')} />
          <div className="ins-grid">
            {INSURERS.map((ins, i) => (
              <Reveal key={ins.name} delay={i * 50} className="ins-card">
                <span className="ins-name">{ins.name}</span>
                <span className="ins-region">{pick(ins.region)}</span>
              </Reveal>
            ))}
          </div>

          <div className="two-col two-col-wide">
            <Reveal className="panel">
              <h3 className="h3">{t('Indicative self-pay prices', 'أسعار تقديرية للدفع المباشر')}</h3>
              <table className="price-table">
                <thead>
                  <tr><th>{t('Service', 'الخدمة')}</th><th>{t('From', 'من')}</th></tr>
                </thead>
                <tbody>
                  {[
                    { en: 'Consultant consultation (30 min)', ar: 'استشارة استشاري (٣٠ دقيقة)', p: '£180' },
                    { en: 'Follow-up consultation', ar: 'استشارة متابعة', p: '£110' },
                    { en: 'MRI, one region', ar: 'رنين مغناطيسي لمنطقة واحدة', p: '£520' },
                    { en: 'CT with contrast', ar: 'أشعة مقطعية بالصبغة', p: '£410' },
                    { en: 'Ultrasound scan', ar: 'سونار', p: '£190' },
                    { en: 'Full blood count and metabolic panel', ar: 'صورة دم كاملة ووظائف أساسية', p: '£85' },
                    { en: 'Physiotherapy session (45 min)', ar: 'جلسة علاج طبيعي (٤٥ دقيقة)', p: '£75' },
                  ].map((r, i) => (
                    <tr key={i}><td>{pick(r)}</td><td>{r.p}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className="fineprint">{t('Indicative only, for a design demonstration. A written estimate is issued before any treatment.', 'تقديرية فقط، لعرض تصميمي. ويُصدر تقدير مكتوب قبل أي علاج.')}</p>
            </Reveal>
            <Reveal delay={80} className="panel panel-quiet">
              <h3 className="h3">{t('How the process works', 'كيف تسير العملية')}</h3>
              <ol className="numlist">
                <li>{t('Book, and tell us your insurer and policy number.', 'احجز، وأخبرنا بشركة التأمين ورقم البوليصة.')}</li>
                <li>{t('The pre-authorisation desk confirms cover with your insurer, usually within a working day.', 'يؤكد مكتب الموافقات المسبقة التغطية مع شركتك، عادة خلال يوم عمل.')}</li>
                <li>{t('You receive the approved amount in writing before treatment starts.', 'تستلم المبلغ المعتمد كتابةً قبل بدء العلاج.')}</li>
                <li>{t('Anything excluded is quoted separately, and only proceeds with your agreement.', 'أي بند مستثنى يُسعَّر منفصلًا، ولا يمضي إلا بموافقتك.')}</li>
                <li>{t('Invoices go to your insurer directly where an agreement exists; otherwise to you.', 'تُرسل الفواتير إلى شركتك مباشرة حيث يوجد اتفاق، وإلا فإليك.')}</li>
              </ol>
              <Btn to="/contact" variant="solid" className="btn-full">{t('Ask the billing team', 'اسأل فريق الفواتير')}<Arrow /></Btn>
            </Reveal>
          </div>

          <div className="faq">
            <SectionHead eyebrow={t('Questions', 'أسئلة')} title={t('What patients ask most.', 'أكثر ما يسأل عنه المرضى.')} />
            {INSURANCE_FAQ.map((f, i) => (
              <Reveal key={i} delay={i * 50}>
                <details className="faq-item">
                  <summary>{pick(f.q)}<span className="faq-plus" aria-hidden="true">+</span></summary>
                  <p>{pick(f.a)}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

/* ============================ international ============================ */

export function International() {
  const { t, pick } = useApp()
  return (
    <>
      <PageHead
        eyebrow={t('International patients', 'المرضى الدوليون')}
        title={t('Coming from abroad, without the guesswork.', 'القدوم من الخارج، بلا تخمين.')}
        lede={t(
          'A consultant reviews your records before you travel and tells you honestly whether the trip is necessary. If it is, one coordinator handles the visa letter, the appointment, the interpreter and the bill.',
          'يراجع استشاري تقاريرك قبل سفرك ويخبرك بصدق إن كانت الرحلة ضرورية. وإن كانت، يتولى منسّق واحد خطاب التأشيرة والموعد والمترجم والفاتورة.'
        )}
      >
        <div className="hero-actions">
          <Btn to="/contact" variant="solid">{t('Send your records', 'أرسل تقاريرك')}<Arrow /></Btn>
          <a href="tel:+97145550180" className="btn btn-ghost">{t('Dubai international desk', 'المكتب الدولي في دبي')} +971 4 555 0180</a>
        </div>
      </PageHead>

      <section className="section section-tight">
        <div className="wrap">
          <div className="intl-grid">
            <div className="intl-media">
              <Reveal><img src="/img/campus-exterior.jpg" alt="" /></Reveal>
              <Reveal delay={80} className="intl-media-card">
                <span>{t('Interpretation', 'الترجمة')}</span>
                <strong>{t('Arabic, English, French, Russian, Mandarin, Urdu, Spanish, German', 'العربية، الإنجليزية، الفرنسية، الروسية، الماندرين، الأردية، الإسبانية، الألمانية')}</strong>
              </Reveal>
            </div>
            <ol className="intl-steps">
              {INTERNATIONAL_STEPS.map((s, i) => (
                <Reveal as="li" key={i} delay={i * 60} className="intl-step">
                  <span className="intl-num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{pick(s.title)}</h3>
                    <p>{pick(s.text)}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="two-col two-col-wide">
            <Reveal className="panel">
              <h3 className="h3">{t('What we need from you', 'ما نحتاجه منك')}</h3>
              <ul className="list-lines">
                <li>{t('Recent imaging on disc or as DICOM files, not photographs of a screen', 'صور حديثة على قرص أو بملفات DICOM، لا صورًا لشاشة')}</li>
                <li>{t('The histopathology report if a biopsy has been taken', 'تقرير الأنسجة إن أُخذت خزعة')}</li>
                <li>{t('A list of current medicines with doses', 'قائمة الأدوية الحالية بالجرعات')}</li>
                <li>{t('Your insurance details, or confirmation that you are self-paying', 'بيانات تأمينك أو تأكيد أنك تدفع مباشرة')}</li>
                <li>{t('A contact number that works on the day of travel', 'رقم تواصل يعمل يوم السفر')}</li>
              </ul>
            </Reveal>
            <Reveal delay={80} className="panel panel-quiet">
              <h3 className="h3">{t('What it costs, before you commit', 'التكلفة قبل الالتزام')}</h3>
              <p>{t('You receive a written estimate with three parts: what is certain, what depends on findings, and what is excluded. The estimate is not a bill, and nothing is charged until you confirm in writing.', 'تستلم تقديرًا مكتوبًا بثلاثة أجزاء: ما هو مؤكد، وما يعتمد على النتائج، وما هو مستثنى. والتقدير ليس فاتورة، ولا يُحصَّل شيء حتى تؤكد كتابةً.')}</p>
              <p>{t('A second opinion on records alone is quoted separately and usually takes five to seven working days.', 'الرأي الثاني على التقارير وحدها يُسعَّر منفصلًا ويستغرق عادة من خمسة إلى سبعة أيام عمل.')}</p>
              <Btn to="/contact" variant="solid" className="btn-full">{t('Request a second opinion', 'اطلب رأيًا ثانيًا')}<Arrow /></Btn>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

/* ============================ patient portal ============================ */

const TABS = [
  { id: 'appointments', en: 'Appointments', ar: 'المواعيد' },
  { id: 'results', en: 'Results', ar: 'النتائج' },
  { id: 'prescriptions', en: 'Prescriptions', ar: 'الوصفات' },
  { id: 'messages', en: 'Messages', ar: 'الرسائل' },
  { id: 'bills', en: 'Bills', ar: 'الفواتير' },
]

export function Portal() {
  const { t, pick } = useApp()
  const [signedIn, setSignedIn] = useState(false)
  const [tab, setTab] = useState('appointments')
  const [email, setEmail] = useState('')

  return (
    <>
      <PageHead
        eyebrow={t('Patient portal', 'بوابة المريض')}
        title={t('Your record, without the phone call.', 'سجلك، بلا مكالمة هاتفية.')}
        lede={t(
          'Results with the reporting clinician’s note, clinic letters, repeat prescriptions, invoices and secure messages. The preview below uses sample data and stores nothing.',
          'النتائج مع ملاحظة الطبيب المُقرِّر، وخطابات العيادات، والوصفات المتكررة، والفواتير، والرسائل الآمنة. المعاينة أدناه ببيانات توضيحية ولا تحفظ شيئًا.'
        )}
      />

      <section className="section section-tight">
        <div className="wrap">
          {!signedIn ? (
            <Reveal className="portal-login">
              <div className="portal-login-card">
                <span className="pill pill-light">{t('Preview', 'معاينة')}</span>
                <h2 className="h3">{t('Sign in to see the demo record', 'سجّل الدخول لعرض السجل التوضيحي')}</h2>
                <p className="fineprint">{t('Any email works. This is a design demonstration — no account is created and no data leaves this page.', 'أي بريد يعمل. هذا عرض تصميمي — لا يُنشأ حساب ولا تغادر أي بيانات الصفحة.')}</p>
                <label className="field">
                  <span>{t('Email', 'البريد الإلكتروني')}</span>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                </label>
                <label className="field">
                  <span>{t('Password', 'كلمة المرور')}</span>
                  <input type="password" placeholder="••••••••" />
                </label>
                <button className="btn btn-solid btn-full" onClick={() => setSignedIn(true)}>{t('Open the sample record', 'افتح السجل التوضيحي')}<Arrow /></button>
                <div className="portal-login-alt">
                  <span>{t('Or', 'أو')}</span>
                  <Link to="/book" className="text-link">{t('book an appointment without signing in', 'احجز موعدًا دون تسجيل دخول')}</Link>
                </div>
              </div>
              <div className="portal-login-side">
                <h3 className="h4">{t('What is in the portal', 'ما تحتويه البوابة')}</h3>
                <ul className="ticks">
                  <li>{t('Blood results with reference ranges and the clinician’s comment', 'نتائج الدم مع المدى الطبيعي وتعليق الطبيب')}</li>
                  <li>{t('Imaging reports, and the images themselves on request', 'تقارير التصوير، والصور نفسها عند الطلب')}</li>
                  <li>{t('Clinic letters you can forward to your family doctor', 'خطابات العيادة التي يمكنك تحويلها لطبيبك')}</li>
                  <li>{t('Repeat prescriptions sent to the pharmacy', 'الوصفات المتكررة تُرسل إلى الصيدلية')}</li>
                  <li>{t('Invoices, insurer payments and what is still open', 'الفواتير ومدفوعات التأمين والمتبقي')}</li>
                </ul>
              </div>
            </Reveal>
          ) : (
            <Reveal className="portal-app">
              <div className="portal-app-head">
                <div>
                  <span className="pill pill-soft">{t('Sample data', 'بيانات توضيحية')}</span>
                  <h2 className="h3">{t('Good morning, Nadia', 'صباح الخير، نادية')}</h2>
                  <p className="fineprint">{t('Signed in as', 'مسجّل الدخول باسم')} {email || 'nadia@example.com'} · {t('Meridian ID MH-4482', 'رقم الملف MH-4482')}</p>
                </div>
                <button className="btn btn-ghost" onClick={() => setSignedIn(false)}>{t('Sign out', 'تسجيل الخروج')}</button>
              </div>

              <div className="portal-tabs" role="tablist">
                {TABS.map((x) => (
                  <button key={x.id} role="tab" aria-selected={tab === x.id} className={'portal-tab' + (tab === x.id ? ' on' : '')} onClick={() => setTab(x.id)}>
                    {pick(x)}
                  </button>
                ))}
              </div>

              <div className="portal-panel">
                {tab === 'appointments' ? (
                  <ul className="portal-list">
                    {PORTAL_SAMPLE.appointments.map((a, i) => (
                      <li key={i}>
                        <span className="pl-main">{pick(a.what)}</span>
                        <span className="pl-sub">{pick(a.where)}</span>
                        <span className="pl-meta">{a.when}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {tab === 'results' ? (
                  <ul className="portal-list">
                    {PORTAL_SAMPLE.results.map((a, i) => (
                      <li key={i}>
                        <span className="pl-main">{pick(a.what)}</span>
                        <span className="pl-meta">{a.when}</span>
                        <span className={'pl-badge' + (pick(a.status).includes('Ready') || pick(a.status).includes('جاهزة') ? ' ok' : '')}>{pick(a.status)}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {tab === 'prescriptions' ? (
                  <ul className="portal-list">
                    {PORTAL_SAMPLE.prescriptions.map((a, i) => (
                      <li key={i}>
                        <span className="pl-main">{pick(a.what)}</span>
                        <span className="pl-meta">{pick(a.when)}</span>
                        <button className="btn btn-ghost btn-xs">{t('Request repeat', 'اطلب إعادة')}</button>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {tab === 'messages' ? (
                  <ul className="portal-list">
                    {PORTAL_SAMPLE.messages.map((a, i) => (
                      <li key={i}>
                        <span className="pl-main">{pick(a.from)}</span>
                        <span className="pl-sub">{pick(a.text)}</span>
                        <span className="pl-meta">{a.when}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {tab === 'bills' ? (
                  <ul className="portal-list">
                    {PORTAL_SAMPLE.bills.map((a, i) => (
                      <li key={i}>
                        <span className="pl-main">{pick(a.what)}</span>
                        <span className="pl-meta">{a.amount}</span>
                        <span className="pl-badge ok">{pick(a.status)}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <p className="fineprint portal-disclaimer">
                {t('Sample data for a design demonstration. No real patient information is shown, stored or transmitted.', 'بيانات توضيحية لعرض تصميمي. لا تُعرض أو تُحفظ أو تُرسل أي بيانات مريض حقيقية.')}
              </p>
            </Reveal>
          )}
        </div>
      </section>
    </>
  )
}
