// Meridian Health — editorial and operational sample content.

export const LOCATIONS = [
  {
    id: 'london',
    name: { en: 'Meridian Central', ar: 'ميريديان سنترال' },
    city: { en: 'London', ar: 'لندن' },
    role: { en: 'Flagship academic campus', ar: 'الحرم الأكاديمي الرئيسي' },
    address: { en: '1 Meridian Way, Marylebone, London W1', ar: '١ طريق ميريديان، ماريلبون، لندن W1' },
    phone: '+44 20 5550 0100',
    hours: { en: 'Emergency 24/7 · Outpatients Mon–Sat, 07:30–20:00', ar: 'الطوارئ ٢٤/٧ · العيادات من الاثنين إلى السبت، ٧:٣٠–٢٠:٠٠' },
    coords: [51.5194, -0.155],
    depts: ['cardiology', 'oncology', 'neuroscience', 'orthopaedics', 'paediatrics', 'maternity', 'emergency', 'radiology', 'rehabilitation'],
    note: { en: 'Main theatres, adult and paediatric emergency, neonatal unit, transplant service.', ar: 'غرف العمليات الرئيسية، طوارئ الكبار والأطفال، وحدة حديثي الولادة، خدمة الزراعة.' },
  },
  {
    id: 'dubai',
    name: { en: 'Meridian Dubai', ar: 'ميريديان دبي' },
    city: { en: 'Dubai', ar: 'دبي' },
    role: { en: 'International patient hub', ar: 'مركز المرضى الدوليين' },
    address: { en: 'Building 12, Dubai Healthcare City, Dubai', ar: 'مبنى ١٢، مدينة دبي الطبية، دبي' },
    phone: '+971 4 555 0180',
    hours: { en: 'Emergency 24/7 · Clinics Sun–Fri, 08:00–21:00', ar: 'الطوارئ ٢٤/٧ · العيادات من الأحد إلى الجمعة، ٨:٠٠–٢١:٠٠' },
    coords: [25.2315, 55.325],
    depts: ['cardiology', 'maternity', 'orthopaedics', 'ent', 'endocrinology', 'emergency', 'radiology'],
    note: { en: 'Arabic, English, Russian and French speaking teams; visa letters issued on site.', ar: 'فرق تتحدث العربية والإنجليزية والروسية والفرنسية؛ خطابات التأشيرة تُصدر في الموقع.' },
  },
  {
    id: 'cairo',
    name: { en: 'Meridian Cairo', ar: 'ميريديان القاهرة' },
    city: { en: 'Cairo', ar: 'القاهرة' },
    role: { en: 'Regional referral centre', ar: 'مركز إحالة إقليمي' },
    address: { en: '90th Street, New Cairo, Cairo', ar: 'شارع التسعين، القاهرة الجديدة، القاهرة' },
    phone: '+20 2 5550 0170',
    hours: { en: 'Emergency 24/7 · Clinics Sun–Thu, 09:00–21:00', ar: 'الطوارئ ٢٤/٧ · العيادات من الأحد إلى الخميس، ٩:٠٠–٢١:٠٠' },
    coords: [30.0131, 31.4913],
    depts: ['cardiology', 'oncology', 'nephrology', 'orthopaedics', 'endocrinology', 'paediatrics', 'emergency'],
    note: { en: 'Dialysis unit, cardiac catheterisation, oncology day unit, Arabic-first clinics.', ar: 'وحدة غسيل كلوي، قسطرة قلب، وحدة أورام نهارية، عيادات بالعربية أولًا.' },
  },
  {
    id: 'singapore',
    name: { en: 'Meridian Singapore', ar: 'ميريديان سنغافورة' },
    city: { en: 'Singapore', ar: 'سنغافورة' },
    role: { en: 'Research and diagnostics campus', ar: 'حرم البحث والتشخيص' },
    address: { en: '8 Novena Avenue, Singapore', ar: '٨ شارع نوفينا، سنغافورة' },
    phone: '+65 6555 0160',
    hours: { en: 'Urgent care 08:00–23:00 · Clinics Mon–Sat, 08:00–20:00', ar: 'الرعاية العاجلة ٨:٠٠–٢٣:٠٠ · العيادات من الاثنين إلى السبت، ٨:٠٠–٢٠:٠٠' },
    coords: [1.3203, 103.8438],
    depts: ['neuroscience', 'pulmonology', 'ophthalmology', 'radiology', 'rehabilitation', 'rheumatology'],
    note: { en: 'Imaging research floor, sleep laboratory, paediatric assessment centre.', ar: 'طابق أبحاث التصوير، مختبر النوم، مركز تقييم الأطفال.' },
  },
]

