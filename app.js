(() => {
'use strict';
/* ---------- configuration (edit here) ---------- */
const CFG = {
  wa: '966545990754',            // official WhatsApp number (international format, digits only)
  tel: '+966545990754',
  lat: 26.2861875, lng: 50.2184375,
  maps: 'https://www.google.com/maps/place/TKR+Al+Khobar/@26.2861875,50.2184375,15z',
  reviewsUrl: 'https://www.google.com/maps/place/TKR+Al+Khobar/@26.2861875,50.2184375,17z/data=!4m7!3m6!1s0x3e49e9000d34ac7f:0xac0dfe2c15750478!8m2!3d26.2861875!4d50.2184375!9m1!1b1',
  /* order methods offered in the cart. Add { id:'delivery', en:'Delivery', ar:'توصيل', address:true } ONLY after management confirms delivery. */
  methods: [{ id: 'pickup', en: 'Pickup', ar: 'استلام من المطعم' }, { id: 'dinein', en: 'Dine-in', ar: 'تناول في المطعم' }],
  maxUrl: 3800                   // max encoded message length for wa.me links
};
CFG.dir = `https://www.google.com/maps/dir/?api=1&destination=${CFG.lat},${CFG.lng}`;
const RATING = { avg: 4.5, total: 346, dist: { 5: 278, 4: 15, 3: 17, 2: 7, 1: 29 } };
let REVIEWS = [
 { n: 'sara Ayesha', s: 5, en: '3 days before 26 Nov 2026', ar: 'قبل 3 أيام من 26 نوفمبر 2026', tag: 'Local Guide · 21 reviews',
   t: 'The food is super delicious! Kind and super active staff. I don\'t prefer soft drinks with food but I was asked 3 to 4 times by different staff member for it which I think that extra touch if we needed it. Wish you success.' },
 { n: 'sohaib khan', s: 5, en: 'A week before 26 Nov 2026', ar: 'قبل أسبوع من 26 نوفمبر 2026', tag: 'Local Guide · 22 reviews',
   t: 'Taste was nice hope they will Maintain the quality service was messy due to crowd cause of opening', own: 'Thanks for pointing out. We will get better inshaAllah' },
 { n: 'Salman Zahid', s: 2, en: 'A week before 26 Nov 2026', ar: 'قبل أسبوع من 26 نوفمبر 2026', tag: 'Local Guide · 11 reviews', more: true,
   t: 'Average experience. It\'s a good addition for Pakistani food in khobar but it was below expectation. They need to focus on the service as well as the food quality. It\'s the 2nd day of opening, no cheese nan was available although order was taken. Hummus didnt tasted like Hummus and was tasteless. Chicken karahi was bit cold and…' },
 { n: 'Anasullah Khan', s: 5, en: '2 weeks before 26 Nov 2026', ar: 'قبل أسبوعين من 26 نوفمبر 2026', tag: '7 reviews', t: 'Today is the soft opening of this restaurant. Reasonable price and good food.' },
 { n: 'tawsif Jan', s: 5, en: '2 weeks before 26 Nov 2026', ar: 'قبل أسبوعين من 26 نوفمبر 2026', tag: '10 reviews',
   t: 'Last night, I had the pleasure of visiting TKR Al Khobar for its soft opening. The food was absolutely delicious, the atmosphere was amazing, and the hospitality was outstanding. Everything was perfectly arranged, and I truly enjoyed the experience. Wishing TKR Al Khobar great success and many more milestones ahead.' }
];
/* [file, class, EN alt, AR alt] — class: s2 = 2x2, t = tall, w = wide */
const GAL = [
 ['platter', 's2', 'Rice platter with lamb and a naan', 'طبق أرز مع لحم الضأن ونان'],
 ['rooftop-lights', 't', 'Rooftop terrace under string lights', 'التراس العلوي تحت الأضواء المعلقة'],
 ['hall-tour', 't', 'Main dining hall', 'قاعة الطعام الرئيسية'],
 ['pulao', 's2', 'Pulao with carrots and raisins', 'أرز بولاو بالجزر والزبيب'],
 ['rooftop-night', 's2', 'The TKR sign and rooftop dining at night', 'لافتة TKR والجلسات على السطح ليلًا'],
 ['hall-evening', 't', 'Dining hall in the evening', 'قاعة الطعام في المساء'],
 ['hall-tables', 't', 'Dining tables set for guests', 'طاولات الطعام جاهزة للضيوف'],
 ['kabab', 'w', 'Seekh kabab with naan', 'كباب سيخ مع الخبز'],
 ['dining-hall', '', 'Indoor dining hall with teal chairs', 'قاعة الطعام الداخلية بكراسيها الفيروزية'],
 ['reception', '', 'TKR reception desk', 'مكتب الاستقبال في TKR']
];
/* ---------- translations ---------- */
const T = {
 en: { title: 'TKR – Tahir Khan Restaurant, Al Khobar | Pakistani & Afghan Restaurant',
  desc: 'TKR – Tahir Khan Restaurant, Al Khobar. Karahi, dum pukht, BBQ and more. Order on WhatsApp or reserve a table. 7th Cross, Prince Majid Street, Al Khobar Al Shamalia. Open daily 12 PM – 1 AM.',
  skip: 'Skip to content', branch: 'Al Khobar', menuBtn: 'Menu', navLabel: 'Main navigation', nMenu: 'Menu', nAbout: 'About', nGallery: 'Gallery', nReviews: 'Reviews', nReserve: 'Reserve', nVisit: 'Visit', cart: 'Order',
  heroAlt: 'A rice platter with lamb, served with naan at TKR Al Khobar',
  eyebrow: 'Tahir Khan Restaurant · Al Khobar', h1: 'Authentic Pakistani & Afghan flavours, now in Al Khobar', lead: 'Karahi, dum pukht, BBQ and more — served daily until 1 AM.',
  bOrder: 'Order from the menu', bDir: 'Get directions', bReserve: 'Reserve a table', bCallOrder: 'Call to order', hoursL: 'Hours', hoursV: 'Daily 12:00 PM – 1:00 AM', addrL: 'Address', addrV: '7th Cross, Prince Majid St, Al Khobar Al Shamalia', phoneL: 'Phone & WhatsApp',
  tHow: 'Two easy ways to order', wA: 'Order on WhatsApp', wAp: 'Add dishes to your cart from the menu below, then send the full order to the restaurant on WhatsApp. The restaurant confirms availability and the final total.', bBrowse: 'Browse the menu', wB: 'Order by phone', wBp: 'Prefer to talk? Call the restaurant and place your order directly.',
  tMenu: 'Our menu', menuSub: 'Prices in Saudi Riyals (SAR), from the branch’s printed menu.', searchL: 'Search the menu', searchPh: 'Search dishes in English or Arabic', printed: 'View printed menu', catLabel: 'Menu categories', loading: 'Loading menu…',
  menuFine: 'Where two prices are shown they are Half / Full portions. Items marked “price to be confirmed” have no price printed on the menu — the restaurant will confirm it when you order. Prices and availability may change.',
  half: 'Half', full: 'Full', cur: 'SAR', tbc: 'Price to be confirmed', items: n => `${n} dishes`, noRes: 'No dishes match your search.', menuErr: 'The menu could not be loaded. Please refresh the page, or call the restaurant.',
  add: 'Add', addAria: n => `Add ${n} to order`, inc: 'Increase quantity', dec: 'Decrease quantity', rm: 'Remove', qty: 'Quantity',
  tAbout: 'About TKR Al Khobar', a1: 'TKR — Tahir Khan Restaurant — brings its Pakistani and Afghan cooking to Al Khobar, on Prince Majid Street in Al Khobar Al Shamalia. The branch had its grand opening on Thursday 12 November 2026.',
  a2: 'The menu covers signature dum pukht and platters, Shinwari and Lahori karahi, BBQ, Chapli Kabab, rice, tandoor breads, seafood, soups, salads, Chinese and Continental dishes, desserts and hot and cold drinks.',
  a3: 'The restaurant is part of the TKR family founded by Tahir Khan, with branches in Pakistan, the UK and Saudi Arabia. The Al Khobar listing notes a wheelchair-accessible entrance and parking.', bChain: 'Visit the main TKR website', platterAlt: 'Pulao with carrots and raisins at TKR Al Khobar',
  tGallery: 'Gallery', galSub: 'Photos of the branch and its food. Tap a photo to view it full size.', tReviews: 'Google reviews', revCount: 'Google reviews', star: 'stars', ownerReply: 'Reply from the owner', readMore: 'Read the full review on Google', barsL: 'Rating breakdown', revRegion: 'Customer reviews',
  revFine: 'A selection of public Google reviews as of 26 November 2026, in the reviewers’ own words. See every review, with the latest ratings, on Google Maps.', bReadAll: 'View all Google reviews', bWrite: 'Write a review on Google',
  yourOrder: 'Your order', emptyCart: 'Your cart is empty. Add dishes from the menu to start an order.', bMenuBack: 'Browse the menu', total: 'Total', tbcNote: n => `+ ${n} item(s) with price to be confirmed by the restaurant`, cName: 'Your name', cPhone: 'Phone number (optional)', cMethod: 'Order method', cNotes: 'Notes for the restaurant (optional)',
  sendOrder: 'Send order on WhatsApp', copyOrder: 'Copy order text', copied: 'Order text copied.', clearCart: 'Clear cart', orderWarn: 'Sending opens WhatsApp with your order ready to send. Your order is not confirmed until the restaurant replies to confirm availability and the final total.',
  orderOpened: 'WhatsApp was opened with your order. Please press Send there. It is not confirmed until the restaurant replies. If WhatsApp did not open, call +966 54 599 0754.', orderLong: 'Your order is very long for a WhatsApp link, so a shorter summary was used. You can also copy the order text and paste it into WhatsApp.',
  orderPaste: 'Your order is too long to pre-fill, so the full order text was copied. WhatsApp is open — paste it into the chat and press Send. It is not confirmed until the restaurant replies.', eCName: 'Please enter your name.', eCItems: 'Your cart is empty.', fabT: 'View order',
  waOrder: (o) => `Hello TKR Al Khobar, I would like to place an order.\n\nOrder:\n${o.lines}\n\nTotal: ${o.total}${o.tbc ? `\n(+ ${o.tbc} item(s) with price to be confirmed)` : ''}\n\nName: ${o.name}${o.phone ? `\nPhone: ${o.phone}` : ''}\nMethod: ${o.method}${o.notes ? `\nNotes: ${o.notes}` : ''}\n\nPlease confirm availability and the final total. Thank you.`,
  each: 'each', tbcShort: 'price to be confirmed',
  tReserve: 'Reserve a table', resP: 'Send your table request to the restaurant on WhatsApp. This is a request only — your table is not booked until the restaurant confirms it.',
  resFine: 'You will receive the restaurant’s reply on WhatsApp. For urgent or same-day requests, calling is quickest.', bCallRes: 'Call to reserve',
  fName: 'Name', fDate: 'Date', fTime: 'Time', fGuests: 'Number of guests', fNotes: 'Special requests (optional)', fSend: 'Send request on WhatsApp',
  eName: 'Please enter your name.', eDate: 'Please choose today’s date or a future date.', eTime: 'Please choose a time.', eTimePast: 'That time has already passed today.', eGuests: 'Please enter between 1 and 50 guests.',
  fOk: 'WhatsApp was opened with your request. Please press Send there. Your table is not booked until the restaurant replies to confirm.',
  waRes: (v) => `Hello TKR Al Khobar, I would like to request a table.\n\nName: ${v.n}\nDate: ${v.d}\nTime: ${v.t}\nGuests: ${v.g}${v.x ? '\nNotes: ' + v.x : ''}\n\nPlease confirm availability. Thank you.`,
  tVisit: 'Visit & contact', addrFull: 'TKR Al Khobar, 7th Cross, Prince Majid Street, Al Khobar Al Shamalia, Al Khobar 34427, Saudi Arabia', bCall: 'Call', bWa: 'WhatsApp', socialL: 'Follow',
  fIntro: 'Pakistani & Afghan cooking in Al Khobar.', fLinks: 'Explore', copy: '© 2026 TKR Al Khobar. Prices and availability may change; orders and reservations are confirmed by the restaurant.', close: 'Close', prev: 'Previous', next: 'Next', printedCap: n => `Printed menu — page ${n} of 13`, waHello: 'Hello TKR Al Khobar',
  nf: 'Page not found', nfP: 'The page you are looking for does not exist.', nfB: 'Back to home' },
 ar: { title: 'مطعم طاهر خان (TKR) – فرع الخبر | مطعم باكستاني وأفغاني',
  desc: 'مطعم طاهر خان TKR فرع الخبر. كراهي ودم بخت ومشويات وأكثر. اطلب عبر واتساب أو احجز طاولة. الشارع السابع، شارع الأمير ماجد، الخبر الشمالية. يعمل يوميًا من 12 ظهرًا حتى 1 بعد منتصف الليل.',
  skip: 'انتقل إلى المحتوى', branch: 'الخبر', menuBtn: 'القائمة', navLabel: 'التنقل الرئيسي', nMenu: 'قائمة الطعام', nAbout: 'من نحن', nGallery: 'الصور', nReviews: 'التقييمات', nReserve: 'احجز', nVisit: 'زورونا', cart: 'الطلب',
  heroAlt: 'طبق أرز مع لحم الضأن يُقدم مع النان في TKR الخبر',
  eyebrow: 'مطعم طاهر خان · الخبر', h1: 'نكهات باكستانية وأفغانية أصيلة، الآن في الخبر', lead: 'كراهي ودم بخت ومشويات وأكثر — نخدمكم يوميًا حتى الساعة 1 بعد منتصف الليل.',
  bOrder: 'اطلب من القائمة', bDir: 'الاتجاهات', bReserve: 'احجز طاولة', bCallOrder: 'اتصل للطلب', hoursL: 'ساعات العمل', hoursV: 'يوميًا من 12:00 ظهرًا حتى 1:00 بعد منتصف الليل', addrL: 'العنوان', addrV: 'الشارع السابع، شارع الأمير ماجد، الخبر الشمالية', phoneL: 'الهاتف وواتساب',
  tHow: 'طريقتان سهلتان للطلب', wA: 'اطلب عبر واتساب', wAp: 'أضف الأطباق إلى سلتك من القائمة أدناه، ثم أرسل الطلب كاملًا إلى المطعم عبر واتساب. يؤكد المطعم التوفر والإجمالي النهائي.', bBrowse: 'تصفح القائمة', wB: 'اطلب بالهاتف', wBp: 'تفضّل الاتصال؟ اتصل بالمطعم وقدّم طلبك مباشرة.',
  tMenu: 'قائمة الطعام', menuSub: 'الأسعار بالريال السعودي، من قائمة الفرع المطبوعة.', searchL: 'ابحث في القائمة', searchPh: 'ابحث عن طبق بالعربية أو الإنجليزية', printed: 'عرض القائمة المطبوعة', catLabel: 'أقسام القائمة', loading: 'جارٍ تحميل القائمة…',
  menuFine: 'عند ظهور سعرين فهما نصف / كامل. الأصناف المكتوب عليها «السعر يُؤكد لاحقًا» لا يوجد لها سعر مطبوع في القائمة، وسيؤكده المطعم عند الطلب. قد تتغير الأسعار والتوفر.',
  half: 'نصف', full: 'كامل', cur: 'ر.س', tbc: 'السعر يُؤكد لاحقًا', items: n => `${n} صنفًا`, noRes: 'لا توجد أطباق مطابقة لبحثك.', menuErr: 'تعذر تحميل القائمة. يرجى تحديث الصفحة أو الاتصال بالمطعم.',
  add: 'أضف', addAria: n => `أضف ${n} إلى الطلب`, inc: 'زيادة الكمية', dec: 'تقليل الكمية', rm: 'حذف', qty: 'الكمية',
  tAbout: 'عن TKR الخبر', a1: 'يقدم مطعم طاهر خان (TKR) مأكولاته الباكستانية والأفغانية في الخبر، على شارع الأمير ماجد في الخبر الشمالية. افتُتح الفرع رسميًا يوم الخميس 12 نوفمبر 2026.',
  a2: 'تشمل القائمة أطباق دم بخت المميزة والأطباق العائلية، وكراهي الشينواري واللاهوري، والمشويات، وتشابلي كباب، والأرز، وخبز التنور، والمأكولات البحرية، والشوربات، والسلطات، والأطباق الصينية والقارية، والحلويات، والمشروبات الساخنة والباردة.',
  a3: 'المطعم جزء من عائلة TKR التي أسسها طاهر خان، وله فروع في باكستان والمملكة المتحدة والمملكة العربية السعودية. وتشير صفحة فرع الخبر إلى وجود مدخل ومواقف مهيأة لذوي الاحتياجات الخاصة.', bChain: 'زيارة موقع TKR الرئيسي', platterAlt: 'أرز بولاو بالجزر والزبيب في TKR الخبر',
  tGallery: 'معرض الصور', galSub: 'صور من الفرع وأطباقه. اضغط على الصورة لعرضها بالحجم الكامل.', tReviews: 'تقييمات Google', revCount: 'تقييم على Google', star: 'نجوم', ownerReply: 'رد المالك', readMore: 'اقرأ التقييم كاملًا على Google', barsL: 'توزيع التقييمات', revRegion: 'تقييمات العملاء',
  revFine: 'مختارات من تقييمات Google العلنية حتى 26 نوفمبر 2026، بكلمات أصحابها. شاهد جميع التقييمات وأحدث الأرقام على Google Maps.', bReadAll: 'عرض جميع تقييمات Google', bWrite: 'اكتب تقييمًا على Google',
  yourOrder: 'طلبك', emptyCart: 'سلتك فارغة. أضف أطباقًا من القائمة لبدء الطلب.', bMenuBack: 'تصفح القائمة', total: 'الإجمالي', tbcNote: n => `+ ${n} صنف سعره يُؤكد من المطعم`, cName: 'الاسم', cPhone: 'رقم الجوال (اختياري)', cMethod: 'طريقة الطلب', cNotes: 'ملاحظات للمطعم (اختياري)',
  sendOrder: 'أرسل الطلب عبر واتساب', copyOrder: 'نسخ نص الطلب', copied: 'تم نسخ نص الطلب.', clearCart: 'إفراغ السلة', orderWarn: 'سيفتح واتساب ومعه طلبك جاهزًا للإرسال. لا يُعتبر طلبك مؤكدًا حتى يرد المطعم لتأكيد التوفر والإجمالي النهائي.',
  orderOpened: 'تم فتح واتساب مع طلبك. يرجى الضغط على «إرسال» هناك. لا يُعتبر الطلب مؤكدًا حتى يرد المطعم. وإن لم يفتح واتساب فاتصل على ‎+966 54 599 0754.', orderLong: 'طلبك طويل جدًا لرابط واتساب، لذلك استُخدم ملخص أقصر. يمكنك أيضًا نسخ نص الطلب ولصقه في واتساب.',
  orderPaste: 'طلبك أطول من أن يُعبّأ تلقائيًا، لذلك تم نسخ نص الطلب كاملًا. واتساب مفتوح — الصقه في المحادثة ثم اضغط «إرسال». لا يُعتبر الطلب مؤكدًا حتى يرد المطعم.', eCName: 'يرجى إدخال اسمك.', eCItems: 'سلتك فارغة.', fabT: 'عرض الطلب',
  waOrder: (o) => `مرحبًا TKR الخبر، أرغب في تقديم طلب.\n\nالطلب:\n${o.lines}\n\nالإجمالي: ${o.total}${o.tbc ? `\n(+ ${o.tbc} صنف سعره يُؤكد لاحقًا)` : ''}\n\nالاسم: ${o.name}${o.phone ? `\nالجوال: ${o.phone}` : ''}\nطريقة الطلب: ${o.method}${o.notes ? `\nملاحظات: ${o.notes}` : ''}\n\nيرجى تأكيد التوفر والإجمالي النهائي. شكرًا لكم.`,
  each: 'للواحد', tbcShort: 'السعر يُؤكد لاحقًا',
  tReserve: 'احجز طاولة', resP: 'أرسل طلب حجز الطاولة إلى المطعم عبر واتساب. هذا طلب فقط — لا يُعتبر الحجز مؤكدًا حتى يؤكده المطعم.',
  resFine: 'سيصلك رد المطعم عبر واتساب. للطلبات العاجلة أو لنفس اليوم، الاتصال هو الأسرع.', bCallRes: 'اتصل للحجز',
  fName: 'الاسم', fDate: 'التاريخ', fTime: 'الوقت', fGuests: 'عدد الضيوف', fNotes: 'طلبات خاصة (اختياري)', fSend: 'أرسل الطلب عبر واتساب',
  eName: 'يرجى إدخال اسمك.', eDate: 'يرجى اختيار تاريخ اليوم أو تاريخ لاحق.', eTime: 'يرجى اختيار الوقت.', eTimePast: 'هذا الوقت قد مضى اليوم.', eGuests: 'يرجى إدخال عدد ضيوف بين 1 و50.',
  fOk: 'تم فتح واتساب مع طلبك. يرجى الضغط على «إرسال» هناك. لا يُعتبر الحجز مؤكدًا حتى يرد المطعم لتأكيده.',
  waRes: (v) => `مرحبًا TKR الخبر، أرغب في طلب حجز طاولة.\n\nالاسم: ${v.n}\nالتاريخ: ${v.d}\nالوقت: ${v.t}\nعدد الضيوف: ${v.g}${v.x ? '\nملاحظات: ' + v.x : ''}\n\nيرجى تأكيد التوفر. شكرًا لكم.`,
  tVisit: 'زورونا وتواصلوا معنا', addrFull: 'TKR الخبر، الشارع السابع، شارع الأمير ماجد، الخبر الشمالية، الخبر 34427، المملكة العربية السعودية', bCall: 'اتصل', bWa: 'واتساب', socialL: 'تابعونا',
  fIntro: 'مأكولات باكستانية وأفغانية في الخبر.', fLinks: 'تصفح', copy: '© 2026 TKR الخبر. قد تتغير الأسعار والتوفر؛ ويؤكد المطعم الطلبات والحجوزات.', close: 'إغلاق', prev: 'السابق', next: 'التالي', printedCap: n => `القائمة المطبوعة — صفحة ${n} من 13`, waHello: 'مرحبًا TKR الخبر',
  nf: 'الصفحة غير موجودة', nfP: 'الصفحة التي تبحث عنها غير موجودة.', nfB: 'العودة إلى الرئيسية' }
};
/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
const D = { en: 'ltr', ar: 'rtl' };
let lang = 'en', MENU = null, lbList = [], lbI = 0, cur = null, cart = {}, cust = { name: '', phone: '', method: CFG.methods[0].id, notes: '' }, sentNote = '';
const t = k => T[lang][k];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function say(msg) { let l = $('#live'); if (!l) { l = document.createElement('div'); l.id = 'live'; l.className = 'sr'; l.setAttribute('aria-live', 'polite'); document.body.append(l); } l.textContent = ''; setTimeout(() => l.textContent = msg, 30); }
const money = n => `${n} ${t('cur')}`;

/* ---------- language ---------- */
function setLang(l, push) {
  lang = l === 'ar' ? 'ar' : 'en'; store.set('tkr-lang', lang);
  const h = document.documentElement; h.lang = lang; h.dir = D[lang];
  $$('[data-i18n]').forEach(e => { const v = T[lang][e.dataset.i18n]; if (typeof v === 'string') e.innerHTML = v; });
  $$('[data-i18n-ph]').forEach(e => e.placeholder = t(e.dataset.i18nPh));
  $$('[data-i18n-alt]').forEach(e => e.alt = t(e.dataset.i18nAlt));
  $$('[data-i18n-aria]').forEach(e => e.setAttribute('aria-label', t(e.dataset.i18nAria)));
  document.title = t('title'); $('meta[name=description]').content = t('desc');
  $('meta[property="og:title"]').content = t('title'); $('meta[property="og:description"]').content = t('desc');
  $('meta[property="og:locale"]').content = lang === 'ar' ? 'ar_SA' : 'en_US'; $('meta[property="og:locale:alternate"]').content = lang === 'ar' ? 'en_US' : 'ar_SA';
  $('#lang').textContent = lang === 'ar' ? 'English' : 'العربية'; $('#lang').lang = lang === 'ar' ? 'en' : 'ar';
  $('#lbX').setAttribute('aria-label', t('close')); $('#lbP').setAttribute('aria-label', t('prev')); $('#lbN').setAttribute('aria-label', t('next'));
  const al = $('#altLang'); if (al) { al.href = lang === 'ar' ? '/' : '/ar/'; al.hreflang = lang === 'ar' ? 'en' : 'ar'; al.lang = al.hreflang; al.textContent = lang === 'ar' ? 'English' : 'العربية'; }
  $('#waGen').href = waLink(t('waHello'));
  if (push !== false) { const p = lang === 'ar' ? '/ar/' : '/'; if (location.pathname !== p) try { history.replaceState(null, '', p + location.hash); } catch {} }
  renderMenu(); renderChips(); renderGallery(); renderReviews(); renderCartUI(); if ($('#lb').open) showLb();
}
/* ---------- WhatsApp ---------- */
const waLink = text => `https://wa.me/${CFG.wa}?text=${encodeURIComponent(text)}`;
function openWa(url) { const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; document.body.append(a); a.click(); a.remove(); }
function fmtDate(d) { try { return new Date(d + 'T00:00').toLocaleDateString(lang === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); } catch { return d; } }
function fmtTime(v) { const [h, m] = v.split(':').map(Number); const ap = h >= 12 ? (lang === 'ar' ? 'م' : 'PM') : (lang === 'ar' ? 'ص' : 'AM'); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${ap}`; }

/* ---------- menu ---------- */
function priceHtml(p) {
  if (p == null) return `<div class="pr tbc">${t('tbc')}</div>`;
  return `<div class="pr"><bdi>${p}</bdi><span class="cur">${t('cur')}</span></div>`;
}
function itemOpts(it) { // [{size, price, label}]
  const p = it.prices || [];
  if (!p.length) return [{ size: 'n', price: null, label: '' }];
  if (p.length === 1) return [{ size: 0, price: p[0], label: '' }];
  return [{ size: 0, price: p[0], label: t('half') }, { size: 1, price: p[1], label: t('full') }];
}
const keyOf = (sid, idx, size) => `${sid}|${idx}|${size}`;
function ctrl(k) {
  const q = cart[k] || 0, it = lookup(k);
  if (!q) return `<button type="button" class="add" data-act="add" data-k="${k}" aria-label="${esc(t('addAria')(it ? it.item[lang] : ''))}">+ ${t('add')}</button>`;
  return `<div class="step" role="group" aria-label="${t('qty')}"><button type="button" data-act="dec" data-k="${k}" aria-label="${t('dec')}">−</button><output>${q}</output><button type="button" data-act="inc" data-k="${k}" aria-label="${t('inc')}">+</button></div>`;
}
function renderChips() {
  if (!MENU) return;
  if (!cur) cur = MENU[0].id;
  $('#chips').innerHTML = MENU.map(s => `<button type="button" role="tab" data-id="${s.id}" aria-selected="${s.id === cur}">${esc(s[lang])}</button>`).join('');
}
function cardHtml(s, i, idx) {
  const [p, o] = lang === 'ar' ? ['ar', 'en'] : ['en', 'ar'];
  const note = lang === 'ar' ? i.noteAr : i.noteEn;
  const opts = itemOpts(i).map(op => { const k = keyOf(s.id, idx, op.size);
    return `<div class="opt" data-k="${k}"><div class="pr-w">${op.label ? `<span class="pr"><i>${op.label}</i></span>` : ''}${priceHtml(op.price)}</div><div class="ctl">${ctrl(k)}</div></div>`; }).join('');
  const inCart = itemOpts(i).some(op => cart[keyOf(s.id, idx, op.size)]);
  return `<article class="card${inCart ? ' in' : ''}"><div class="n"><b lang="${p}" dir="${D[p]}">${esc(i[p])}</b><span lang="${o}" dir="${D[o]}">${esc(i[o])}</span>${note ? `<em>${esc(note)}</em>` : ''}</div><div class="opts">${opts}</div></article>`;
}
function renderMenu() {
  const box = $('#menuList'); if (!MENU) return;
  const q = norm($('#q').value); let total = 0;
  const secs = q ? MENU : MENU.filter(s => s.id === cur);
  const html = secs.map(s => {
    const secHit = q && (norm(s.en).includes(q) || norm(s.ar).includes(q));
    const list = s.items.map((it, idx) => [it, idx]).filter(([i]) => !q || secHit || norm(i.en).includes(q) || norm(i.ar).includes(q));
    if (!list.length) return ''; total += list.length;
    const [p, o] = lang === 'ar' ? ['ar', 'en'] : ['en', 'ar'];
    return `<section class="msec" id="m-${s.id}" aria-labelledby="h-${s.id}"><h3 class="mh" id="h-${s.id}">${esc(s[p])}<small lang="${o}" dir="${D[o]}">${esc(s[o])}</small></h3><div class="cards">${list.map(([i, idx]) => cardHtml(s, i, idx)).join('')}</div></section>`;
  }).join('');
  box.innerHTML = html || `<p class="empty">${t('noRes')}</p>`;
  $('#count').textContent = q ? t('items')(total) : '';
  $('.tabs-w').style.display = q ? 'none' : '';
}
function selectCat(id, scroll) {
  cur = id; $$('#chips button').forEach(b => b.setAttribute('aria-selected', b.dataset.id === id)); renderMenu();
  const b = $(`#chips button[data-id="${id}"]`); if (b) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
  if (scroll) { const m = $('#menuList'); const y = m.getBoundingClientRect().top + scrollY - 190; if (scrollY > y) scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); }
}
async function loadMenu() {
  try { const r = await fetch('/data/menu.json'); if (!r.ok) throw 0; MENU = await r.json(); loadCart(); renderChips(); renderMenu(); renderCartUI(); }
  catch { $('#menuList').innerHTML = `<p class="empty" role="alert">${t('menuErr')}</p>`; }
}
/* ---------- cart ---------- */
function lookup(k) {
  const [sid, idx, size] = k.split('|'); const s = MENU && MENU.find(x => x.id === sid); const item = s && s.items[+idx]; if (!item) return null;
  const sz = size === 'n' ? null : +size; const price = sz === null ? null : (item.prices || [])[sz];
  if (sz !== null && price == null) return null;
  const label = sz === null || (item.prices || []).length < 2 ? '' : (sz === 0 ? 'half' : 'full');
  return { s, item, price: price === undefined ? null : price, label };
}
function loadCart() { try { const c = JSON.parse(store.get('tkr-cart') || '{}'); cart = {}; for (const [k, q] of Object.entries(c)) if (lookup(k) && Number.isInteger(q) && q > 0 && q <= 99) cart[k] = q; } catch { cart = {}; } }
const saveCart = () => store.set('tkr-cart', JSON.stringify(cart));
function totals() { let sum = 0, tbc = 0, n = 0; for (const [k, q] of Object.entries(cart)) { const l = lookup(k); if (!l) continue; n += q; if (l.price == null) tbc += q; else sum += l.price * q; } return { sum, tbc, n }; }
function change(k, d) {
  const q = Math.max(0, Math.min(99, (cart[k] || 0) + d)); if (q) cart[k] = q; else delete cart[k]; sentNote = ''; saveCart();
  $$(`.opt[data-k="${CSS.escape(k)}"] .ctl`).forEach(c => { c.innerHTML = ctrl(k); if (document.activeElement === document.body) { const nb = $(`button[data-act="${q ? (d > 0 ? 'inc' : 'dec') : 'add'}"]`, c); if (nb) nb.focus(); } });
  $$(`.opt[data-k="${CSS.escape(k)}"]`).forEach(o => o.closest('.card').classList.toggle('in', !!$$('.opt', o.closest('.card')).some(x => cart[x.dataset.k])));
  renderCartUI(true);
  const l = lookup(k); if (l) say(`${l.item[lang]} × ${q}`);
}
function renderCartUI(bump) {
  const { sum, tbc, n } = totals();
  const nEl = $('#cartN'); nEl.textContent = n; if (bump && !reduce) { nEl.classList.remove('bump'); void nEl.offsetWidth; nEl.classList.add('bump'); }
  const fab = $('#fab'); fab.hidden = !n || $('#cartD').open; $('#fabN').textContent = n; $('#fabT').textContent = t('fabT'); $('#fabP').textContent = money(sum) + (tbc ? ' +' : '');
  const body = $('#cartB'); if (!$('#cartD').open) return;
  const ae = document.activeElement, inBody = ae && body.contains(ae), keepK = inBody ? ae.dataset.k : null, keepA = inBody ? ae.dataset.act : null;
  if (!n) { body.innerHTML = `<div class="empty-c"><p>${t('emptyCart')}</p><button type="button" class="btn btn-red" data-act="browse">${t('bMenuBack')}</button></div>`; return; }
  const lines = Object.entries(cart).map(([k, q]) => { const l = lookup(k); if (!l) return ''; const nm = l.item[lang], sz = l.label ? ` (${t(l.label)})` : '';
    return `<div class="line"><div><b lang="${lang}">${esc(nm)}${sz}</b><small>${l.price == null ? t('tbc') : `<bdi>${l.price}</bdi> ${t('cur')} ${t('each')}`}</small></div><div class="lp">${l.price == null ? '—' : `<bdi>${l.price * q}</bdi> ${t('cur')}`}</div>
    <div class="step" role="group" aria-label="${t('qty')}"><button type="button" data-act="dec" data-k="${k}" aria-label="${t('dec')}">−</button><output>${q}</output><button type="button" data-act="inc" data-k="${k}" aria-label="${t('inc')}">+</button></div><button type="button" class="rm" data-act="rm" data-k="${k}">${t('rm')}</button></div>`; }).join('');
  const meths = CFG.methods.map(m => `<label><input type="radio" name="cm" value="${m.id}"${cust.method === m.id ? ' checked' : ''}><span>${m[lang]}</span></label>`).join('');
  body.innerHTML = `${lines}<div class="tot"><span>${t('total')}</span><span><bdi>${sum}</bdi> ${t('cur')}</span></div>${tbc ? `<p class="tot-n">${t('tbcNote')(tbc)}</p>` : ''}
  <div class="f"><label for="cn">${t('cName')}</label><input id="cn" autocomplete="name" maxlength="80" value="${esc(cust.name)}" required><small class="err" id="e-cn" role="alert"></small></div>
  <div class="f"><label for="cp">${t('cPhone')}</label><input id="cp" type="tel" inputmode="tel" dir="ltr" autocomplete="tel" maxlength="20" value="${esc(cust.phone)}"></div>
  <div class="f"><label id="cml">${t('cMethod')}</label><div class="seg" role="radiogroup" aria-labelledby="cml">${meths}</div></div>
  <div class="f"><label for="cx">${t('cNotes')}</label><textarea id="cx" rows="3" maxlength="400">${esc(cust.notes)}</textarea></div>
  <p class="note">${t('orderWarn')}</p>
  <button type="button" class="btn btn-wa" style="width:100%" data-act="send"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><use href="#i-wa"/></svg>${t('sendOrder')}</button>
  <p class="note${sentNote ? ' ok' : ''}" id="cnote" role="status">${sentNote}</p>
  <div style="display:flex;justify-content:space-between;gap:10px"><button type="button" class="link" data-act="copy">${t('copyOrder')}</button><button type="button" class="link" data-act="clear">${t('clearCart')}</button></div>`;
  if (keepK) { const b = $(`#cartB button[data-k="${CSS.escape(keepK)}"][data-act="${keepA}"]`) || $(`#cartB button[data-k="${CSS.escape(keepK)}"]`); if (b) b.focus(); }
}
function buildOrder(short) {
  const rows = []; let i = 0; const { sum, tbc } = totals();
  for (const [k, q] of Object.entries(cart)) { const l = lookup(k); if (!l) continue; i++;
    const nm = lang === 'ar' ? `${l.item.ar} / ${l.item.en}` : l.item.en; const sz = l.label ? ` (${t(l.label)})` : '';
    const price = l.price == null ? t('tbcShort') : (short ? `${money(l.price * q)}` : `${money(l.price)} ${t('each')} = ${money(l.price * q)}`);
    rows.push(`- ${q} × ${nm}${sz} — ${price}`); }
  const m = CFG.methods.find(x => x.id === cust.method) || CFG.methods[0];
  return t('waOrder')({ lines: rows.join('\n'), total: money(sum), tbc, name: cust.name.trim(), phone: cust.phone.trim(), method: m[lang], notes: cust.notes.trim() });
}
function sendOrder() {
  if (!Object.keys(cart).length) return;
  if (cust.name.trim().length < 2) { const e = $('#e-cn'); e.textContent = t('eCName'); e.parentElement.classList.add('bad'); $('#cn').focus(); return; }
  let msg = buildOrder(false), url = waLink(msg), note = t('orderOpened');
  if (url.length > CFG.maxUrl) { msg = buildOrder(true); url = waLink(msg); note += ' ' + t('orderLong'); }
  if (url.length > CFG.maxUrl) { /* still too long for a link: copy full text, open chat with a short greeting */
    copyText(buildOrder(false)); url = waLink(t('waHello')); note = t('orderPaste');
  }
  openWa(url); sentNote = note; const n = $('#cnote'); if (n) { n.textContent = sentNote; n.classList.add('ok'); }
}
async function copyText(txt) { try { await navigator.clipboard.writeText(txt); } catch { const ta = document.createElement('textarea'); ta.value = txt; document.body.append(ta); ta.select(); try { document.execCommand('copy'); } catch {} ta.remove(); } }
async function copyOrder() {
  if (!Object.keys(cart).length) return; const txt = buildOrder(false);
  await copyText(txt);
  const n = $('#cnote'); if (n) { n.textContent = t('copied'); n.classList.remove('ok'); }
}
function openCart() { const d = $('#cartD'); if (!d.open) d.showModal(); renderCartUI(); }
/* ---------- gallery + lightbox ---------- */
function renderGallery() {
  const i = lang === 'ar' ? 3 : 2;
  $('#grid').innerHTML = GAL.map((g, n) => `<button type="button" class="${g[1]}" data-i="${n}" data-cap="${esc(g[i])}" aria-label="${esc(g[i])}"><img src="/img/gallery/${g[0]}.jpg" loading="lazy" decoding="async" alt="${esc(g[i])}"></button>`).join('');
}
function openLb(list, i) { lbList = list; lbI = i; const d = $('#lb'); if (!d.open) d.showModal(); showLb(); }
function showLb() { const it = lbList[lbI]; if (!it) return; $('#lbImg').src = it.src; $('#lbImg').alt = it.alt(); $('#lbCap').textContent = it.alt(); $('#lbP').style.display = $('#lbN').style.display = lbList.length > 1 ? '' : 'none'; }
const stepLb = d => { lbI = (lbI + d + lbList.length) % lbList.length; showLb(); };
/* ---------- reviews ---------- */
const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);
let revIO = null;
function renderReviews() {
  $('#avg').textContent = RATING.avg.toFixed(1); $('#tot').textContent = RATING.total;
  $('#bars').innerHTML = [5, 4, 3, 2, 1].map(n => `<li><span dir="ltr">${n}★</span><span class="t"><i style="width:${(RATING.dist[n] / RATING.total * 100).toFixed(1)}%"></i></span><b dir="ltr">${RATING.dist[n]}</b></li>`).join('');
  $('#revFine').textContent = t('revFine');
  $('#revs').innerHTML = REVIEWS.map(r => `<article class="rev"><div class="rev-h"><span class="av" aria-hidden="true">${esc([...r.n.trim()][0] || '?').toUpperCase()}</span><div><h3>${esc(r.n)}</h3>${r.tag ? `<span class="tag">${esc(r.tag)}</span>` : ''}</div><span class="gmark">Google</span></div>` +
    `<p class="m"><span class="stars" role="img" aria-label="${r.s} ${t('star')}">${stars(r.s)}</span><span>${esc(r[lang] || r.en)}</span></p><blockquote lang="${r.lang || 'en'}" dir="auto">${esc(r.t)}</blockquote>${r.more ? `<a href="${CFG.reviewsUrl}" target="_blank" rel="noopener">${t('readMore')}</a>` : ''}` +
    `${r.own ? `<div class="own"><b>${t('ownerReply')}</b><span lang="en" dir="ltr">${esc(r.own)}</span></div>` : ''}</article>`).join('');
  if (revIO) revIO.disconnect();
  if ('IntersectionObserver' in window && !reduce) { revIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); revIO.unobserve(e.target); } }), { root: null, threshold: .15 }); $$('#revs .rev').forEach((c, i) => { c.style.transitionDelay = (i * 70) + 'ms'; revIO.observe(c); }); }
  else $$('#revs .rev').forEach(c => c.classList.add('vis'));
}
/* ---------- reservation form (WhatsApp hand-off; no fake confirmation) ---------- */
function setErr(id, msg) { const e = $('#e-' + id); e.textContent = msg || ''; e.parentElement.classList.toggle('bad', !!msg); $('#' + id).setAttribute('aria-invalid', !!msg); }
function submitForm(ev) {
  ev.preventDefault(); const v = { n: $('#fn').value.trim(), d: $('#fd').value, t: $('#ft').value, g: +$('#fg').value, x: $('#fx').value.trim() };
  const now = new Date(), today = new Date(now); today.setHours(0, 0, 0, 0); let bad = null;
  const chk = (id, ok, k) => { setErr(id, ok ? '' : t(k)); if (!ok && !bad) bad = id; };
  chk('fn', v.n.length > 1, 'eName'); const dOk = !!v.d && new Date(v.d + 'T00:00') >= today; chk('fd', dOk, 'eDate'); chk('ft', !!v.t, 'eTime');
  if (v.t && dOk && new Date(v.d + 'T00:00').getTime() === today.getTime()) { const [h, m] = v.t.split(':').map(Number); const tt = new Date(today); tt.setHours(h, m); chk('ft', tt >= now, 'eTimePast'); }
  chk('fg', Number.isInteger(v.g) && v.g >= 1 && v.g <= 50, 'eGuests');
  if (bad) { $('#' + bad).focus(); $('#fnote').textContent = ''; return; }
  openWa(waLink(T[lang].waRes({ n: v.n, d: fmtDate(v.d), t: fmtTime(v.t), g: v.g, x: v.x }))); $('#fnote').textContent = t('fOk'); $('#fnote').classList.add('ok');
}
/* ---------- init ---------- */
function init() {
  $('#dir2').href = CFG.dir; $('#dir3').href = CFG.dir; $('#revAll').href = CFG.reviewsUrl; $('#revWrite').href = CFG.reviewsUrl;
  const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); $('#fd').min = d.toISOString().slice(0, 10);
  const q = new URLSearchParams(location.search).get('lang'), saved = store.get('tkr-lang'), pathAr = location.pathname.startsWith('/ar');
  const nav = (navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en';
  setLang(pathAr ? 'ar' : q === 'ar' || q === 'en' ? q : (saved === 'ar' || saved === 'en' ? saved : nav), q === 'ar' || q === 'en' ? true : undefined);
  loadMenu();
  $('#lang').addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar'));
  $('#q').addEventListener('input', renderMenu);
  $('#chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) selectCat(b.dataset.id, true); });
  $('#chips').addEventListener('keydown', e => { if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return; const bs = $$('#chips button'), i = bs.indexOf(document.activeElement); if (i < 0) return; const rtl = lang === 'ar'; const nx = bs[(i + (e.key === 'ArrowRight' ? 1 : -1) * (rtl ? -1 : 1) + bs.length) % bs.length]; nx.focus(); selectCat(nx.dataset.id, false); nx.focus(); });
  $('#burger').addEventListener('click', e => { const o = $('#nav').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); });
  $('#nav').addEventListener('click', e => { if (e.target.tagName === 'A') { $('#nav').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#nav').classList.contains('open')) { $('#nav').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false'); $('#burger').focus(); } });
  $('#menuList').addEventListener('click', e => { const b = e.target.closest('button[data-act]'); if (!b) return; change(b.dataset.k, b.dataset.act === 'dec' ? -1 : 1); });
  const cd = $('#cartD');
  $('#cartBtn').addEventListener('click', openCart); $('#fab').addEventListener('click', openCart); $('#cartX').addEventListener('click', () => cd.close());
  cd.addEventListener('close', () => renderCartUI()); cd.addEventListener('click', e => { if (e.target === cd) cd.close(); });
  cd.addEventListener('click', e => { const b = e.target.closest('button[data-act]'); if (!b) return; const a = b.dataset.act;
    if (a === 'inc') change(b.dataset.k, 1); else if (a === 'dec') change(b.dataset.k, -1); else if (a === 'rm') change(b.dataset.k, -(cart[b.dataset.k] || 0));
    else if (a === 'send') sendOrder(); else if (a === 'copy') copyOrder(); else if (a === 'clear') { cart = {}; saveCart(); sentNote = ''; renderMenu(); renderCartUI(true); } else if (a === 'browse') { cd.close(); location.hash = '#menu'; } });
  cd.addEventListener('input', e => { const i = e.target; if (i.id === 'cn') { cust.name = i.value; if (i.value.trim().length > 1) { $('#e-cn').textContent = ''; i.parentElement.classList.remove('bad'); } } else if (i.id === 'cp') cust.phone = i.value; else if (i.id === 'cx') cust.notes = i.value; else if (i.name === 'cm') cust.method = i.value; });
  $('#grid').addEventListener('click', e => { const b = e.target.closest('button'); if (b) openLb(GAL.map(g => ({ src: `/img/gallery/${g[0]}.jpg`, alt: () => g[lang === 'ar' ? 3 : 2] })), +b.dataset.i); });
  $('#printedBtn').addEventListener('click', () => openLb(Array.from({ length: 13 }, (_, i) => ({ src: `/img/menu/menu-${String(i + 1).padStart(2, '0')}.jpg`, alt: () => t('printedCap')(i + 1) })), 12));
  $('#lbX').addEventListener('click', () => $('#lb').close()); $('#lbP').addEventListener('click', () => stepLb(-1)); $('#lbN').addEventListener('click', () => stepLb(1));
  $('#lb').addEventListener('click', e => { if (e.target.id === 'lb') $('#lb').close(); });
  $('#lb').addEventListener('keydown', e => { const rtl = lang === 'ar'; if (e.key === 'ArrowRight') stepLb(rtl ? -1 : 1); if (e.key === 'ArrowLeft') stepLb(rtl ? 1 : -1); });
  const rv = $('#revs'), step = () => (rv.firstElementChild ? rv.firstElementChild.getBoundingClientRect().width + 14 : 300), sg = () => (lang === 'ar' ? -1 : 1);
  $('#revNext').addEventListener('click', () => rv.scrollBy({ left: step() * sg(), behavior: reduce ? 'auto' : 'smooth' }));
  $('#revPrev').addEventListener('click', () => rv.scrollBy({ left: -step() * sg(), behavior: reduce ? 'auto' : 'smooth' }));
  rv.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); rv.scrollBy({ left: step(), behavior: 'smooth' }); } if (e.key === 'ArrowLeft') { e.preventDefault(); rv.scrollBy({ left: -step(), behavior: 'smooth' }); } });
  $('#form').addEventListener('submit', submitForm);
  if ('IntersectionObserver' in window) {
    const links = $$('#nav a'); const sp = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-35% 0px -60% 0px' });
    ['menu', 'about', 'gallery', 'reviews', 'reserve', 'visit'].forEach(id => sp.observe($('#' + id)));
    const rI = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('vis'); rI.unobserve(en.target); } }), { threshold: .1 });
    $$('.way,.info,.form,.about-img,.map').forEach(el => { if (reduce) return; el.classList.add('reveal'); rI.observe(el); });
  }
}
window.TKR = { setLang: l => setLang(l), T, get lang() { return lang; } };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
