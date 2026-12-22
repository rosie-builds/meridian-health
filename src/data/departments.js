// Meridian Health — departments. All copy is fictional sample content for a design demonstration.

export const CATEGORIES = [
  { id: 'heart', en: 'Heart & vascular', ar: 'القلب والأوعية' },
  { id: 'cancer', en: 'Cancer', ar: 'الأورام' },
  { id: 'brain', en: 'Brain & spine', ar: 'المخ والأعصاب' },
  { id: 'bones', en: 'Bones & joints', ar: 'العظام والمفاصل' },
  { id: 'children', en: "Children's health", ar: 'صحة الطفل' },
  { id: 'women', en: "Women's health", ar: 'صحة المرأة' },
  { id: 'digestive', en: 'Digestive health', ar: 'الجهاز الهضمي' },
  { id: 'lungs', en: 'Lungs', ar: 'الجهاز التنفسي' },
  { id: 'kidneys', en: 'Kidneys & urinary', ar: 'الكلى والمسالك' },
  { id: 'senses', en: 'Eyes, ears & skin', ar: 'العيون والأذن والجلد' },
  { id: 'hormones', en: 'Hormones & diabetes', ar: 'الغدد والسكري' },
  { id: 'mind', en: 'Mental health', ar: 'الصحة النفسية' },
  { id: 'emergency', en: 'Emergency', ar: 'الطوارئ' },
  { id: 'diagnostics', en: 'Diagnostics', ar: 'التشخيص' },
  { id: 'movement', en: 'Movement & recovery', ar: 'الحركة والتأهيل' },
]