export const INSURERS = [
  { name: 'Northbridge Assurance', region: { en: 'UK & Ireland', ar: 'المملكة المتحدة وأيرلندا' } },
  { name: 'Halden Mutual', region: { en: 'Europe', ar: 'أوروبا' } },
  { name: 'Vantage Care', region: { en: 'Gulf & Levant', ar: 'الخليج وبلاد الشام' } },
  { name: 'Solace International', region: { en: 'Worldwide expatriate', ar: 'الوافدون عالميًا' } },
  { name: 'Brightwell Health', region: { en: 'North America', ar: 'أمريكا الشمالية' } },
  { name: 'Corvus Re', region: { en: 'Corporate & reinsurance', ar: 'الشركات وإعادة التأمين' } },
]

export const CAPABILITIES = [
  {
    icon: 'cross',
    title: { en: 'Emergency, every hour', ar: 'طوارئ في كل ساعة' },
    text: { en: 'Consultant-led resuscitation, majors and minors, with a separate paediatric stream and direct access to imaging and theatres.', ar: 'إنعاش بإشراف استشاري، وحالات كبرى وصغرى، ومسار منفصل للأطفال، ووصول مباشر للتصوير وغرف العمليات.' },
  },
  {
    icon: 'scan',
    title: { en: 'Diagnostics on site', ar: 'تشخيص في الموقع' },
    text: { en: 'MRI, CT, ultrasound, laboratory and pathology in the same building, so most results are back before your next appointment.', ar: 'رنين وأشعة مقطعية وسونار ومختبر وباثولوجي في المبنى نفسه، فتعود معظم النتائج قبل موعدك التالي.' },
  },
  {
    icon: 'pulse',
    title: { en: 'One team, one plan', ar: 'فريق واحد وخطة واحدة' },
    text: { en: 'Specialists meet weekly in shared clinics and tumour boards instead of sending you between separate practices.', ar: 'يجتمع الأخصائيون أسبوعيًا في عيادات مشتركة ومجالس تخصصية بدلًا من إرسالك بين عيادات منفصلة.' },
  },
  {
    icon: 'mind',
    title: { en: 'Explained properly', ar: 'شرح واضح' },
    text: { en: 'Every plan is written down in plain language, with the alternatives, the risks and the cost before you decide.', ar: 'كل خطة تُكتب بلغة واضحة، مع البدائل والمخاطر والتكلفة قبل أن تقرر.' },
  },
]

export const PROCESS = [
  {
    title: { en: 'Referral or self-referral', ar: 'إحالة أو حجز مباشر' },
    text: { en: 'Book online, by phone, or through your doctor. If you are not sure which clinic you need, the appointments team will route you.', ar: 'احجز عبر الموقع أو الهاتف أو عن طريق طبيبك. وإن لم تكن متأكدًا من العيادة المناسبة، سيوجّهك فريق المواعيد.' },
  },
  {
    title: { en: 'One assessment visit', ar: 'زيارة تقييم واحدة' },
    text: { en: 'History, examination and the imaging or bloods you need are arranged for the same visit wherever possible.', ar: 'التاريخ المرضي والفحص والتصوير أو التحاليل اللازمة تُرتَّب في الزيارة نفسها حيثما أمكن.' },
  },
  {
    title: { en: 'A written plan', ar: 'خطة مكتوبة' },
    text: { en: 'You leave with the diagnosis in plain words, the options, what each one costs and what happens next.', ar: 'تخرج والتشخيص مكتوب بكلمات واضحة، والخيارات، وتكلفة كل منها، وما سيحدث بعد ذلك.' },
  },
  {
    title: { en: 'Follow-up that follows', ar: 'متابعة حقيقية' },
    text: { en: 'Your named nurse or coordinator books the next step before you leave, and the portal keeps the record in one place.', ar: 'تحجز ممرضتك أو منسّقتك الخطوة التالية قبل مغادرتك، ويحفظ البوابة السجل في مكان واحد.' },
  },
]

