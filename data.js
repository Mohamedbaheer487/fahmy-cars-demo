/* Mohamed Fahmy Cars, Nasr City branch - demo content. English opens first.
   Photos: the showroom's Google Maps profile (enhanced). Videos: free Pexels stock clips (display only). Reviews: Google. No prices shown. */
const C = {
 key: 'mf', lang: 'en',
 name: { ar: 'محمد فهمي للسيارات', en: 'Mohamed Fahmy Cars' }, sub: { ar: 'معرض سيارات · مدينة نصر', en: 'Car showroom · Nasr City' },
 title: { ar: 'محمد فهمي للسيارات | معرض سيارات في مدينة نصر', en: 'Mohamed Fahmy Cars | Car showroom in Nasr City' },
 phone: '0222616116', phoneShow: '02 2261 6116', wa: '20222616116',
 soc: [['Google Maps', 'https://www.google.com/maps/search/?api=1&query=Mohamed+Fahmy+Cars+Nasr+City']],
 rating: '4.8', ratingTxt: { ar: '633 تقييمًا على جوجل', en: '633 Google reviews' },
 stats: [{ v: '4.8', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '633', ar: 'عميل قيّمونا', en: 'buyers rated us' }, { v: '3', ar: 'أيام وتستلم', en: 'days to drive away' }, { v: '7/7', ar: 'مفتوح كل يوم', en: 'open daily' }],
 marquee: { ar: ['زيرو', 'مستعمل بحالة ممتازة', 'تقسيط', 'استبدال', 'ترخيص', 'مدينة نصر'], en: ['Brand new', 'Certified used', 'Installments', 'Trade-in', 'Licensing help', 'Nasr City'] },
 hero: { mode: 'cine', wide: 'luxury-w', v: ['drive', 'keys', 'suv'] },
 cats: [{ id: 'buy', ar: 'اشتري', en: 'Buy' }, { id: 'more', ar: 'خدمات', en: 'Services' }],
 services: [
  { id: 'new', cat: 'buy', v: 'luxury', ar: 'عربيات زيرو', en: 'Brand-new cars', dAr: 'أحدث الموديلات من أشهر الماركات، جاهزة للاستلام.', dEn: 'The latest models from top brands, ready to drive away.', meta: [{ ar: 'استلام سريع', en: 'Fast delivery' }], incAr: ['فحص قبل التسليم', 'أوراق كاملة', 'ضمان الوكيل'], incEn: ['Pre-delivery check', 'Full paperwork', 'Dealer warranty'] },
  { id: 'used', cat: 'buy', v: 'inside', ar: 'مستعمل بحالة ممتازة', en: 'Certified used', dAr: 'عربيات مفحوصة بحالة ممتازة وتاريخ واضح.', dEn: 'Inspected cars in excellent condition with a clear history.', meta: [{ ar: 'مفحوصة', en: 'Inspected' }], incAr: ['فحص كامل', 'تاريخ العربية', 'تجربة قيادة'], incEn: ['Full inspection', 'Car history', 'Test drive'] },
  { id: 'finance', cat: 'more', v: 'sign', ar: 'تقسيط', en: 'Installments', dAr: 'أنظمة تقسيط مع البنوك وشركات التمويل، ونخلص الورق معاك.', dEn: 'Installment plans with banks and finance firms, and we handle the paperwork.', meta: [{ ar: 'ورق أقل', en: 'Less paperwork' }], incAr: ['مقارنة عروض', 'تجهيز الورق', 'متابعة'], incEn: ['Compare offers', 'Paperwork', 'Follow-up'] },
  { id: 'trade', cat: 'more', v: 'keys', ar: 'استبدال عربيتك', en: 'Trade-in', dAr: 'هات عربيتك القديمة واطلع بالجديدة.', dEn: 'Bring your current car and leave with a new one.', meta: [{ ar: 'تقييم عادل', en: 'Fair valuation' }], incAr: ['معاينة', 'تقييم', 'فرق السعر'], incEn: ['Inspection', 'Valuation', 'Pay the difference'] }
 ],
 works: [
  { v: 'keys', ar: 'المفتاح', en: 'The keys', sAr: 'لحظة الاستلام', sEn: 'Hand-over day' },
  { v: 'drive', ar: 'أول مشوار', en: 'First drive', sAr: 'على الطريق', sEn: 'On the road' },
  { v: 'inside', ar: 'من جوه', en: 'Inside', sAr: 'كل تفصيلة', sEn: 'Every detail' },
  { v: 'suv', ar: 'SUV', en: 'SUV', sAr: 'للعيلة', sEn: 'For the family' },
  { v: 'sport', ar: 'سبور', en: 'Sport', sAr: 'لعشاق السرعة', sEn: 'For drivers' },
  { v: 'coast', ar: 'الساحل', en: 'The coast', sAr: 'مشوار الصيف', sEn: 'Summer trip' }
 ],
 wall: [{ img: 'media/g2.jpg', ar: 'المعرض', en: 'The showroom' }, { img: 'media/g3.jpg' }, { img: 'media/g6.jpg', ar: 'المعرض بالليل', en: 'At night' }, { img: 'media/v/luxury.jpg' }, { img: 'media/v/inside.jpg' }, { img: 'media/v/suv.jpg' }],
 why: [
  { ar: 'خلصنا في 3 أيام', en: 'Done in 3 days', dAr: 'عملاءنا بيقولوا: خلصنا كل الإجراءات في 3 أيام بس.', dEn: 'Buyers say: we completed all the process in just 3 days.' },
  { ar: 'فريق بيتابع معاك', en: 'A team that follows up', dAr: 'سيف وعبد الرحمن وحسن وأيمن، بأسماءهم في التقييمات.', dEn: 'Seif, Abdelrahman, Hassan and Ayman, named in the reviews.' },
  { ar: 'زيرو ومستعمل', en: 'New and used', dAr: 'اختيارات كتير في مكان واحد.', dEn: 'Lots of choice in one place.' },
  { ar: 'مفتوح لحد 12', en: 'Open until midnight', dAr: 'تعالى بعد الشغل براحتك.', dEn: 'Drop by after work, no rush.' }
 ],
 reviews: [
  { n: 'sondos taha', native: true, en: 'I had an exceptional experience, everything was so smooth and I had my perfect car and completed all the process in just 3 days! Mr. Hassan was so supportive and helpful from day 1.', ar: 'تجربة استثنائية، كل حاجة كانت سلسة جدًا، ولقيت عربيتي المثالية وخلصت كل الإجراءات في 3 أيام بس! أستاذ حسن كان داعم ومساعد من أول يوم.' },
  { n: 'Hany Samwell', native: true, en: 'The entire process was smooth, transparent, and super professional from start to finish. A huge thanks to Mr. Seif Mahmoud for his exceptional service, patience, and honesty.', ar: 'كل الإجراءات كانت سلسة وواضحة ومحترفة جدًا من الأول للآخر. شكر كبير لأستاذ سيف محمود على خدمته الاستثنائية وصبره وأمانته.' },
  { n: 'mohamed moatasem', native: true, en: 'A special thanks to Abdelrahman Mohamed, who was extremely helpful and professional. He kept following up with me for more than three months until I finally received my car.', ar: 'شكر خاص لعبد الرحمن محمد، كان مساعد ومحترف جدًا. فضل يتابع معايا أكتر من 3 شهور لحد ما استلمت عربيتي.' },
  { n: 'Mohamed Eid', native: true, en: 'A special shoutout to Hassan from the sales team: he was incredibly honest, fast, and transparent. He understood exactly what I was looking for.', ar: 'تحية خاصة لحسن من فريق المبيعات: أمين وسريع وواضح جدًا، وفهم بالظبط أنا بدور على إيه.' }
 ],
 visit: { addr: { ar: '10 شارع إسماعيل القباني، مدينة نصر، القاهرة', en: '10 Ismail El-Qabbani St, Nasr City, Cairo' }, hours: { ar: 'كل يوم 10 الصبح – 12 بالليل · الجمعة من 2 الضهر', en: 'Daily 10 AM – 12 AM · Friday from 2 PM' }, map: 'https://www.google.com/maps/search/?api=1&query=30.0590846,31.327449', q: '30.0590846,31.327449' },
 form: {
  svcLabel: { ar: 'محتاج إيه؟', en: 'What are you looking for?' },
  fields: [
   { k: 'car', ar: 'العربية اللي في بالك', en: 'Car in mind', ph: { ar: 'مثلًا: هيونداي توسان 2024', en: 'e.g. Hyundai Tucson 2024' } },
   { k: 'date', type: 'date', def: 1, ar: 'ميعاد الزيارة', en: 'Visit day' }
  ]
 },
 T: {
  ar: {
   slogan: 'معرض سيارات في مدينة نصر', navFeat: 'لاقي عربيتك', navBook: 'احجز معاينة',
   heroKick: 'معرض سيارات · مدينة نصر', heroTitle: 'عربيتك الجاية، <em>في 3 أيام.</em>', heroSub: 'زيرو ومستعمل بحالة ممتازة، تقسيط واستبدال، بتقييم 4.8 من 633 عميل. قولنا بتدور على إيه ونجهزلك الاختيارات قبل ما توصل.',
   heroCta: 'لاقي عربيتك', heroCta2: 'الخدمات',
   svKick: 'الخدمات', svTitle: 'اشتري، قسّط، <em>أو استبدل.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'يوم الاستلام', wkTitle: 'المفتاح <em>في إيدك.</em>',
   glKick: 'المعرض', glTitle: 'من جوه <em>المعرض.</em>',
   whyKick: 'ليه محمد فهمي', whyTitle: '4.8 من <em>633 عميل.</em>',
   rvKick: 'آراء العملاء', rvTitle: 'من <em>عملائنا.</em>',
   bkKick: 'احجز', bkTitle: 'معاينة <em>أو تجربة قيادة.</em>', bkSub: 'ابعت الطلب ونأكدلك على واتساب.',
   st1: 'قولنا العربية والميعاد', st2: 'نجهز الاختيارات', st3: 'تعالى عاين',
   fNotesPh: 'كاش ولا تقسيط؟ عندك عربية للاستبدال؟',
   viKick: 'العنوان', viTitle: 'شارع القباني، <em>مدينة نصر.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. صور المعرض من صفحته على خرائط جوجل (محسّنة)، والفيديوهات وباقي الصور لقطات مجانية من Pexels للعرض فقط، والتقييمات من جوجل.'
  },
  en: {
   slogan: 'Car showroom in Nasr City', navFeat: 'Find your car', navBook: 'Book a viewing',
   heroKick: 'Car showroom · Nasr City', heroTitle: 'Your next car, <em>in 3 days.</em>', heroSub: 'Brand-new and certified used, installments and trade-in, rated 4.8 by 633 buyers. Tell us what you want and we line up the options before you arrive.',
   heroCta: 'Find your car', heroCta2: 'Services',
   svKick: 'Services', svTitle: 'Buy, finance, <em>or trade in.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'Hand-over day', wkTitle: 'The keys, <em>in your hand.</em>',
   glKick: 'The showroom', glTitle: 'Inside <em>the showroom.</em>',
   whyKick: 'Why Mohamed Fahmy', whyTitle: '4.8 from <em>633 buyers.</em>',
   rvKick: 'Reviews', rvTitle: 'From <em>our buyers.</em>',
   bkKick: 'Book', bkTitle: 'A viewing <em>or a test drive.</em>', bkSub: 'Send your request and we confirm on WhatsApp.',
   st1: 'Tell us the car and day', st2: 'We line up the options', st3: 'Come and see',
   fNotesPh: 'Cash or installments? A car to trade in?',
   viKick: 'Address', viTitle: 'El-Qabbani St, <em>Nasr City.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Showroom photos are from its Google Maps page (enhanced); videos and other images are free Pexels stock clips for display only; reviews are from Google.'
  }
 },
 crm: {
  prefix: 'MF', start: 8800, money: true,
  item: { ar: 'عميل', en: 'lead' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'New lead' }, { id: 'view', ar: 'معاينة', en: 'Viewing' }, { id: 'test', ar: 'تجربة قيادة', en: 'Test drive' }, { id: 'paper', ar: 'ورق وتمويل', en: 'Paperwork' }, { id: 'done', ar: 'اتسلمت', en: 'Delivered' }],
  doneId: 'done', lostId: 'lost', lost: { ar: 'مكملش', en: 'Lost' },
  kpi: ['new', 'view', 'paper'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'عربيات اتسلمت الشهر ده' : 'Delivered this month', I.filter(j => j.status === 'done' && j.date >= DB.off(-30)).length]],
  sources: ['website', 'facebook', 'instagram', 'whatsapp', 'google', 'referral', 'walkin', 'repeat'],
  fields: [
   { k: 'car', ar: 'العربية المطلوبة', en: 'Wanted car', card: true },
   { k: 'body', type: 'select', ar: 'النوع', en: 'Body', opts: [{ v: 'suv', ar: 'SUV', en: 'SUV' }, { v: 'sedan', ar: 'سيدان', en: 'Sedan' }, { v: 'hatch', ar: 'هاتشباك', en: 'Hatchback' }] },
   { k: 'pay', type: 'select', ar: 'الدفع', en: 'Payment', card: true, opts: [{ v: 'cash', ar: 'كاش', en: 'Cash' }, { v: 'inst', ar: 'تقسيط', en: 'Installments' }] },
   { k: 'trade', ar: 'عربية للاستبدال', en: 'Trade-in car' },
   { k: 'rep', type: 'select', ar: 'المسؤول', en: 'Sales rep', opts: [{ v: 's1', ar: 'مبيعات 1', en: 'Sales 1' }, { v: 's2', ar: 'مبيعات 2', en: 'Sales 2' }, { v: 's3', ar: 'مبيعات 3', en: 'Sales 3' }] },
   { k: 'owned', grp: 'cust', ar: 'عربيات اشتراها مننا', en: 'Cars bought from us' }
  ],
  blank: { body: 'suv', pay: 'cash', rep: 's1', source: 'walkin' },
  custCol: 'owned',
  line: (j, h) => (j.car || '') + ' · ' + h.fv(j, 'pay'),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد المعاينة', en: 'Viewing', text: `أهلًا ${j.name}، مستنيينك في محمد فهمي للسيارات ${h.fmtD(j.date)} عشان تشوف ${j.car || 'العربيات'}. 10 شارع إسماعيل القباني، مدينة نصر.` },
   { ar: 'العربية جاهزة', en: 'Ready', text: `أهلًا ${j.name}، ${j.car || 'عربيتك'} جاهزة للاستلام. مبروك مقدمًا!` }
  ] : [
   { ar: 'معاينة', en: 'Viewing', text: `Hello ${j.name}, see you at Mohamed Fahmy Cars ${h.fmtD(j.date)} to view ${j.car || 'the cars'}. 10 Ismail El-Qabbani St, Nasr City.` },
   { ar: 'جاهزة', en: 'Ready', text: `Hello ${j.name}, your ${j.car || 'car'} is ready for hand-over. Congratulations in advance!` }
  ],
  follow: { days: 4, ar: 'متابعة بعد المعاينة', en: 'Follow up after viewing', msg: (j, h) => h.lang === 'en' ? `Hello ${j.name}, did you like the ${j.car || 'car'} you saw? Happy to arrange a test drive or the finance details.` : `أهلًا ${j.name}، عجبتك ${j.car || 'العربية'}؟ نرتبلك تجربة قيادة أو تفاصيل التقسيط؟` },
  print: { ar: 'ملف العميل', en: 'Lead sheet' },
  T: {
   ar: { newItem: '+ عميل جديد', v_board: 'العملاء', s_board: 'من أول سؤال للاستلام', v_agenda: 'المعاينات', s_agenda: 'المواعيد', v_cust: 'المشترين', bySvc: 'الأكثر طلبًا', d_info: 'الطلب' },
   en: { newItem: '+ New lead', v_board: 'Leads', s_board: 'From first question to hand-over', v_agenda: 'Viewings', s_agenda: 'Appointments', v_cust: 'Buyers', bySvc: 'Most requested', d_info: 'Lead' }
  },
  seed: [
   { name: 'Waleed Hamdy', phone: '01011223344', services: ['new'], d: 0, time: '19:00', status: 'view', car: 'Hyundai Tucson 2025', body: 'suv', pay: 'inst', rep: 's1', source: 'facebook' },
   { name: 'Mai Fouad', phone: '01122334455', services: ['used'], d: 1, time: '20:00', status: 'new', car: 'Toyota Corolla 2021', body: 'sedan', pay: 'cash', source: 'website' },
   { name: 'Tarek Sobhy', phone: '01233445566', services: ['trade', 'new'], d: 0, time: '21:00', status: 'test', car: 'Chery Tiggo 8 Pro', body: 'suv', pay: 'cash', trade: 'Nissan Sunny 2018', rep: 's2', source: 'walkin' },
   { name: 'Heba Mostafa', phone: '01544556677', services: ['finance'], d: -1, status: 'paper', car: 'MG ZS 2025', body: 'suv', pay: 'inst', rep: 's3', source: 'instagram', total: 1050000, paid: 300000 },
   { name: 'Karim Lotfy', phone: '01066778899', services: ['new'], d: -3, status: 'done', car: 'Kia Sportage 2025', body: 'suv', pay: 'cash', rep: 's1', source: 'referral', total: 1650000, paid: 1650000, owned: 'Kia Sportage 2025' },
   { name: 'Noha Atef', phone: '01277889900', services: ['used'], d: 2, status: 'new', car: 'Hyundai Elantra 2022', body: 'sedan', pay: 'inst', source: 'google' },
   { name: 'Ashraf Galal', phone: '01188990011', services: ['new'], d: -5, status: 'lost', car: 'Peugeot 3008', source: 'facebook', notes: 'Bought elsewhere' }
  ]
 }
};