export const DEPARTMENTS = [
  {
    slug: 'cardiology',
    icon: 'heart',
    image: '/img/operating-theatre.jpg',
    category: 'heart',
    featured: true,
    name: { en: 'Cardiology & Heart Surgery', ar: 'القلب والأوعية الدموية وجراحة القلب' },
    short: { en: 'Cardiology', ar: 'القلب' },
    tagline: { en: 'One team from the first ECG to recovery.', ar: 'فريق واحد من أول رسم قلب حتى التعافي.' },
    overview: {
      en: [
        'Interventional cardiologists, cardiac surgeons, electrophysiologists and cardiac imaging specialists work from a single clinic list, so a diagnosis made in the morning can be reviewed by the whole team the same afternoon.',
        'We look after the full arc of heart disease: risk assessment and prevention, coronary and structural intervention, rhythm disorders, heart failure, and rehabilitation after surgery.',
      ],
      ar: [
        'يعمل أطباء القلب التداخلي وجراحو القلب وأخصائيو كهربية القلب والتصوير في قائمة عيادات واحدة، حتى يُراجع التشخيص الذي يُجرى في الصباح بواسطة الفريق كله في العصر نفسه.',
        'نرافق المريض في كل مراحل مرض القلب: تقييم المخاطر والوقاية، والتدخلات التاجية والتركيبية، واضطرابات النظم، وفشل القلب، والتأهيل بعد الجراحة.',
      ],
    },
    treats: {
      en: ['Coronary artery disease', 'Heart valve disease', 'Atrial fibrillation and other arrhythmias', 'Heart failure'],
      ar: ['مرض الشرايين التاجية', 'أمراض صمامات القلب', 'الرجفان الأذيني واضطرابات النظم', 'فشل القلب'],
    },
    services: {
      en: ['Diagnostic catheterisation and angioplasty', 'TAVI and structural heart intervention', 'Ablation and device implantation', 'Cardiac surgery and rehabilitation'],
      ar: ['القسطرة التشخيصية وتوسيع الشرايين', 'تدخلات الصمام الأورطي بالقسطرة', 'استئصال اضطرابات النظم وزراعة الأجهزة', 'جراحة القلب والتأهيل'],
    },
  },
  {
    slug: 'oncology',
    icon: 'lab',
    image: '/img/oncology-suite.jpg',
    category: 'cancer',
    featured: true,
    name: { en: 'Oncology & Haematology', ar: 'الأورام وأمراض الدم' },
    short: { en: 'Oncology', ar: 'الأورام' },
    tagline: { en: 'A plan built around one patient, not one tumour type.', ar: 'خطة تُبنى حول المريض، لا حول نوع الورم.' },
    overview: {
      en: [
        'Every new cancer diagnosis at Meridian is discussed at a multidisciplinary meeting before treatment starts: medical and radiation oncologists, surgeons, radiologists, pathologists and specialist nurses sit in the same room.',
        'Treatment is delivered in a calm day-unit with private infusion bays, and a named clinical nurse specialist stays with you from diagnosis through follow-up.',
      ],
      ar: [
        'كل تشخيص جديد للسرطان في ميريديان يُناقش في اجتماع متعدد التخصصات قبل بدء العلاج: أطباء الأورام والعلاج الإشعاعي والجراحون وأطباء الأشعة وعلماء الأنسجة وتمريض متخصص في غرفة واحدة.',
        'يُقدَّم العلاج في وحدة نهارية هادئة بغرف تسريب خاصة، وتبقى معك ممرضة إكلينيكية متخصصة بالاسم من التشخيص حتى المتابعة.',
      ],
    },
    treats: {
      en: ['Breast and gynaecological cancers', 'Lung and gastrointestinal cancers', 'Blood cancers and benign haematology', 'Skin, thyroid and head-and-neck cancers'],
      ar: ['سرطانات الثدي والجهاز التناسلي', 'سرطانات الرئة والجهاز الهضمي', 'سرطانات الدم وأمراض الدم الحميدة', 'سرطانات الجلد والغدة الدرقية والرأس والرقبة'],
    },
    services: {
      en: ['Multidisciplinary tumour board', 'Chemotherapy, immunotherapy and targeted therapy', 'Precision radiation including SBRT', 'Survivorship and palliative care'],
      ar: ['مجلس أورام متعدد التخصصات', 'العلاج الكيميائي والمناعي والموجّه', 'العلاج الإشعاعي الدقيق', 'رعاية ما بعد الشفاء والرعاية التلطيفية'],
    },
  },
  {
    slug: 'neuroscience',
    icon: 'brain',
    image: '/img/neuro-lab.jpg',
    category: 'brain',
    featured: true,
    name: { en: 'Neurology & Neurosurgery', ar: 'المخ والأعصاب وجراحة الأعصاب' },
    short: { en: 'Neurosciences', ar: 'علوم الأعصاب' },
    tagline: { en: 'The brain, treated with patience and precision.', ar: 'المخ، يُعالَج بالصبر والدقة.' },
    overview: {
      en: [
        'Neurologists, neurosurgeons, neuro-radiologists and neuropsychologists share one imaging and ward team, which shortens the distance between a scan, a decision and an operation.',
        'We run dedicated clinics for headache, epilepsy, movement disorders, multiple sclerosis and memory, alongside a 24/7 thrombectomy service for stroke.',
      ],
      ar: [
        'يشترك أطباء الأعصاب وجراحو الأعصاب وأطباء الأشعة العصبية والأخصائيون النفسيون العصبيون في فريق تصوير وقسم واحد، ما يقصّر المسافة بين الأشعة والقرار والجراحة.',
        'لدينا عيادات متخصصة للصداع والصرع واضطرابات الحركة والتصلب المتعدد والذاكرة، إلى جانب خدمة استخراج الجلطة على مدار الساعة للسكتة الدماغية.',
      ],
    },
    treats: {
      en: ['Stroke and transient ischaemic attack', 'Epilepsy', 'Brain and spinal tumours', 'Parkinson’s disease and movement disorders'],
      ar: ['السكتة الدماغية والنوبة العابرة', 'الصرع', 'أورام المخ والحبل الشوكي', 'باركنسون واضطرابات الحركة'],
    },
    services: {
      en: ['24/7 stroke thrombectomy', 'Awake craniotomy and image-guided surgery', 'Epilepsy monitoring unit', 'Deep brain stimulation'],
      ar: ['استخراج الجلطة على مدار الساعة', 'جراحة المخ واليقظة الكاملة والجراحة الموجهة بالتصوير', 'وحدة مراقبة الصرع', 'التحفيز العميق للمخ'],
    },
  },
  {
    slug: 'orthopaedics',
    icon: 'bone',
    image: '/img/rehab-gym.jpg',
    category: 'bones',
    featured: true,
    name: { en: 'Orthopaedics & Spine', ar: 'العظام والعمود الفقري' },
    short: { en: 'Orthopaedics', ar: 'العظام' },
    tagline: { en: 'Back to walking, lifting, playing.', ar: 'عودة إلى المشي والرفع واللعب.' },
    overview: {
      en: [
        'Our orthopaedic surgeons specialise by joint and by sport, and work beside physiotherapists and pain specialists in the same outpatient building.',
        'Where surgery can be avoided we say so. Where it cannot, minimally invasive and robotic-assisted techniques are used to shorten recovery.',
      ],
      ar: [
        'يتخصص جراحو العظام لدينا حسب المفصل وحسب الرياضة، ويعملون إلى جانب أخصائيي العلاج الطبيعي والألم في مبنى العيادات نفسه.',
        'حين يمكن تجنّب الجراحة نقول ذلك. وحين لا يمكن، نستخدم تقنيات طفيفة التوغل والجراحة بمساعدة الروبوت لتقصير فترة التعافي.',
      ],
    },
    treats: {
      en: ['Hip and knee arthritis', 'Sports injuries and ligament repair', 'Spinal disc and stenosis problems', 'Fractures and trauma'],
      ar: ['خشونة الورك والركبة', 'إصابات الرياضة وترميم الأربطة', 'مشكلات أقراص العمود الفقري والتضيّق', 'الكسور والإصابات'],
    },
    services: {
      en: ['Robotic-assisted joint replacement', 'Arthroscopic and ligament surgery', 'Complex spine surgery', 'Fracture clinics and plaster room'],
      ar: ['استبدال المفاصل بمساعدة الروبوت', 'جراحة المنظار والأربطة', 'جراحة العمود الفقري المعقدة', 'عيادات الكسور وغرفة الجبس'],
    },
  },
  {
    slug: 'paediatrics',
    icon: 'child',
    image: '/img/paediatric-ward.jpg',
    category: 'children',
    featured: true,
    name: { en: "Children's Health", ar: 'صحة الطفل' },
    short: { en: "Children's", ar: 'الأطفال' },
    tagline: { en: 'Built for small patients and worried parents.', ar: 'مصمَّم للمرضى الصغار وللآباء القلقين.' },
    overview: {
      en: [
        'A separate children’s entrance, waiting area and ward keep young patients away from adult clinics. Play specialists prepare children for procedures in plain language.',
        'Paediatricians, paediatric surgeons, neonatologists and child psychologists work as one team, with a parents’ room on every floor.',
      ],
      ar: [
        'مدخل وصالة انتظار وقسم منفصل للأطفال يُبعِد المرضى الصغار عن عيادات الكبار. وأخصائيو اللعب يهيّئون الطفل للإجراءات بلغة بسيطة.',
        'يعمل أطباء الأطفال وجراحو الأطفال وأطباء حديثي الولادة والأخصائيون النفسيون للأطفال كفريق واحد، مع غرفة للآباء في كل طابق.',
      ],
    },
    treats: {
      en: ['Newborn and premature care', 'Childhood asthma and allergies', 'Growth, feeding and development concerns', 'Paediatric surgery and urology'],
      ar: ['رعاية المواليد والمبتسرين', 'الربو والحساسية عند الأطفال', 'مشكلات النمو والتغذية والتطور', 'جراحة ومسالك الأطفال'],
    },
    services: {
      en: ['Level 3 neonatal unit', 'Paediatric day surgery', 'Allergy testing clinic', 'Development and behaviour clinic'],
      ar: ['وحدة حديثي الولادة من المستوى الثالث', 'جراحة الأطفال النهارية', 'عيادة اختبارات الحساسية', 'عيادة النمو والسلوك'],
    },
  },
  {
    slug: 'maternity',
    icon: 'woman',
    image: '/img/maternity.jpg',
    category: 'women',
    featured: true,
    name: { en: "Women's Health & Maternity", ar: 'صحة المرأة والولادة' },
    short: { en: 'Maternity', ar: 'الولادة' },
    tagline: { en: 'One midwife you know, in a room that feels calm.', ar: 'قابلة تعرفينها، في غرفة تشعرك بالهدوء.' },
    overview: {
      en: [
        'Continuity of care is the point: you meet a small team of midwives and consultants during pregnancy and one of them is with you in labour.',
        'Alongside maternity we run gynaecology, fertility, menopause and gynaecological oncology clinics, with imaging and laboratory work on the same floor.',
      ],
      ar: [
        'استمرارية الرعاية هي الأساس: تتعرّفين على فريق صغير من القابلات والاستشاريين خلال الحمل، ويكون أحدهم معك في الولادة.',
        'إلى جانب الولادة، لدينا عيادات النساء والخصوبة وسن الأمل وأورام النساء، مع التصوير والمختبر في الطابق نفسه.',
      ],
    },
    treats: {
      en: ['Pregnancy and high-risk pregnancy', 'Fertility and assisted conception', 'Menopause and hormonal health', 'Gynaecological conditions'],
      ar: ['الحمل والحمل عالي الخطورة', 'الخصوبة والمساعدة على الإنجاب', 'سن الأمل والصحة الهرمونية', 'أمراض النساء'],
    },
    services: {
      en: ['Midwife-led birth suites', 'Fetal medicine and scanning', 'Fertility laboratory', 'Minimally invasive gynaecological surgery'],
      ar: ['غرف ولادة بإشراف القابلات', 'طب الأجنة والسونار', 'مختبر الخصوبة', 'جراحة نسائية طفيفة التوغل'],
    },
  },
  {
    slug: 'gastroenterology',
    icon: 'stomach',
    image: '/img/operating-theatre.jpg',
    category: 'digestive',
    name: { en: 'Digestive Health', ar: 'الجهاز الهضمي' },
    short: { en: 'Digestive health', ar: 'الجهاز الهضمي' },
    tagline: { en: 'Answers for symptoms people learn to live with.', ar: 'إجابات لأعراض اعتاد الناس على تحمّلها.' },
    overview: {
      en: [
        'Gastroenterologists, hepatologists, colorectal surgeons and dietitians run combined clinics for symptoms that are hard to place: pain, bloating, reflux, altered bowel habit.',
        'Endoscopy is performed in a dedicated unit with sedation by an anaesthetist, and results are explained before you leave.',
      ],
      ar: [
        'يعمل أطباء الجهاز الهضمي والكبد وجراحو القولون والمستقيم وأخصائيو التغذية في عيادات مشتركة لأعراض يصعب تحديدها: الألم والانتفاخ والحموضة وتغيّر عادات الأمعاء.',
        'يُجرى المنظار في وحدة مخصصة مع تخدير بواسطة طبيب تخدير، وتُشرح النتائج قبل مغادرتك.',
      ],
    },
    treats: {
      en: ['Reflux and swallowing difficulty', 'Inflammatory bowel disease', 'Liver disease', 'Colon cancer screening'],
      ar: ['الحموضة وصعوبة البلع', 'أمراض الأمعاء الالتهابية', 'أمراض الكبد', 'فحص سرطان القولون'],
    },
    services: {
      en: ['Diagnostic and therapeutic endoscopy', 'Colonoscopy and polyp removal', 'Liver clinic and fibroscan', 'Dietitian-led gut clinic'],
      ar: ['المنظار التشخيصي والعلاجي', 'منظار القولون واستئصال السلائل', 'عيادة الكبد والفيبروسكان', 'عيادة الأمعاء بإشراف أخصائي التغذية'],
    },
  },
  {
    slug: 'pulmonology',
    icon: 'lungs',
    image: '/img/imaging-mri.jpg',
    category: 'lungs',
    name: { en: 'Respiratory Medicine', ar: 'الجهاز التنفسي' },
    short: { en: 'Respiratory', ar: 'التنفس' },
    tagline: { en: 'Breathing easier, measured properly.', ar: 'تنفّس أسهل، بقياس دقيق.' },
    overview: {
      en: [
        'Our lung team covers asthma, COPD, sleep apnoea, interstitial lung disease and lung cancer investigation, with a physiology laboratory that measures rather than estimates.',
        'A pulmonary rehabilitation course runs in small groups, and a sleep service offers home testing before any overnight stay.',
      ],
      ar: [
        'يغطي فريق الرئة الربو والانسداد الرئوي المزمن وانقطاع النفس النومي وأمراض الرئة الخلالية وتقصّي سرطان الرئة، مع مختبر وظائف يقيس بدل أن يقدّر.',
        'يُقدَّم برنامج تأهيل رئوي في مجموعات صغيرة، وتتيح خدمة النوم اختبارًا منزليًا قبل أي مبيت.',
      ],
    },
    treats: {
      en: ['Asthma and COPD', 'Sleep apnoea', 'Interstitial lung disease', 'Suspected lung cancer'],
      ar: ['الربو والانسداد الرئوي المزمن', 'انقطاع النفس النومي', 'أمراض الرئة الخلالية', 'الاشتباه في سرطان الرئة'],
    },
    services: {
      en: ['Full lung function laboratory', 'Bronchoscopy and EBUS', 'Home sleep studies', 'Pulmonary rehabilitation'],
      ar: ['مختبر كامل لوظائف الرئة', 'منظار القصبات والـEBUS', 'دراسات نوم منزلية', 'تأهيل رئوي'],
    },
  },
  {
    slug: 'nephrology',
    icon: 'kidney',
    image: '/img/imaging-mri.jpg',
    category: 'kidneys',
    name: { en: 'Kidney & Urology', ar: 'الكلى والمسالك البولية' },
    short: { en: 'Kidney', ar: 'الكلى' },
    tagline: { en: 'Protecting kidney function for the long term.', ar: 'حماية وظائف الكلى على المدى الطويل.' },
    overview: {
      en: [
        'Nephrologists and urologists work together on stones, obstruction, infection and chronic kidney disease, with vascular access and dialysis on the same site.',
        'Transplant assessment is coordinated with our transplant surgeons and the international patients desk for patients travelling for care.',
      ],
      ar: [
        'يعمل أطباء الكلى والمسالك معًا في الحصوات والانسداد والالتهابات وأمراض الكلى المزمنة، مع المنافذ الوعائية والغسيل الكلوي في الموقع نفسه.',
        'يُنسَّق تقييم الزراعة مع جراحي الزراعة ومكتب المرضى الدوليين للمرضى المسافرين للعلاج.',
      ],
    },
    treats: {
      en: ['Chronic kidney disease', 'Kidney stones', 'Urinary infection and obstruction', 'Prostate and bladder conditions'],
      ar: ['أمراض الكلى المزمنة', 'حصوات الكلى', 'التهابات وانسداد المسالك', 'أمراض البروستاتا والمثانة'],
    },
    services: {
      en: ['Haemodialysis unit', 'Lithotripsy and ureteroscopy', 'Transplant assessment', 'Urodynamics laboratory'],
      ar: ['وحدة الغسيل الكلوي', 'تفتيت الحصوات ومنظار الحالب', 'تقييم الزراعة', 'مختبر ديناميكا البول'],
    },
  },
  {
    slug: 'ophthalmology',
    icon: 'eye',
    image: '/img/imaging-mri.jpg',
    category: 'senses',
    name: { en: 'Eye Care', ar: 'طب العيون' },
    short: { en: 'Eye care', ar: 'العيون' },
    tagline: { en: 'Sight is a specialty of small margins.', ar: 'البصر تخصص الهوامش الصغيرة.' },
    overview: {
      en: [
        'Cataract, glaucoma, retina and corneal services run from a single diagnostic floor with OCT, visual fields and retinal photography in one visit.',
        'Refractive surgery is offered only after a full assessment, and we will tell you when glasses remain the better answer.',
      ],
      ar: [
        'تعمل خدمات المياه البيضاء والجلوكوما والشبكية والقرنية من طابق تشخيصي واحد يضم التصوير المقطعي للشبكية ومجال الرؤية وتصوير قاع العين في زيارة واحدة.',
        'تُقدَّم جراحة تصحيح النظر بعد تقييم كامل فقط، ونخبرك بصراحة حين تبقى النظارة هي الحل الأفضل.',
      ],
    },
    treats: {
      en: ['Cataract', 'Glaucoma', 'Diabetic eye disease', 'Dry eye and corneal disorders'],
      ar: ['المياه البيضاء', 'الجلوكوما', 'اعتلال الشبكية السكري', 'جفاف العين وأمراض القرنية'],
    },
    services: {
      en: ['Phacoemulsification cataract surgery', 'Retinal injection clinic', 'Glaucoma monitoring', 'Paediatric eye clinic'],
      ar: ['جراحة المياه البيضاء بالموجات فوق الصوتية', 'عيادة حقن الشبكية', 'متابعة الجلوكوما', 'عيادة عيون الأطفال'],
    },
  },
  {
    slug: 'ent',
    icon: 'ear',
    image: '/img/operating-theatre.jpg',
    category: 'senses',
    name: { en: 'Ear, Nose & Throat', ar: 'الأذن والأنف والحنجرة' },
    short: { en: 'ENT', ar: 'الأنف والأذن' },
    tagline: { en: 'Hearing, breathing, speaking — restored.', ar: 'السمع والتنفّس والصوت — تُستعاد.' },
    overview: {
      en: [
        'Our ENT surgeons cover sinus, ear, voice and head-and-neck work, supported by audiologists, speech therapists and a balance clinic.',
        'Paediatric ENT runs separate lists so children are seen in a quieter part of the day.',
      ],
      ar: [
        'يغطي جراحو الأنف والأذن والحنجرة الجيوب والأذن والصوت وجراحة الرأس والرقبة، بدعم من أخصائيي السمع والنطق وعيادة التوازن.',
        'تُجرى قوائم منفصلة لأنف وأذن الأطفال ليُرى الطفل في جزء أهدأ من اليوم.',
      ],
    },
    treats: {
      en: ['Chronic sinusitis and nasal blockage', 'Hearing loss and tinnitus', 'Tonsils, adenoids and childhood snoring', 'Voice and swallowing disorders'],
      ar: ['التهاب الجيوب المزمن وانسداد الأنف', 'ضعف السمع وطنين الأذن', 'اللوزتان واللحمية وشخير الأطفال', 'اضطرابات الصوت والبلع'],
    },
    services: {
      en: ['Endoscopic sinus surgery', 'Cochlear implant assessment', 'Audiology and hearing aids', 'Voice clinic'],
      ar: ['جراحة الجيوب بالمنظار', 'تقييم زراعة القوقعة', 'السمع والمعينات السمعية', 'عيادة الصوت'],
    },
  },
  {
    slug: 'dermatology',
    icon: 'skin',
    image: '/img/hero-atrium.jpg',
    category: 'senses',
    name: { en: 'Dermatology', ar: 'الجلدية' },
    short: { en: 'Dermatology', ar: 'الجلدية' },
    tagline: { en: 'Skin, examined closely and treated gently.', ar: 'الجلد، يُفحص بدقة ويُعالج بلطف.' },
    overview: {
      en: [
        'General dermatology, skin cancer, paediatric skin and patch testing share one clinic, with same-day biopsy for lesions that need it.',
        'Our laser and minor-surgery suite handles moles, cysts and scarring in a single visit where possible.',
      ],
      ar: [
        'تتقاسم الجلدية العامة وسرطان الجلد وجلدية الأطفال واختبارات الحساسية عيادة واحدة، مع خزعة في اليوم نفسه للآفات التي تحتاج ذلك.',
        'تتعامل وحدة الليزر والجراحة الصغرى مع الشامات والأكياس والندبات في زيارة واحدة حين يمكن.',
      ],
    },
    treats: {
      en: ['Eczema and psoriasis', 'Acne and scarring', 'Suspicious moles and skin cancer', 'Hair loss'],
      ar: ['الإكزيما والصدفية', 'حب الشباب والندبات', 'الشامات المشبوهة وسرطان الجلد', 'تساقط الشعر'],
    },
    services: {
      en: ['Dermoscopy and same-day biopsy', 'Phototherapy unit', 'Patch testing', 'Laser and minor surgery'],
      ar: ['التنظير الجلدي والخزعة في اليوم نفسه', 'وحدة العلاج الضوئي', 'اختبارات الحساسية الجلدية', 'الليزر والجراحة الصغرى'],
    },
  },
  {
    slug: 'endocrinology',
    icon: 'hormone',
    image: '/img/neuro-lab.jpg',
    category: 'hormones',
    name: { en: 'Diabetes & Endocrinology', ar: 'السكري والغدد الصماء' },
    short: { en: 'Endocrinology', ar: 'الغدد' },
    tagline: { en: 'Hormones explained, numbers made usable.', ar: 'الهرمونات تُشرح، والأرقام تصبح مفيدة.' },
    overview: {
      en: [
        'Type 1 and type 2 diabetes, thyroid disease, bone health and pituitary conditions are managed by a team that includes diabetes nurses and dietitians.',
        'Insulin starts, pump therapy and continuous glucose monitoring are set up in clinic, not handed over as a leaflet.',
      ],
      ar: [
        'تُدار السكري من النوع الأول والثاني وأمراض الغدة الدرقية وصحة العظام وأمراض الغدة النخامية بفريق يضم ممرضي السكري وأخصائيي التغذية.',
        'يُبدأ العلاج بالأنسولين ومضخاته ومراقبة الجلوكوز المستمرة في العيادة، لا بتسليم نشرة.',
      ],
    },
    treats: {
      en: ['Type 1 and type 2 diabetes', 'Thyroid nodules and thyroid disease', 'Osteoporosis', 'Pituitary and adrenal conditions'],
      ar: ['السكري من النوع الأول والثاني', 'عقيدات وأمراض الغدة الدرقية', 'هشاشة العظام', 'أمراض الغدة النخامية والكظرية'],
    },
    services: {
      en: ['Insulin pump and CGM clinic', 'Thyroid ultrasound and biopsy', 'Bone density scanning', 'Dietitian-led education'],
      ar: ['عيادة مضخة الأنسولين والمراقبة المستمرة', 'سونار وخزعة الغدة الدرقية', 'قياس كثافة العظام', 'تثقيف بإشراف أخصائي التغذية'],
    },
  },
  {
    slug: 'psychiatry',
    icon: 'mind',
    image: '/img/hero-atrium.jpg',
    category: 'mind',
    name: { en: 'Mental Health', ar: 'الصحة النفسية' },
    short: { en: 'Mental health', ar: 'الصحة النفسية' },
    tagline: { en: 'Care that starts with being heard.', ar: 'رعاية تبدأ بأن يُسمَع الإنسان.' },
    overview: {
      en: [
        'Psychiatrists, clinical psychologists and therapists see adults and adolescents in rooms away from the main clinical corridors, with appointment times that allow a full hour.',
        'We work alongside neurology and pain services where physical and mental health overlap, and we are explicit about what we do not treat on an outpatient basis.',
      ],
      ar: [
        'يستقبل أطباء النفس والأخصائيون النفسيون الإكلينيكيون والمعالجون البالغين والمراهقين في غرف بعيدة عن ممرات العيادات، بمواعيد تسمح بساعة كاملة.',
        'نعمل مع خدمات الأعصاب والألم حيث تتقاطع الصحة الجسدية والنفسية، ونكون صريحين فيما لا نعالجه في العيادات الخارجية.',
      ],
    },
    treats: {
      en: ['Anxiety and panic', 'Depression', 'ADHD in adults', 'Sleep and stress-related conditions'],
      ar: ['القلق ونوبات الهلع', 'الاكتئاب', 'اضطراب نقص الانتباه عند البالغين', 'اضطرابات النوم والضغط النفسي'],
    },
    services: {
      en: ['One-hour assessment appointments', 'Cognitive behavioural therapy', 'Medication review', 'Adolescent clinic'],
      ar: ['مواعيد تقييم لمدة ساعة', 'العلاج المعرفي السلوكي', 'مراجعة الأدوية', 'عيادة المراهقين'],
    },
  },
  {
    slug: 'rheumatology',
    icon: 'bone',
    image: '/img/rehab-gym.jpg',
    category: 'bones',
    name: { en: 'Rheumatology', ar: 'الروماتيزم' },
    short: { en: 'Rheumatology', ar: 'الروماتيزم' },
    tagline: { en: 'Joint pain taken seriously, and treated early.', ar: 'ألم المفاصل يُؤخذ بجدية ويُعالج مبكرًا.' },
    overview: {
      en: [
        'Inflammatory arthritis, lupus, vasculitis and connective tissue disease are diagnosed and monitored in a clinic that runs its own ultrasound.',
        'Early treatment matters, so urgent referrals are seen within days where the clinic list allows, and shared care plans go to your family doctor.',
      ],
      ar: [
        'تُشخَّص وتُتابَع التهابات المفاصل والذئبة والتهاب الأوعية وأمراض النسيج الضام في عيادة تمتلك جهاز سونار خاصًا بها.',
        'العلاج المبكر مهم، لذا تُرى الإحالات العاجلة في غضون أيام حين يسمح جدول العيادة، وتُرسل خطط الرعاية المشتركة إلى طبيبك.',
      ],
    },
    treats: {
      en: ['Rheumatoid arthritis', 'Lupus and connective tissue disease', 'Gout and crystal arthritis', 'Chronic widespread pain'],
      ar: ['الروماتويد', 'الذئبة وأمراض النسيج الضام', 'النقرس والتهاب البلورات', 'الألم المزمن المنتشر'],
    },
    services: {
      en: ['Clinic ultrasound', 'Biologic therapy monitoring', 'Joint injection clinic', 'Shared care with family doctors'],
      ar: ['سونار داخل العيادة', 'متابعة العلاجات البيولوجية', 'عيادة حقن المفاصل', 'رعاية مشتركة مع أطباء الأسرة'],
    },
  },
  {
    slug: 'emergency',
    icon: 'cross',
    image: '/img/emergency-bay.jpg',
    category: 'emergency',
    name: { en: 'Emergency & Trauma', ar: 'الطوارئ والإصابات' },
    short: { en: 'Emergency', ar: 'الطوارئ' },
    tagline: { en: 'Open every hour of the year.', ar: 'مفتوح كل ساعة في السنة.' },
    overview: {
      en: [
        'A consultant-led emergency department with resus, majors, minors and a separate paediatric stream, plus direct access to imaging, theatres and the cath lab.',
        'Patients are assessed by a senior clinician early. If you are unsure whether to come in, call the emergency line and a nurse will talk it through with you.',
      ],
      ar: [
        'قسم طوارئ بإشراف استشاري يضم الإنعاش والحالات الكبرى والصغرى ومسارًا منفصلًا للأطفال، مع وصول مباشر للتصوير وغرف العمليات والقسطرة.',
        'يُقيَّم المريض بواسطة طبيب أقدم في وقت مبكر. وإذا لم تكن متأكدًا من необходимости الحضور، اتصل بخط الطوارئ وسيتحدث معك أحد الممرضين.',
      ],
    },
    treats: {
      en: ['Chest pain and suspected stroke', 'Major trauma', 'Severe infection and sepsis', 'Children’s emergencies'],
      ar: ['ألم الصدر والاشتباه في السكتة', 'الإصابات الكبرى', 'العدوى الشديدة وتسمم الدم', 'طوارئ الأطفال'],
    },
    services: {
      en: ['Resuscitation and trauma bays', 'Rapid assessment clinic', 'Observation unit', '24/7 pharmacy and imaging'],
      ar: ['غرف الإنعاش والإصابات', 'عيادة التقييم السريع', 'وحدة الملاحظة', 'صيدلية وتصوير على مدار الساعة'],
    },
  },
  {
    slug: 'radiology',
    icon: 'scan',
    image: '/img/imaging-mri.jpg',
    category: 'diagnostics',
    name: { en: 'Radiology & Imaging', ar: 'الأشعة والتصوير الطبي' },
    short: { en: 'Radiology', ar: 'الأشعة' },
    tagline: { en: 'Images read by the people who treat you.', ar: 'صور يقرأها من يعالجونك.' },
    overview: {
      en: [
        'MRI, CT, ultrasound, mammography, fluoroscopy and interventional radiology on one floor, with radiologists who sit in the same tumour boards and clinics as your treating team.',
        'Reports are written in plain language as well as clinical language, and urgent findings are phoned through the same day.',
      ],
      ar: [
        'رنين مغناطيسي وأشعة مقطعية وسونار وتصوير الثدي والتنظير التألقي والأشعة التداخلية في طابق واحد، مع أطباء أشعة يجلسون في مجالس الأورام والعيادات نفسها مع فريق علاجك.',
        'تُكتب التقارير بلغة واضحة إلى جانب اللغة الإكلينيكية، وتُبلَّغ النتائج العاجلة هاتفيًا في اليوم نفسه.',
      ],
    },
    treats: {
      en: ['Diagnostic imaging for all specialties', 'Cancer staging and follow-up', 'Vascular and biopsy procedures', 'Breast screening'],
      ar: ['التصوير التشخيصي لكل التخصصات', 'تحديد مرحلة الأورام ومتابعتها', 'إجراءات الأوعية والخزعات', 'فحص الثدي'],
    },
    services: {
      en: ['3T MRI and low-dose CT', 'Interventional radiology suite', 'Digital mammography', 'Same-day urgent reporting'],
      ar: ['رنين 3 تسلا وأشعة مقطعية منخفضة الجرعة', 'وحدة الأشعة التداخلية', 'تصوير ثدي رقمي', 'تقارير عاجلة في اليوم نفسه'],
    },
  },
  {
    slug: 'rehabilitation',
    icon: 'move',
    image: '/img/rehab-gym.jpg',
    category: 'movement',
    name: { en: 'Rehabilitation & Physiotherapy', ar: 'التأهيل والعلاج الطبيعي' },
    short: { en: 'Rehabilitation', ar: 'التأهيل' },
    tagline: { en: 'Recovery is a programme, not a discharge note.', ar: 'التعافي برنامج، لا ورقة خروج.' },
    overview: {
      en: [
        'Physiotherapists, occupational therapists, speech and language therapists and rehabilitation physicians build a plan with measurable goals, reviewed every few weeks.',
        'We run cardiac, pulmonary, neuro and post-surgical rehabilitation, in the gym, in the hydrotherapy pool and at home through guided programmes.',
      ],
      ar: [
        'يضع أخصائيو العلاج الطبيعي والعلاج الوظيفي والنطق وأطباء التأهيل خطة بأهداف قابلة للقياس تُراجع كل بضعة أسابيع.',
        'نقدّم تأهيل القلب والرئة والأعصاب وما بعد الجراحة، في الصالة وفي مسبح العلاج المائي وفي المنزل عبر برامج موجّهة.',
      ],
    },
    treats: {
      en: ['Recovery after stroke', 'Post-operative rehabilitation', 'Chronic back and neck pain', 'Balance and falls prevention'],
      ar: ['التعافي بعد السكتة', 'التأهيل بعد الجراحة', 'آلام الظهر والرقبة المزمنة', 'التوازن والوقاية من السقوط'],
    },
    services: {
      en: ['Hydrotherapy pool', 'Cardiac and pulmonary rehab', 'Hand therapy', 'Home programme with remote check-ins'],
      ar: ['مسبح العلاج المائي', 'تأهيل القلب والرئة', 'علاج اليد', 'برنامج منزلي بمتابعة عن بُعد'],
    },
  },
]

export const deptBySlug = (slug) => DEPARTMENTS.find((d) => d.slug === slug)