export const ARTICLES = [
  {
    slug: 'chest-pain',
    cat: { en: 'Emergency', ar: 'الطوارئ' },
    title: { en: 'Chest pain: when to wait, and when to call', ar: 'ألم الصدر: متى تنتظر ومتى تتصل' },
    excerpt: { en: 'Most chest pain is not a heart attack. The difficulty is that the small number that is cannot be sorted out by how it feels.', ar: 'معظم آلام الصدر ليست نوبة قلبية. المشكلة أن العدد القليل الذي يكون كذلك لا يمكن تمييزه بالإحساس وحده.' },
    author: 'elena-vasquez',
    read: 4,
    date: '2026-11-18',
    body: [
      {
        h: { en: 'Call first, decide later', ar: 'اتصل أولًا، وقرّر بعد ذلك' },
        p: { en: 'If chest pain comes with breathlessness, sweating, nausea, pain spreading to the jaw or arm, or a feeling that something is very wrong, stop what you are doing and call your local emergency number. Do not drive yourself. Ambulance teams can start treatment and take you to a department expecting you.', ar: 'إذا صاحب ألم الصدر ضيق نفس أو تعرّق أو غثيان أو انتشار الألم إلى الفك أو الذراع أو إحساس بأن شيئًا خطيرًا يحدث، فتوقف عما تفعله واتصل برقم الطوارئ في بلدك. لا تقُد السيارة بنفسك. فرق الإسعاف تستطيع بدء العلاج ونقلك إلى قسم ينتظرك.' },
      },
      {
        h: { en: 'Pain that changes with position', ar: 'ألم يتغيّر مع الوضعية' },
        p: { en: 'Pain that worsens when you lie flat, or eases when you lean forward, is more typical of pericardial or muscular causes. Pain reproduced by pressing a specific spot is often chest wall. That is reassuring, but it is a pattern rather than a diagnosis, and it is worth having examined if it is new.', ar: 'الألم الذي يزداد عند الاستلقاء أو يخف عند الميل للأمام أقرب لأسباب تامورية أو عضلية. والألم الذي يتكرر بالضغط على نقطة محددة غالبًا من جدار الصدر. هذا مطمئن، لكنه نمط لا تشخيص، ويستحق الفحص إذا كان جديدًا.' },
      },
      {
        h: { en: 'What the department will do', ar: 'ما سيفعله القسم' },
        p: { en: 'An ECG takes minutes and answers the most urgent question. Blood tests for troponin are repeated a few hours apart, because a single normal result early on does not exclude a heart attack. Depending on the result you may be admitted, referred for a stress test, or sent home with a clear plan for what to do if it returns.', ar: 'رسم القلب يستغرق دقائق ويجيب على السؤال الأهم. وتُعاد تحاليل التروبونين بعد ساعات، لأن نتيجة طبيعية واحدة في البداية لا تنفي النوبة القلبية. وبحسب النتيجة قد تُدخَل المستشفى أو تُحال لاختبار إجهاد أو تُصرَف بخطة واضحة لما تفعله إذا عاد الألم.' },
      },
    ],
  },
  {
    slug: 'blood-pressure',
    cat: { en: 'Heart', ar: 'القلب' },
    title: { en: 'Reading your blood pressure numbers', ar: 'كيف تقرأ أرقام ضغط الدم' },
    excerpt: { en: 'Two numbers, one cuff, and a great deal of unnecessary worry. Here is what each number is telling you.', ar: 'رقمان وجهاز قياس وقلق كبير بلا داعٍ. هذا ما يخبرك به كل رقم.' },
    author: 'ayesha-rahman',
    read: 5,
    date: '2026-10-29',
    body: [
      {
        h: { en: 'The top number', ar: 'الرقم العلوي' },
        p: { en: 'Systolic pressure is the peak pressure as the heart contracts. It rises naturally with age as arteries stiffen, and it is the number that most strongly predicts stroke risk after the age of fifty.', ar: 'الضغط الانقباضي هو أعلى ضغط عند انقباض القلب. يرتفع طبيعيًا مع العمر مع تصلب الشرايين، وهو الرقم الأكثر ارتباطًا بخطر السكتة بعد سن الخمسين.' },
      },
      {
        h: { en: 'The bottom number', ar: 'الرقم السفلي' },
        p: { en: 'Diastolic pressure is the pressure between beats. In younger adults it is often the first to rise. A single high reading is not a diagnosis: measure at home, seated, twice in the morning and twice in the evening, for a week.', ar: 'الضغط الانبساطي هو الضغط بين النبضات. عند صغار البالغين غالبًا ما يرتفع أولًا. وقراءة واحدة مرتفعة ليست تشخيصًا: قِس في المنزل، جالسًا، مرتين صباحًا ومرتين مساءً، لمدة أسبوع.' },
      },
      {
        h: { en: 'What actually helps', ar: 'ما يفيد فعلًا' },
        p: { en: 'Less salt, more walking, treating sleep apnoea and cutting alcohol all move the numbers measurably. Medication is added when they are not enough, and the target is set with your clinician rather than copied from a leaflet.', ar: 'تقليل الملح والمشي أكثر وعلاج انقطاع النفس النومي وتقليل الكحول كلها تغيّر الأرقام بشكل ملموس. ويُضاف الدواء حين لا تكفي، ويُحدَّد الهدف مع طبيبك لا يُنسخ من نشرة.' },
      },
    ],
  },
  {
    slug: 'children-screens',
    cat: { en: 'Children', ar: 'الأطفال' },
    title: { en: 'Screens and children’s eyes: the useful version', ar: 'الشاشات وعيون الأطفال: النسخة المفيدة' },
    excerpt: { en: 'Screens do not cause permanent damage. They do cause strain, and they displace the daylight that protects sight.', ar: 'الشاشات لا تسبب ضررًا دائمًا. لكنها تسبب الإجهاد، وتزاحم ضوء النهار الذي يحمي النظر.' },
    author: 'lin-wei',
    read: 4,
    date: '2026-10-12',
    body: [
      {
        h: { en: 'What the evidence supports', ar: 'ما يدعمه الدليل' },
        p: { en: 'Time outdoors is the best-evidenced protection against short-sightedness developing in childhood, roughly two hours a day. Screens matter mostly because they replace that time, and because close work without breaks causes temporary blur and headaches.', ar: 'الوقت في الهواء الطلق هو أفضل ما تدعمه الأدلة للوقاية من قصر النظر في الطفولة، نحو ساعتين يوميًا. وأهمية الشاشات ترجع أساسًا إلى أنها تحل محل هذا الوقت، ولأن العمل القريب دون فواصل يسبب زغللة مؤقتة وصداعًا.' },
      },
      {
        h: { en: 'The 20-20-20 habit', ar: 'عادة ٢٠-٢٠-٢٠' },
        p: { en: 'Every twenty minutes, look at something twenty feet away for twenty seconds. It is unglamorous and it works for the strain. Children rarely notice they are straining, so build it into the activity rather than asking them to remember.', ar: 'كل عشرين دقيقة، انظر إلى شيء على مسافة ستة أمتار لعشرين ثانية. الأمر بسيط وفعّال ضد الإجهاد. والأطفال لا يلاحظون إجهادهم عادة، لذا ادمج العادة في النشاط بدل أن تطلب منهم تذكّرها.' },
      },
      {
        h: { en: 'When to have eyes checked', ar: 'متى يُفحص النظر' },
        p: { en: 'Squinting at distance, sitting very close to the television, holding books unusually close, or a teacher reporting difficulty reading the board all warrant an eye test. Vision screening at school age catches most of what matters.', ar: 'تضييق العين للنظر البعيد، أو الجلوس قريبًا جدًا من التلفاز، أو تقريب الكتب بشكل غير معتاد، أو ملاحظة المعلم صعوبة في قراءة السبورة، كلها تستدعي فحص نظر. وفحص النظر في سن المدرسة يكتشف معظم ما يهم.' },
      },
    ],
  },
  {
    slug: 'mammogram',
    cat: { en: 'Women', ar: 'المرأة' },
    title: { en: 'What a mammogram actually shows', ar: 'ما يُظهره تصوير الثدي فعلًا' },
    excerpt: { en: 'A mammogram is a shadow of density, not a photograph of health. Knowing that makes the recall letter less frightening.', ar: 'تصوير الثدي ظلٌ للكثافة لا صورة للصحة. ومعرفة ذلك تجعل خطاب إعادة الفحص أقل إخافة.' },
    author: 'nina-petrova',
    read: 5,
    date: '2026-09-30',
    body: [
      {
        h: { en: 'Density is the variable', ar: 'الكثافة هي المتغير' },
        p: { en: 'Fat appears dark and glandular tissue appears white on a mammogram, and cancers also appear white. In dense breasts, that overlap hides small lesions, which is why some patients are offered ultrasound or tomosynthesis as well.', ar: 'يظهر الدهن داكنًا والنسيج الغدي أبيض في تصوير الثدي، والسرطانات تظهر بيضاء أيضًا. وفي الثدي الكثيف يُخفي هذا التداخل الآفات الصغيرة، ولذلك يُعرض على بعض المريضات السونار أو التصوير المقطعي للثدي.' },
      },
      {
        h: { en: 'Why you get called back', ar: 'لماذا يُطلب منك إعادة الفحص' },
        p: { en: 'Most recalls are not cancer. They happen because two images of the same tissue look different, or because a fold of skin or a benign cyst needs a second view. A recall is a question, not an answer.', ar: 'معظم طلبات الإعادة ليست سرطانًا. تحدث لأن صورتين للنسيج نفسه تبدوان مختلفتين، أو لأن ثنية جلد أو كيسًا حميدًا يحتاج منظورًا ثانيًا. الإعادة سؤال لا إجابة.' },
      },
      {
        h: { en: 'The interval that fits you', ar: 'الفترة المناسبة لك' },
        p: { en: 'Screening intervals are set by age, family history and previous findings. If a first-degree relative had breast cancer before menopause, the conversation starts earlier and may include genetic assessment. Bring the family history to the appointment in writing.', ar: 'تُحدَّد فترات الفحص بالعمر والتاريخ العائلي والنتائج السابقة. وإذا أُصيبت قريبة من الدرجة الأولى بسرطان الثدي قبل سن الأمل، يبدأ الحوار أبكر وقد يشمل تقييمًا جينيًا. أحضر التاريخ العائلي مكتوبًا إلى الموعد.' },
      },
    ],
  },
  {
    slug: 'sleep-brain',
    cat: { en: 'Brain', ar: 'المخ' },
    title: { en: 'Sleep and the ageing brain', ar: 'النوم والمخ مع التقدّم في العمر' },
    excerpt: { en: 'Waking at three in the morning is common and usually benign. Falling asleep in the afternoon is the sign worth investigating.', ar: 'الاستيقاظ في الثالثة فجرًا شائع وغالبًا حميد. أما النوم في العصر فهو العلامة التي تستحق الفحص.' },
    author: 'marcus-adeyemi',
    read: 5,
    date: '2026-09-08',
    body: [
      {
        h: { en: 'Architecture changes', ar: 'بنية النوم تتغيّر' },
        p: { en: 'Deep sleep shortens with age and awakenings become more frequent. That is normal. What is not normal is daytime sleepiness that interferes with driving, conversation or safety, or a bed partner describing long pauses in breathing.', ar: 'يقصر النوم العميق مع العمر وتزداد مرات الاستيقاظ. هذا طبيعي. وغير الطبيعي هو نعاس نهاري يعطّل القيادة أو الحوار أو السلامة، أو شريك يصف توقفًا طويلًا في التنفس.' },
      },
      {
        h: { en: 'Sleep and memory', ar: 'النوم والذاكرة' },
        p: { en: 'Sleep is when the day is consolidated into memory. Chronic short sleep is associated with faster cognitive decline, though the relationship is tangled with mood, pain and vascular health. Treating the sleep problem is worthwhile on its own terms.', ar: 'النوم هو وقت تثبيت اليوم في الذاكرة. ويرتبط قصر النوم المزمن بتراجع معرفي أسرع، وإن كانت العلاقة متشابكة مع المزاج والألم وصحة الأوعية. ومعالجة مشكلة النوم مفيدة بحد ذاتها.' },
      },
      {
        h: { en: 'What helps without a prescription', ar: 'ما يفيد دون وصفة' },
        p: { en: 'A fixed wake time, daylight in the morning, no alcohol as a sleep aid, and treating pain and prostate symptoms that fragment the night. Sleeping tablets are a short-term tool and lose effect quickly.', ar: 'وقت استيقاظ ثابت، وضوء نهار في الصباح، وتجنّب الكحول كمساعد للنوم، وعلاج الألم وأعراض البروستاتا التي تقطّع الليل. أما حبوب النوم فهي أداة قصيرة المدى ويفقد تأثيرها سريعًا.' },
      },
    ],
  },
  {
    slug: 'type-2-diabetes',
    cat: { en: 'Hormones', ar: 'الغدد' },
    title: { en: 'Type 2 diabetes without guesswork', ar: 'السكري من النوع الثاني بلا تخمين' },
    excerpt: { en: 'The plan that works is the one built around your actual week, not the ideal one printed in a booklet.', ar: 'الخطة التي تنجح هي المبنية على أسبوعك الحقيقي، لا المثالية المطبوعة في كتيّب.' },
    author: 'omar-farouk',
    read: 6,
    date: '2026-08-21',
    body: [
      {
        h: { en: 'Start with what you already do', ar: 'ابدأ بما تفعله بالفعل' },
        p: { en: 'Bring a week of ordinary meals and usual walking to the appointment. Adjusting a real routine by ten percent beats replacing it with one you will abandon by Thursday.', ar: 'أحضر أسبوعًا من وجباتك المعتادة ومشيك المعتاد إلى الموعد. تعديل روتين حقيقي بنسبة عشرة بالمئة أفضل من استبداله بروتين ستتركه بحلول الخميس.' },
      },
      {
        h: { en: 'Monitoring that answers a question', ar: 'مراقبة تجيب على سؤال' },
        p: { en: 'Finger-prick testing is useful when it changes a decision: before and after a new meal, or during illness. Testing four times a day forever, without acting on the numbers, is effort without benefit.', ar: 'قياس سكر الإصبع مفيد حين يغيّر قرارًا: قبل وجبة جديدة وبعدها، أو أثناء المرض. أما القياس أربع مرات يوميًا للأبد دون التصرف بناءً على الأرقام فهو جهد بلا فائدة.' },
      },
      {
        h: { en: 'The numbers that matter most', ar: 'الأرقام الأكثر أهمية' },
        p: { en: 'Blood pressure, kidney function, cholesterol and weight trend tell you more about your next decade than any single glucose reading. Review them once a year, together, rather than one at a time.', ar: 'ضغط الدم ووظائف الكلى والكوليسترول واتجاه الوزن تخبرك عن العقد القادم أكثر من أي قراءة سكر منفردة. راجعها مرة في السنة معًا لا كل واحدة على حدة.' },
      },
    ],
  },
]

