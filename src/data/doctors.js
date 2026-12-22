// Meridian Health — consultant directory. Fictional people and credentials, written as sample content.

export const DOCTORS = [
  {
    slug: 'ayesha-rahman',
    name: { en: 'Dr Ayesha Rahman', ar: 'د. عائشة رحمن' },
    title: { en: 'Consultant Cardiologist · Clinical Lead, Structural Heart', ar: 'استشاري قلب · المدير الإكلينيكي لبرنامج القلب التركيبي' },
    dept: 'cardiology',
    photo: '/img/portrait-cardio.jpg',
    featured: true,
    langs: { en: ['English', 'Urdu', 'Hindi'], ar: ['الإنجليزية', 'الأردية', 'الهندية'] },
    locations: ['london', 'dubai'],
    bio: {
      en: 'Ayesha trained in interventional cardiology and now leads the structural heart programme, with a particular interest in valve disease in older patients who have been told they are too frail for surgery. She runs a weekly clinic jointly with cardiac surgery so that the operation, the catheter option and doing neither are all explained in one conversation.',
      ar: 'تدرّبت عائشة في طب القلب التداخلي، وتقود الآن برنامج القلب التركيبي، مع اهتمام خاص بأمراض الصمامات عند كبار السن ممن قيل لهم إنهم أضعف من الجراحة. تدير عيادة أسبوعية مشتركة مع جراحة القلب لتُشرح الجراحة والخيار بالقسطرة وعدم التدخل في محادثة واحدة.',
    },
    focus: { en: ['Valve disease and TAVI', 'Coronary intervention', 'Heart disease in older adults'], ar: ['أمراض الصمامات وتدخلات TAVI', 'تدخلات الشرايين التاجية', 'أمراض القلب عند كبار السن'] },
    training: {
      en: ['MBBS, King’s College London (fictional)', 'Fellowship in interventional cardiology, St Brannock’s Hospital', 'Board certified in cardiovascular medicine'],
      ar: ['بكالوريوس الطب، كينغز كوليدج لندن (خيالي)', 'زمالة طب القلب التداخلي، مستشفى سانت برانوك', 'بورد أمراض القلب والأوعية'],
    },
    clinics: { en: 'Mon, Wed & Fri · 09:00–13:00', ar: 'الاثنين والأربعاء والجمعة · ٩:٠٠–١٣:٠٠' },
  },
  {
    slug: 'marcus-adeyemi',
    name: { en: 'Dr Marcus Adeyemi', ar: 'د. ماركوس أدييمي' },
    title: { en: 'Professor of Neurology · Stroke Service', ar: 'أستاذ الأعصاب · خدمة السكتة الدماغية' },
    dept: 'neuroscience',
    featured: false,
    langs: { en: ['English', 'French', 'Yoruba'], ar: ['الإنجليزية', 'الفرنسية', 'اليوروبا'] },
    locations: ['london', 'cairo'],
    bio: {
      en: 'Marcus leads the 24/7 stroke service and the thrombectomy rota. His research interest is in how quickly a patient is recognised at home, because that interval decides more outcomes than anything that happens in the hospital.',
      ar: 'يقود ماركوس خدمة السكتة الدماغية على مدار الساعة وجدول استخراج الجلطة. يهتم بحثيًا بسرعة تعرّف المريض على الأعراض في المنزل، لأن هذه الفترة تحدّد نتائج أكثر مما يحدث داخل المستشفى.',
    },
    focus: { en: ['Acute stroke and thrombectomy', 'Vascular neurology', 'Transient ischaemic attack'], ar: ['السكتة الحادة واستخراج الجلطة', 'أمراض الأوعية العصبية', 'النوبة الإقفارية العابرة'] },
    training: {
      en: ['MBBS, University of Ibadan (fictional)', 'PhD in cerebrovascular disease, Aldworth University', 'Fellowship in stroke medicine, Northmoor Trust'],
      ar: ['بكالوريوس الطب، جامعة إبادان (خيالي)', 'دكتوراه في أمراض الأوعية المخية، جامعة ألدوورث', 'زمالة طب السكتة، مؤسسة نورثمور'],
    },
    clinics: { en: 'Tue & Thu · 08:30–12:30', ar: 'الثلاثاء والخميس · ٨:٣٠–١٢:٣٠' },
  },
  {
    slug: 'lin-wei',
    name: { en: 'Dr Lin Wei', ar: 'د. لين وي' },
    title: { en: 'Consultant Paediatrician · Children’s Assessment', ar: 'استشارية أطفال · تقييم الأطفال' },
    dept: 'paediatrics',
    photo: '/img/portrait-paeds.jpg',
    featured: true,
    langs: { en: ['English', 'Mandarin', 'Cantonese'], ar: ['الإنجليزية', 'الماندرين', 'الكانتونية'] },
    locations: ['singapore', 'london'],
    bio: {
      en: 'Lin looks after children with complex developmental and feeding concerns. She is known for writing care plans that families can actually follow, and for telling parents plainly when a child does not need further tests.',
      ar: 'ترعى لين أطفالًا لديهم مشكلات معقدة في النمو والتغذية. تُعرف بكتابة خطط رعاية تستطيع الأسر اتباعها فعلًا، وبإخبار الآباء بوضوح حين لا يحتاج الطفل مزيدًا من الفحوص.',
    },
    focus: { en: ['Growth and feeding', 'Developmental assessment', 'Allergy in young children'], ar: ['النمو والتغذية', 'تقييم التطور', 'الحساسية عند الأطفال الصغار'] },
    training: {
      en: ['MBBS, National University of Singapore (fictional)', 'MRCPCH, Royal College of Paediatrics', 'Fellowship in developmental paediatrics, Great Ormond Street'],
      ar: ['بكالوريوس الطب، جامعة سنغافورة الوطنية (خيالي)', 'زمالة كلية أطباء الأطفال الملكية', 'زمالة طب نمو الأطفال، غريت أورموند ستريت'],
    },
    clinics: { en: 'Mon–Wed · 09:00–15:00', ar: 'الاثنين–الأربعاء · ٩:٠٠–١٥:٠٠' },
  },
  {
    slug: 'tomas-brenner',
    name: { en: 'Dr Tomas Brenner', ar: 'د. توماس برينر' },
    title: { en: 'Consultant Medical Oncologist · Gastrointestinal Cancers', ar: 'استشاري أورام باطنة · سرطانات الجهاز الهضمي' },
    dept: 'oncology',
    photo: '/img/portrait-onco.jpg',
    featured: true,
    langs: { en: ['English', 'German', 'Italian'], ar: ['الإنجليزية', 'الألمانية', 'الإيطالية'] },
    locations: ['london', 'cairo'],
    bio: {
      en: 'Tomas chairs the gastrointestinal tumour board and runs early-phase trials in pancreatic and biliary cancer. He is deliberate about explaining what a treatment can and cannot do, and about when stopping is the kinder choice.',
      ar: 'يترأس توماس مجلس أورام الجهاز الهضمي ويدير تجارب المراحل المبكرة في سرطانات البنكرياس والقنوات الصفراوية. يحرص على شرح ما يمكن للعلاج فعله وما لا يمكنه، ومتى يكون التوقف هو الخيار الأرحم.',
    },
    focus: { en: ['Pancreatic and biliary cancer', 'Colorectal cancer', 'Early-phase clinical trials'], ar: ['سرطان البنكرياس والقنوات الصفراوية', 'سرطان القولون والمستقيم', 'التجارب الإكلينيكية المبكرة'] },
    training: {
      en: ['MD, University of Heidelberg (fictional)', 'Fellowship in medical oncology, Calder Institute', 'MSc in clinical trials, Aldworth University'],
      ar: ['دكتوراه في الطب، جامعة هايدلبرغ (خيالي)', 'زمالة الأورام الباطنة، معهد كالدر', 'ماجستير التجارب الإكلينيكية، جامعة ألدوورث'],
    },
    clinics: { en: 'Mon, Tue & Thu · 10:00–16:00', ar: 'الاثنين والثلاثاء والخميس · ١٠:٠٠–١٦:٠٠' },
  },
  {
    slug: 'sofia-marchetti',
    name: { en: 'Dr Sofia Marchetti', ar: 'د. صوفيا ماركيتي' },
    title: { en: 'Consultant Obstetrician · Maternal Medicine', ar: 'استشارية نساء وتوليد · طب الأمومة' },
    dept: 'maternity',
    langs: { en: ['English', 'Italian', 'Arabic'], ar: ['الإنجليزية', 'الإيطالية', 'العربية'] },
    locations: ['london', 'dubai'],
    bio: {
      en: 'Sofia cares for pregnancies complicated by diabetes, hypertension and cardiac disease, and works closely with the fetal medicine team. She believes the first appointment should end with a written plan, not a folder of leaflets.',
      ar: 'ترعى صوفيا حالات الحمل المعقدة بالسكري وارتفاع الضغط وأمراض القلب، وتعمل عن قرب مع فريق طب الأجنة. ترى أن أول موعد يجب أن ينتهي بخطة مكتوبة لا بحزمة نشرات.',
    },
    focus: { en: ['High-risk pregnancy', 'Diabetes in pregnancy', 'Pre-eclampsia'], ar: ['الحمل عالي الخطورة', 'السكري في الحمل', 'ما قبل تسمم الحمل'] },
    training: {
      en: ['MD, Università di Bologna (fictional)', 'MRCOG, Royal College of Obstetricians', 'Fellowship in maternal medicine, Meridian Central'],
      ar: ['دكتوراه في الطب، جامعة بولونيا (خيالي)', 'زمالة كلية النساء والتوليد الملكية', 'زمالة طب الأمومة، ميريديان سنترال'],
    },
    clinics: { en: 'Sun–Tue · 09:30–14:00', ar: 'الأحد–الثلاثاء · ٩:٣٠–١٤:٠٠' },
  },
  {
    slug: 'yusuf-el-sayed',
    name: { en: 'Dr Yusuf El-Sayed', ar: 'د. يوسف السيد' },
    title: { en: 'Consultant Orthopaedic Surgeon · Hip & Knee', ar: 'استشاري جراحة عظام · الورك والركبة' },
    dept: 'orthopaedics',
    langs: { en: ['English', 'Arabic'], ar: ['الإنجليزية', 'العربية'] },
    locations: ['cairo', 'london'],
    bio: {
      en: 'Yusuf performs primary and revision joint replacement with robotic assistance, and takes a conservative line on young patients with early arthritis. He spends the first appointment asking about walking distance and stairs.',
      ar: 'يجري يوسف استبدال المفاصل الأولي والمراجَع بمساعدة الروبوت، ويتحفّظ في جراحة المرضى الشباب ذوي الخشونة المبكرة. يقضي الموعد الأول في السؤال عن مسافة المشي والسلالم.',
    },
    focus: { en: ['Hip and knee replacement', 'Revision arthroplasty', 'Sports knee injuries'], ar: ['استبدال الورك والركبة', 'المراجعة بعد الاستبدال', 'إصابات ركبة الرياضيين'] },
    training: {
      en: ['MB BCh, Cairo University (fictional)', 'FRCS (Tr & Orth)', 'Robotic arthroplasty fellowship, Aldworth Orthopaedic Centre'],
      ar: ['بكالوريوس الطب، جامعة القاهرة (خيالي)', 'زمالة الجراحة الملكية (عظام وإصابات)', 'زمالة استبدال المفاصل بالروبوت، مركز ألدوورث'],
    },
    clinics: { en: 'Mon & Wed · 13:00–18:00', ar: 'الاثنين والأربعاء · ١٣:٠٠–١٨:٠٠' },
  },
  {
    slug: 'priya-nair',
    name: { en: 'Dr Priya Nair', ar: 'د. بريا ناير' },
    title: { en: 'Consultant Gastroenterologist · Inflammatory Bowel Disease', ar: 'استشارية جهاز هضمي · أمراض الأمعاء الالتهابية' },
    dept: 'gastroenterology',
    langs: { en: ['English', 'Malayalam', 'Hindi'], ar: ['الإنجليزية', 'المالايالام', 'الهندية'] },
    locations: ['london'],
    bio: {
      en: 'Priya runs the IBD service and the dietitian-led gut clinic. She is interested in getting patients off steroids and onto a plan that holds, and in explaining endoscopy results on the day they are taken.',
      ar: 'تدير بريا خدمة أمراض الأمعاء الالتهابية وعيادة الأمعاء بإشراف أخصائي التغذية. تهتم بإخراج المرضى من الكورتيزون إلى خطة مستدامة، وبشرح نتائج المنظار في يوم إجرائه.',
    },
    focus: { en: ['Crohn’s disease and colitis', 'Reflux', 'Iron deficiency and gut bleeding'], ar: ['مرض كرون والتهاب القولون', 'الحموضة', 'نقص الحديد ونزيف الجهاز الهضمي'] },
    training: {
      en: ['MBBS, Christian Medical College Vellore (fictional)', 'MD in gastroenterology, Aldworth University', 'IBD fellowship, Northmoor Trust'],
      ar: ['بكالوريوس الطب، كلية الطب كريستيان فيلور (خيالي)', 'دكتوراه الجهاز الهضمي، جامعة ألدوورث', 'زمالة أمراض الأمعاء الالتهابية، مؤسسة نورثمور'],
    },
    clinics: { en: 'Tue & Thu · 09:00–13:00', ar: 'الثلاثاء والخميس · ٩:٠٠–١٣:٠٠' },
  },
  {
    slug: 'henrik-lund',
    name: { en: 'Dr Henrik Lund', ar: 'د. هنريك لوند' },
    title: { en: 'Consultant in Respiratory Medicine · Sleep Service', ar: 'استشاري أمراض تنفسية · خدمة النوم' },
    dept: 'pulmonology',
    langs: { en: ['English', 'Swedish', 'German'], ar: ['الإنجليزية', 'السويدية', 'الألمانية'] },
    locations: ['london', 'singapore'],
    bio: {
      en: 'Henrik works on asthma, COPD and sleep-disordered breathing. He is sceptical of over-testing and prefers a home sleep study to an overnight admission whenever the question can be answered that way.',
      ar: 'يعمل هنريك على الربو والانسداد الرئوي المزمن واضطرابات التنفس أثناء النوم. يتحفّظ تجاه الفحوص الزائدة ويفضّل دراسة النوم المنزلية على المبيت حين يمكن الإجابة بهذه الطريقة.',
    },
    focus: { en: ['Asthma and COPD', 'Sleep apnoea', 'Chronic cough'], ar: ['الربو والانسداد الرئوي', 'انقطاع النفس النومي', 'الكحة المزمنة'] },
    training: {
      en: ['MD, Karolinska Institute (fictional)', 'Specialist certification in respiratory medicine', 'Sleep medicine fellowship, Northmoor Trust'],
      ar: ['دكتوراه في الطب، معهد كارولينسكا (خيالي)', 'شهادة تخصص الأمراض التنفسية', 'زمالة طب النوم، مؤسسة نورثمور'],
    },
    clinics: { en: 'Wed & Fri · 08:00–12:00', ar: 'الأربعاء والجمعة · ٨:٠٠–١٢:٠٠' },
  },
  {
    slug: 'amara-okafor',
    name: { en: 'Dr Amara Okafor', ar: 'د. أمارا أوكافور' },
    title: { en: 'Consultant Nephrologist · Transplant Assessment', ar: 'استشارية كلى · تقييم الزراعة' },
    dept: 'nephrology',
    langs: { en: ['English', 'Igbo', 'French'], ar: ['الإنجليزية', 'الإيبو', 'الفرنسية'] },
    locations: ['london', 'cairo'],
    bio: {
      en: 'Amara looks after chronic kidney disease, dialysis and transplant assessment. She is direct about slowing progression with blood pressure and glucose control, because that work is unglamorous and it is what buys years.',
      ar: 'ترعى أمارا أمراض الكلى المزمنة والغسيل الكلوي وتقييم الزراعة. تتحدث بصراحة عن إبطاء التطور بالتحكم في الضغط والسكر، لأن هذا العمل غير اللامع هو ما يمنح المريض سنوات.',
    },
    focus: { en: ['Chronic kidney disease', 'Dialysis', 'Transplant work-up'], ar: ['أمراض الكلى المزمنة', 'الغسيل الكلوي', 'تحضير الزراعة'] },
    training: {
      en: ['MBBS, University of Lagos (fictional)', 'MRCP (Nephrology)', 'Transplant fellowship, Calder Institute'],
      ar: ['بكالوريوس الطب، جامعة لاغوس (خيالي)', 'زمالة الكلية الملكية (كلى)', 'زمالة الزراعة، معهد كالدر'],
    },
    clinics: { en: 'Mon, Thu & Sat · 09:00–14:00', ar: 'الاثنين والخميس والسبت · ٩:٠٠–١٤:٠٠' },
  },
  {
    slug: 'daniel-cho',
    name: { en: 'Dr Daniel Cho', ar: 'د. دانيال تشو' },
    title: { en: 'Consultant Ophthalmologist · Retina', ar: 'استشاري عيون · الشبكية' },
    dept: 'ophthalmology',
    langs: { en: ['English', 'Korean', 'Japanese'], ar: ['الإنجليزية', 'الكورية', 'اليابانية'] },
    locations: ['singapore', 'london'],
    bio: {
      en: 'Daniel treats diabetic eye disease, macular degeneration and retinal detachment, and runs a fast-access clinic for sudden visual change. He will say when a cataract operation can safely wait.',
      ar: 'يعالج دانيال اعتلال الشبكية السكري والضمور البقعي وانفصال الشبكية، ويدير عيادة سريعة الوصول لتغيّر الرؤية المفاجئ. ويقول بصراحة متى يمكن تأجيل جراحة المياه البيضاء بأمان.',
    },
    focus: { en: ['Diabetic retinopathy', 'Macular degeneration', 'Retinal detachment'], ar: ['اعتلال الشبكية السكري', 'الضمور البقعي', 'انفصال الشبكية'] },
    training: {
      en: ['MD, Yonsei University (fictional)', 'Fellowship in vitreoretinal surgery, Meridian Central', 'FRCOphth'],
      ar: ['دكتوراه في الطب، جامعة يونسي (خيالي)', 'زمالة جراحة الشبكية والجسم الزجاجي، ميريديان سنترال', 'زمالة كلية أطباء العيون الملكية'],
    },
    clinics: { en: 'Tue, Wed & Fri · 08:30–13:30', ar: 'الثلاثاء والأربعاء والجمعة · ٨:٣٠–١٣:٣٠' },
  },
  {
    slug: 'layla-haddad',
    name: { en: 'Dr Layla Haddad', ar: 'د. ليلى حداد' },
    title: { en: 'Consultant ENT Surgeon · Rhinology', ar: 'استشارية أنف وأذن وحنجرة · الجيوب الأنفية' },
    dept: 'ent',
    langs: { en: ['English', 'Arabic', 'French'], ar: ['الإنجليزية', 'العربية', 'الفرنسية'] },
    locations: ['dubai', 'london'],
    bio: {
      en: 'Layla performs endoscopic sinus and skull-base surgery and runs a clinic for people who have had sinus operations elsewhere without relief. She works with the allergy service rather than around it.',
      ar: 'تجري ليلى جراحة الجيوب بالمنظار وقاعدة الجمجمة، وتدير عيادة لمن أجروا جراحات جيوب في مكان آخر دون تحسّن. تعمل مع خدمة الحساسية لا بمعزل عنها.',
    },
    focus: { en: ['Chronic sinusitis', 'Nasal polyps', 'Sinus surgery revision'], ar: ['التهاب الجيوب المزمن', 'اللحمية الأنفية', 'مراجعة جراحات الجيوب'] },
    training: {
      en: ['MB BCh, American University of Beirut (fictional)', 'FRCS (ORL-HNS)', 'Rhinology fellowship, Aldworth University'],
      ar: ['بكالوريوس الطب، الجامعة الأمريكية في بيروت (خيالي)', 'زمالة الجراحة الملكية (أنف وأذن)', 'زمالة الجيوب الأنفية، جامعة ألدوورث'],
    },
    clinics: { en: 'Sun, Mon & Wed · 10:00–15:00', ar: 'الأحد والاثنين والأربعاء · ١٠:٠٠–١٥:٠٠' },
  },
  {
    slug: 'nina-petrova',
    name: { en: 'Dr Nina Petrova', ar: 'د. نينا بتروفا' },
    title: { en: 'Consultant Dermatologist · Skin Cancer', ar: 'استشارية جلدية · سرطان الجلد' },
    dept: 'dermatology',
    langs: { en: ['English', 'Russian', 'German'], ar: ['الإنجليزية', 'الروسية', 'الألمانية'] },
    locations: ['london'],
    bio: {
      en: 'Nina runs the pigmented lesion clinic and reads every dermoscopic image herself. Suspicious moles are biopsied the same day, and benign ones are photographed and left alone.',
      ar: 'تدير نينا عيادة الآفات المصطبغة وتقرأ كل صورة تنظير جلدي بنفسها. تُؤخذ خزعة الشامات المشبوهة في اليوم نفسه، وتُصوَّر الحميدة وتُترك دون تدخل.',
    },
    focus: { en: ['Melanoma and skin cancer', 'Mole monitoring', 'Acne and scarring'], ar: ['الميلانوما وسرطان الجلد', 'متابعة الشامات', 'حب الشباب والندبات'] },
    training: {
      en: ['MD, Sechenov University (fictional)', 'Specialist training in dermatology, Meridian Central', 'Dermoscopy diploma, Aldworth University'],
      ar: ['دكتوراه في الطب، جامعة سيتشينوف (خيالي)', 'تدريب تخصص الجلدية، ميريديان سنترال', 'دبلوم التنظير الجلدي، جامعة ألدوورث'],
    },
    clinics: { en: 'Mon, Tue & Thu · 09:00–17:00', ar: 'الاثنين والثلاثاء والخميس · ٩:٠٠–١٧:٠٠' },
  },
  {
    slug: 'omar-farouk',
    name: { en: 'Dr Omar Farouk', ar: 'د. عمر فاروق' },
    title: { en: 'Consultant Endocrinologist · Diabetes Technology', ar: 'استشاري غدد صماء · تقنيات السكري' },
    dept: 'endocrinology',
    langs: { en: ['English', 'Arabic'], ar: ['الإنجليزية', 'العربية'] },
    locations: ['cairo', 'dubai'],
    bio: {
      en: 'Omar sets up insulin pumps and continuous glucose monitoring and is impatient with diabetes care that stops at an HbA1c number. He runs group education in Arabic and English.',
      ar: 'يبدأ عمر العلاج بمضخات الأنسولين والمراقبة المستمرة للجلوكوز، ولا يقتنع برعاية السكري التي تتوقف عند رقم السكر التراكمي. يدير جلسات تثقيف جماعية بالعربية والإنجليزية.',
    },
    focus: { en: ['Type 1 diabetes', 'Insulin pumps and CGM', 'Thyroid disease'], ar: ['السكري من النوع الأول', 'مضخات الأنسولين والمراقبة المستمرة', 'أمراض الغدة الدرقية'] },
    training: {
      en: ['MB BCh, Ain Shams University (fictional)', 'MD in endocrinology, Cairo (fictional)', 'Diabetes technology fellowship, Calder Institute'],
      ar: ['بكالوريوس الطب، جامعة عين شمس (خيالي)', 'دكتوراه الغدد الصماء، القاهرة (خيالي)', 'زمالة تقنيات السكري، معهد كالدر'],
    },
    clinics: { en: 'Sun–Tue · 11:00–17:00', ar: 'الأحد–الثلاثاء · ١١:٠٠–١٧:٠٠' },
  },
  {
    slug: 'grace-whitfield',
    name: { en: 'Dr Grace Whitfield', ar: 'د. غريس ويتفيلد' },
    title: { en: 'Consultant Psychiatrist · Adult Anxiety & Mood', ar: 'استشارية طب نفسي · القلق والمزاج عند البالغين' },
    dept: 'psychiatry',
    langs: { en: ['English', 'Spanish'], ar: ['الإنجليزية', 'الإسبانية'] },
    locations: ['london'],
    bio: {
      en: 'Grace sees adults with anxiety, depression and sleep problems, and works with clinical psychologists in the same building. She keeps first appointments at a full hour and says plainly when medication is not the main answer.',
      ar: 'تستقبل غريس بالغين يعانون القلق والاكتئاب ومشكلات النوم، وتعمل مع أخصائيين نفسيين إكلينيكيين في المبنى نفسه. تحتفظ بالموعد الأول بساعة كاملة وتقول بصراحة حين لا يكون الدواء هو الجواب الأساسي.',
    },
    focus: { en: ['Anxiety and panic disorder', 'Depression', 'Insomnia'], ar: ['القلق ونوبات الهلع', 'الاكتئاب', 'الأرق'] },
    training: {
      en: ['MBBS, University of Edinburgh (fictional)', 'MRCPsych', 'CBT practitioner accreditation'],
      ar: ['بكالوريوس الطب، جامعة إدنبرة (خيالي)', 'زمالة الكلية الملكية للطب النفسي', 'اعتماد ممارس العلاج المعرفي السلوكي'],
    },
    clinics: { en: 'Tue, Thu & Sat · 10:00–18:00', ar: 'الثلاثاء والخميس والسبت · ١٠:٠٠–١٨:٠٠' },
  },
  {
    slug: 'ravi-menon',
    name: { en: 'Dr Ravi Menon', ar: 'د. رافي مينون' },
    title: { en: 'Consultant Rheumatologist · Early Arthritis', ar: 'استشاري روماتيزم · التهاب المفاصل المبكر' },
    dept: 'rheumatology',
    langs: { en: ['English', 'Malayalam', 'Tamil'], ar: ['الإنجليزية', 'المالايالام', 'التاميل'] },
    locations: ['london', 'singapore'],
    bio: {
      en: 'Ravi runs an early arthritis clinic with same-week ultrasound, because the first twelve weeks of inflammatory disease change the next twenty years. He monitors biologics personally rather than by letter.',
      ar: 'يدير رافي عيادة التهاب المفاصل المبكر بسونار في الأسبوع نفسه، لأن أول اثني عشر أسبوعًا من المرض الالتهابي تغيّر العشرين سنة التالية. يتابع العلاجات البيولوجية بنفسه لا بالمراسلة.',
    },
    focus: { en: ['Rheumatoid arthritis', 'Psoriatic arthritis', 'Lupus'], ar: ['الروماتويد', 'التهاب المفاصل الصدفي', 'الذئبة'] },
    training: {
      en: ['MBBS, University of Kerala (fictional)', 'MD in rheumatology, Aldworth University', 'Fellowship in lupus, Calder Institute'],
      ar: ['بكالوريوس الطب، جامعة كيرالا (خيالي)', 'دكتوراه الروماتيزم، جامعة ألدوورث', 'زمالة الذئبة، معهد كالدر'],
    },
    clinics: { en: 'Mon, Wed & Fri · 08:00–13:00', ar: 'الاثنين والأربعاء والجمعة · ٨:٠٠–١٣:٠٠' },
  },
  {
    slug: 'elena-vasquez',
    name: { en: 'Dr Elena Vasquez', ar: 'د. إيلينا فاسكيز' },
    title: { en: 'Consultant in Emergency Medicine · Clinical Director', ar: 'استشارية طب الطوارئ · المديرة الإكلينيكية' },
    dept: 'emergency',
    langs: { en: ['English', 'Spanish', 'Portuguese'], ar: ['الإنجليزية', 'الإسبانية', 'البرتغالية'] },
    locations: ['london', 'dubai'],
    bio: {
      en: 'Elena runs the emergency department and the rapid assessment clinic that keeps people out of it. She has a particular interest in how older patients are triaged, and in sepsis recognition at the front door.',
      ar: 'تدير إيلينا قسم الطوارئ وعيادة التقييم السريع التي تُبقي الناس خارجه. تهتم بشكل خاص بفرز كبار السن، والتعرّف على تسمم الدم من الباب الأول.',
    },
    focus: { en: ['Chest pain assessment', 'Sepsis', 'Emergency care of older adults'], ar: ['تقييم ألم الصدر', 'تسمم الدم', 'طوارئ كبار السن'] },
    training: {
      en: ['MD, Universidad de Barcelona (fictional)', 'FCEM, Royal College of Emergency Medicine', 'Trauma fellowship, Northmoor Trust'],
      ar: ['دكتوراه في الطب، جامعة برشلونة (خيالي)', 'زمالة كلية طب الطوارئ الملكية', 'زمالة الإصابات، مؤسسة نورثمور'],
    },
    clinics: { en: 'Emergency department · shift rota', ar: 'قسم الطوارئ · جدول مناوبات' },
  },
  {
    slug: 'samir-chaudhry',
    name: { en: 'Dr Samir Chaudhry', ar: 'د. سمير تشودري' },
    title: { en: 'Consultant Radiologist · Interventional', ar: 'استشاري أشعة · تداخلية' },
    dept: 'radiology',
    langs: { en: ['English', 'Urdu', 'Punjabi'], ar: ['الإنجليزية', 'الأردية', 'البنجابية'] },
    locations: ['london'],
    bio: {
      en: 'Samir reports cross-sectional imaging and performs image-guided biopsies and vascular procedures. He sits in the tumour boards so that what he sees on a scan is discussed with the people who will act on it.',
      ar: 'يقرأ سمير التصوير المقطعي ويجري الخزعات الموجهة بالتصوير وإجراءات الأوعية. يجلس في مجالس الأورام حتى يُناقش ما يراه في الصورة مع من سيتصرف بناءً عليه.',
    },
    focus: { en: ['CT and MRI reporting', 'Image-guided biopsy', 'Vascular intervention'], ar: ['تقارير الأشعة المقطعية والرنين', 'الخزعة الموجهة بالتصوير', 'تدخلات الأوعية'] },
    training: {
      en: ['MBBS, King Edward Medical University (fictional)', 'FRCR, Royal College of Radiologists', 'Interventional radiology fellowship, Calder Institute'],
      ar: ['بكالوريوس الطب، جامعة كينغ إدوارد (خيالي)', 'زمالة كلية أطباء الأشعة الملكية', 'زمالة الأشعة التداخلية، معهد كالدر'],
    },
    clinics: { en: 'Reporting & procedures · Mon–Fri', ar: 'تقارير وإجراءات · الاثنين–الجمعة' },
  },
  {
    slug: 'ingrid-solberg',
    name: { en: 'Dr Ingrid Solberg', ar: 'د. إنغريد سولبيرغ' },
    title: { en: 'Consultant in Rehabilitation Medicine', ar: 'استشارية طب التأهيل' },
    dept: 'rehabilitation',
    langs: { en: ['English', 'Norwegian', 'German'], ar: ['الإنجليزية', 'النرويجية', 'الألمانية'] },
    locations: ['london', 'singapore'],
    bio: {
      en: 'Ingrid leads neuro and post-surgical rehabilitation, and insists that every programme has goals the patient helped write. She works with the hydrotherapy pool, the gym and the family, in that order.',
      ar: 'تقود إنغريد تأهيل الأعصاب وما بعد الجراحة، وتصرّ على أن لكل برنامج أهدافًا شارك المريض في كتابتها. تعمل مع مسبح العلاج المائي والصالة والأسرة، بهذا الترتيب.',
    },
    focus: { en: ['Stroke rehabilitation', 'Post-operative recovery', 'Falls prevention'], ar: ['تأهيل السكتة', 'التعافي بعد الجراحة', 'الوقاية من السقوط'] },
    training: {
      en: ['MD, University of Oslo (fictional)', 'Specialist in physical and rehabilitation medicine', 'Neurorehabilitation fellowship, Aldworth University'],
      ar: ['دكتوراه في الطب، جامعة أوسلو (خيالي)', 'تخصص الطب الطبيعي والتأهيلي', 'زمالة تأهيل الأعصاب، جامعة ألدوورث'],
    },
    clinics: { en: 'Mon–Thu · 08:00–15:00', ar: 'الاثنين–الخميس · ٨:٠٠–١٥:٠٠' },
  },
]

export const doctorBySlug = (slug) => DOCTORS.find((d) => d.slug === slug)
export const doctorsByDept = (slug) => DOCTORS.filter((d) => d.dept === slug)

/* deterministic pseudo-availability so the directory reads like a live system */
function hash(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return Math.abs(h)
}

export function nextAvailable(slug, from = new Date()) {
  const n = hash(slug)
  const days = (n % 6) + 1
  const d = new Date(from)
  d.setDate(d.getDate() + days)
  const slots = ['08:30', '09:15', '10:00', '11:30', '13:45', '15:00', '16:30']
  return { date: d, time: slots[n % slots.length] }
}

export function slotsFor(doctorSlug, isoDate) {
  const base = hash(doctorSlug + isoDate)
  const all = ['08:30', '09:00', '09:45', '10:30', '11:15', '13:00', '13:45', '14:30', '15:15', '16:00', '16:45']
  return all.filter((_, i) => (base >> i) % 3 !== 0)
}