export const NEWS = [
  {
    date: '2026-12-15',
    tag: { en: 'Facilities', ar: 'المرافق' },
    title: { en: 'A second cardiac imaging suite opens at Meridian Cairo', ar: 'افتتاح وحدة تصوير قلب ثانية في ميريديان القاهرة' },
    body: { en: 'The suite adds a second CT scanner dedicated to coronary imaging, which shortens the wait for outpatient cardiac CT from weeks to days. It sits beside the catheterisation labs so a scan and a procedure can happen in one visit.', ar: 'تضيف الوحدة جهاز أشعة مقطعية ثانيًا مخصصًا لتصوير الشرايين التاجية، ما يقلّص انتظار الأشعة المقطعية القلبية من أسابيع إلى أيام. وتقع بجوار غرف القسطرة لتُجرى الصورة والإجراء في زيارة واحدة.' },
  },
  {
    date: '2026-12-02',
    tag: { en: 'Research', ar: 'البحث' },
    title: { en: 'Early-phase trial opens for pancreatic cancer', ar: 'بدء تجربة مرحلة مبكرة لسرطان البنكرياس' },
    body: { en: 'The gastrointestinal team has opened a phase I study combining a targeted agent with standard chemotherapy in previously untreated disease. Eligibility is assessed by the trial team, not by self-referral, and participation is always voluntary.', ar: 'فتح فريق الجهاز الهضمي دراسة مرحلة أولى تجمع بين دواء موجّه والعلاج الكيميائي المعتاد في الحالات غير المعالَجة سابقًا. يقيّم فريق التجربة الأهلية، لا الترشيح الذاتي، والمشاركة طوعية دائمًا.' },
  },
  {
    date: '2026-11-20',
    tag: { en: 'Patients', ar: 'المرضى' },
    title: { en: 'A dedicated lounge for international patients at Central', ar: 'صالة مخصصة للمرضى الدوليين في سنترال' },
    body: { en: 'The new lounge brings the international desk, visa letters, interpretation and transfer coordination into one room on the ground floor, open from 07:00 to 21:00 every day.', ar: 'تجمع الصالة الجديدة مكتب المرضى الدوليين وخطابات التأشيرة والترجمة وتنسيق النقل في غرفة واحدة بالطابق الأرضي، مفتوحة من ٧:٠٠ إلى ٢١:٠٠ يوميًا.' },
  },
  {
    date: '2026-10-30',
    tag: { en: 'Partnership', ar: 'شراكة' },
    title: { en: 'Fellowship exchange with a Nairobi teaching hospital', ar: 'تبادل زمالات مع مستشفى تعليمي في نيروبي' },
    body: { en: 'Twelve clinical fellows a year will rotate between the two sites in emergency medicine, obstetrics and paediatric surgery. The programme is funded jointly and places are advertised through both hospitals.', ar: 'سيتناوب اثنا عشر زميلًا إكلينيكيًا سنويًا بين الموقعين في طب الطوارئ والنساء والتوليد وجراحة الأطفال. البرنامج ممول بالمشاركة وتُعلن المقاعد عبر المستشفيين.' },
  },
  {
    date: '2026-10-06',
    tag: { en: 'Community', ar: 'المجتمع' },
    title: { en: 'Walk-in vaccination clinics through the winter', ar: 'عيادات تطعيم بدون موعد طوال الشتاء' },
    body: { en: 'Influenza and pneumococcal vaccination are available without an appointment at all four campuses, including evenings and weekends. No registration is needed and there is no charge at the point of care.', ar: 'يتوفر تطعيم الإنفلونزا والمكورات الرئوية دون موعد في المواقع الأربعة، بما في ذلك الأمسيات وعطلة نهاية الأسبوع. لا حاجة لتسجيل ولا رسوم عند التقديم.' },
  },
]

export const EMERGENCY_NUMBERS = [
  { country: { en: 'United Kingdom', ar: 'المملكة المتحدة' }, number: '999' },
  { country: { en: 'European Union', ar: 'الاتحاد الأوروبي' }, number: '112' },
  { country: { en: 'Egypt', ar: 'مصر' }, number: '123' },
  { country: { en: 'United Arab Emirates', ar: 'الإمارات' }, number: '998' },
  { country: { en: 'Singapore', ar: 'سنغافورة' }, number: '995' },
  { country: { en: 'United States', ar: 'الولايات المتحدة' }, number: '911' },
]

export const PORTAL_SAMPLE = {
  appointments: [
    { what: { en: 'Cardiology follow-up · Dr Ayesha Rahman', ar: 'متابعة قلب · د. عائشة رحمن' }, when: '2027-01-14 · 09:15', where: { en: 'Meridian Central, Clinic 3B', ar: 'ميريديان سنترال، عيادة 3B' } },
    { what: { en: 'Blood pressure review · Nurse-led clinic', ar: 'مراجعة ضغط · عيادة تمريضية' }, when: '2027-02-02 · 11:00', where: { en: 'Meridian Central, Clinic 1A', ar: 'ميريديان سنترال، عيادة 1A' } },
  ],
  results: [
    { what: { en: 'Lipid profile', ar: 'صورة دهون الدم' }, when: '2026-12-18', status: { en: 'Ready to view', ar: 'جاهزة للعرض' } },
    { what: { en: 'Echocardiogram report', ar: 'تقرير إيكو القلب' }, when: '2026-12-18', status: { en: 'Ready to view', ar: 'جاهزة للعرض' } },
    { what: { en: '24-hour ECG (Holter)', ar: 'رسم قلب ٢٤ ساعة' }, when: '2026-12-19', status: { en: 'Being reported', ar: 'قيد التقرير' } },
  ],
  prescriptions: [
    { what: { en: 'Atorvastatin 20 mg · one at night', ar: 'أتورفاستاتين ٢٠ ملغ · قرص ليلًا' }, when: { en: 'Repeats left: 2', ar: 'إعادات متبقية: ٢' } },
    { what: { en: 'Bisoprolol 2.5 mg · one each morning', ar: 'بيسوبرولول ٢.٥ ملغ · قرص صباحًا' }, when: { en: 'Repeats left: 4', ar: 'إعادات متبقية: ٤' } },
  ],
  messages: [
    { from: { en: 'Cardiology coordinator', ar: 'منسّق قسم القلب' }, text: { en: 'Your Holter report will be uploaded by Friday. No action needed until then.', ar: 'سيُرفع تقرير الهولتر بحلول الجمعة. لا حاجة لأي إجراء حتى ذلك الحين.' }, when: '2026-12-19' },
    { from: { en: 'Pharmacy', ar: 'الصيدلية' }, text: { en: 'Your repeat prescription is ready for collection at the ground-floor pharmacy.', ar: 'وصفتك المتكررة جاهزة للاستلام من صيدلية الطابق الأرضي.' }, when: '2026-12-17' },
  ],
  bills: [
    { what: { en: 'Consultation · Dr A. Rahman', ar: 'استشارة · د. ع. رحمن' }, amount: '£180', status: { en: 'Paid by insurer', ar: 'مدفوعة من التأمين' } },
    { what: { en: 'Echocardiogram', ar: 'إيكو القلب' }, amount: '£240', status: { en: 'Paid by insurer', ar: 'مدفوعة من التأمين' } },
    { what: { en: 'Holter monitor', ar: 'جهاز هولتر' }, amount: '£95', status: { en: 'Awaiting insurer', ar: 'بانتظار التأمين' } },
  ],
}

export const INSURANCE_FAQ = [
  {
    q: { en: 'Do I need a referral letter?', ar: 'هل أحتاج خطاب إحالة؟' },
    a: { en: 'For most insurers, yes. A short letter from your family doctor describing the problem is enough, and it can be uploaded after you book. Self-pay patients do not need one.', ar: 'معظم شركات التأمين تشترط ذلك. يكفي خطاب قصير من طبيبك يصف المشكلة، ويمكن رفعه بعد الحجز. أما المرضى الذين يدفعون مباشرة فلا يحتاجون إليه.' },
  },
  {
    q: { en: 'Will you bill my insurer directly?', ar: 'هل تفاتحون شركة التأمين مباشرة؟' },
    a: { en: 'Where we hold a direct-billing agreement, yes. If we do not, you pay and claim, and we issue an itemised invoice with the codes your insurer needs. The pre-authorisation desk will confirm which applies before your appointment.', ar: 'حيث يوجد اتفاق فاتورة مباشرة، نعم. وإلا فأنت تدفع وتطالب، ونصدر فاتورة مفصّلة بالأكواد التي تحتاجها شركتك. ويؤكد مكتب الموافقات المسبقة أي الحالتين تنطبق قبل موعدك.' },
  },
  {
    q: { en: 'What if my treatment is not covered?', ar: 'وإذا لم يكن العلاج مشمولًا؟' },
    a: { en: 'You are told the cost in writing before treatment starts, including the parts your insurer has excluded. Nothing proceeds without your written agreement to the estimate.', ar: 'تُبلَّغ بالتكلفة كتابةً قبل بدء العلاج، بما يشمل الأجزاء المستثناة من التأمين. ولا شيء يبدأ دون موافقتك المكتوبة على التقدير.' },
  },
  {
    q: { en: 'Can I get an estimate before I book?', ar: 'هل يمكنني الحصول على تقدير قبل الحجز؟' },
    a: { en: 'Yes. Send the clinic, the procedure and your insurer through the contact form and the billing team will return a written estimate, usually within two working days.', ar: 'نعم. أرسل العيادة والإجراء وشركة التأمين عبر نموذج التواصل وسيعيد فريق الفواتير تقديرًا مكتوبًا، عادة خلال يومي عمل.' },
  },
]

export const INTERNATIONAL_STEPS = [
  { title: { en: 'Send your records', ar: 'أرسل تقاريرك' }, text: { en: 'Upload reports, imaging and a short summary of your question. A consultant reviews them before you travel and tells you whether the trip is needed.', ar: 'ارفع التقارير والصور وملخصًا قصيرًا لسؤالك. يراجعها استشاري قبل سفرك ويخبرك إن كانت الرحلة ضرورية.' } },
  { title: { en: 'A written plan and estimate', ar: 'خطة وتقدير مكتوب' }, text: { en: 'You receive the proposed plan, the length of stay, and a cost estimate in your currency, with the parts that are certain and the parts that are not.', ar: 'تستلم الخطة المقترحة ومدة الإقامة وتقدير التكلفة بعملتك، مع الأجزاء المؤكدة والأجزاء غير المؤكدة.' } },
  { title: { en: 'Visa and travel letters', ar: 'خطابات التأشيرة والسفر' }, text: { en: 'The international desk issues invitation letters for medical visas and can coordinate with your embassy on timing.', ar: 'يصدر المكتب الدولي خطابات دعوة لتأشيرات العلاج ويمكنه التنسيق مع سفارتك بشأن التوقيت.' } },
  { title: { en: 'Arrival and first appointment', ar: 'الوصول والموعد الأول' }, text: { en: 'Airport transfer, accommodation near the campus and an interpreter are arranged in advance. Your first appointment is usually within 48 hours of arrival.', ar: 'يُرتَّب النقل من المطار والسكن قرب الحرم والمترجم مسبقًا. وموعدك الأول عادة خلال ٤٨ ساعة من الوصول.' } },
  { title: { en: 'Treatment and family updates', ar: 'العلاج وتحديثات الأسرة' }, text: { en: 'A named coordinator sends a daily update to the family contact you nominate, in the language you choose.', ar: 'يرسل منسّق بالاسم تحديثًا يوميًا إلى جهة الاتصال التي تحددها من أسرتك، باللغة التي تختارها.' } },
  { title: { en: 'Going home', ar: 'العودة إلى الوطن' }, text: { en: 'You leave with a discharge summary, imaging on a disc, prescriptions and a follow-up plan your own doctor can continue.', ar: 'تغادر بملخص خروج وصور على قرص ووصفات وخطة متابعة يستطيع طبيبك إكمالها.' } },
]
