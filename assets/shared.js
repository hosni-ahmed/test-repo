/* أمان — بيانات تجريبية وأدوات مشتركة بين التصميمين (Mock data, to be replaced by live feeds) */
window.AMAN = (() => {
  const P = {
    phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z',
    wind: 'M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2',
    drop: 'M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z',
    sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41',
    eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    waves: 'M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1',
    rain: 'M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2M16 14v6M8 14v6M12 16v6',
    dust: 'M3 7h11M18 7h3M6 12h15M3 17h7M14 17h7',
    alert: 'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01',
    shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    bolt: 'M13 2 3 14h9l-1 8 10-12h-9l1-8z',
    building: 'M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18M4 22h16M10 6h.01M14 6h.01M10 10h.01M14 10h.01M10 14h.01M14 14h.01M10 22v-4h4v4',
    flame: 'M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z',
    heart: 'M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z',
    anchor: 'M12 8v14M5 12H2a10 10 0 0 0 20 0h-3M12 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    leaf: 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10zM2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12',
    search: 'M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM21 21l-4.3-4.3',
    pin: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0zM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
    file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8',
    book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5',
    chart: 'M3 3v18h18M8 17v-5M13 17V8M18 17v-9',
    news: 'M4 22h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9h4M10 6h6M10 10h6M10 14h4',
    users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
    x: 'M18 6 6 18M6 6l12 12',
    chev: 'M15 18l-6-6 6-6',
    thermo: 'M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z',
    plane: 'M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z',
    road: 'M4 22 8 2M20 22 16 2M12 4v3M12 11v3M12 18v3',
    info: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 16v-4M12 8h.01',
    globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20',
    scale: 'M12 3v18M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0zM8 21h8',
    up: 'M12 19V5M5 12l7-7 7 7',
    down: 'M12 5v14M19 12l-7 7-7-7',
    cart: 'M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20.5 8H6M9 21h.01M18 21h.01',
    menu: 'M3 6h18M3 12h18M3 18h18',
    cd: 'M6 9l6 6 6-6',
    clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 6v6l4 2',
    bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0'
  };

  /* القائمة الرئيسية والقوائم الفرعية */
  const menu = [
    { l: 'الرئيسية', h: '#' },
    /* كل عنصر فرعي: [العنوان، مرساة الصفحة الرئيسية، معرّف الصفحة الداخلية إن وجدت] */
    { l: 'عن المركز', s: [['الرؤية والرسالة', '#services', 'vision'], ['الأهداف والاختصاصات', '#services', 'goals'], ['الهيكل التنظيمي', '#services', 'structure', 'soon'], ['الشركاء والجهات المعنية', '#services', 'partners']] },
    { l: 'التشريعات', s: [['القوانين والمراسيم', '#services', 'laws'], ['اللوائح والقرارات', '#services', 'regulations'], ['الخطط الوطنية للطوارئ', '#services', 'plans'], ['الاتفاقيات الدولية', '#services', 'agreements']] },
    { l: 'دليل الأزمات', s: [['الأمطار والسيول', '#services', 'rain'], ['العواصف الغبارية', '#services', 'dust'], ['موجات الحر', '#services', 'heat'], ['الحرائق', '#services', 'fire'], ['الطوارئ الإشعاعية والكيميائية', '#services', 'cbrn'], ['حقيبة الطوارئ المنزلية', '#services', 'kit'], ['الملاجئ ونقاط التجمع', '#services', 'shelters']] },
    { l: 'الطقس والبحر', s: [['حالة الطقس الآن', '#weather'], ['المد والجزر', '#tide-card'], ['خريطة الطقس المباشرة', '#wmap'], ['تحذيرات البر', '#warn-land'], ['تحذيرات البحر', '#warn-sea']] },
    { l: 'مركز المعلومات', s: [['الإحصاءات والمؤشرات', '#services', 'stats'], ['الدراسات والأبحاث', '#services', 'studies'], ['خريطة المخاطر', '#services', 'riskmap'], ['البيانات المفتوحة', '#services', 'opendata']] },
    { l: 'المركز الإعلامي', s: [['الأنشطة والفعاليات', '#activities', 'events'], ['مكتبة الصور', '#activities', 'photos'], ['حملات التوعية', '#activities', 'campaigns'], ['الأرشيف', '#activities', 'archive']] },
    { l: 'بوابة الجمهور', s: [['الإبلاغ عن حادث', '#report'], ['أرقام الطوارئ', '#numbers'], ['الدورات والتدريب', '#services', 'courses'], ['التطوع', '#services', 'volunteer'], ['الوظائف', '#services', 'jobs'], ['اتصل بنا', '#services', 'contact']] }
  ];
  /* o.page: دالة تحوّل معرّف الصفحة إلى رابط · o.home: رابط الصفحة الرئيسية من الصفحات الداخلية · o.current: الصفحة الحالية */
  function buildNav(nav, burger, o = {}) {
    const extra = o.extra || '', home = o.home || '';
    const href = s => (s[2] && o.page) ? o.page(s[2]) : home + s[1];
    nav.innerHTML = menu.map((m, i) => m.s
      ? `<div class="ni ${o.current && m.s.some(s => s[2] === o.current) ? 'cur' : ''}"><button type="button" aria-expanded="false" aria-haspopup="true">${m.l}<i data-i="cd" data-s="15"></i></button><div class="sub" role="menu">${m.s.map(s => `<a role="menuitem" href="${href(s)}" ${s[2] && s[2] === o.current ? 'aria-current="page"' : ''}>${s[0]}${s[3] === 'soon' ? '<em class="soon">قريباً</em>' : ''}</a>`).join('')}</div></div>`
      : `<a class="${i || o.current ? '' : 'on'}" href="${home || m.h}">${m.l}</a>`).join('') + extra;
    const close = () => nav.querySelectorAll('.ni.open').forEach(n => { n.classList.remove('open'); n.firstElementChild.setAttribute('aria-expanded', 'false'); });
    nav.addEventListener('click', e => {
      const b = e.target.closest('.ni>button');
      if (b) { const n = b.parentElement, o = !n.classList.contains('open'); close(); n.classList.toggle('open', o); b.setAttribute('aria-expanded', o); return; }
      if (e.target.closest('a')) { close(); nav.classList.remove('mopen'); burger && burger.setAttribute('aria-expanded', 'false'); if (document.activeElement) document.activeElement.blur(); }
    });
    document.addEventListener('click', e => { if (!nav.contains(e.target) && !(burger && burger.contains(e.target))) { close(); nav.classList.remove('mopen'); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { close(); nav.classList.remove('mopen'); } });
    if (burger) burger.onclick = () => burger.setAttribute('aria-expanded', nav.classList.toggle('mopen'));
  }
  const icon = (n, s = 20) =>
    `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n] || P.info}"/></svg>`;
  const hydrate = (root = document) =>
    root.querySelectorAll('[data-i]').forEach(e => { e.innerHTML = icon(e.dataset.i, e.dataset.s || 20); });

  /* ⚠ أرقام تجريبية — تُراجع وتُعتمد من المركز قبل النشر */
  const numbers = [
    { cat: 'أمن وإنقاذ', icon: 'shield', items: [
      { n: 'الطوارئ الموحّد', d: 'شرطة · إسعاف · إطفاء', t: '112', i: 'shield', main: true },
      { n: 'الدفاع المدني', d: 'الملاجئ والإخلاء وصافرات الإنذار', t: '1804000', i: 'users' },
      { n: 'قوة الإطفاء العام', d: 'الحرائق والإنقاذ', t: '112', i: 'flame' },
      { n: 'خفر السواحل', d: 'الطوارئ والإنقاذ البحري', t: '1880888', i: 'anchor' },
      { n: 'مكافحة المخدرات', d: 'البلاغات السرّية', t: '1884141', i: 'alert' } ] },
    { cat: 'خدمات ومرافق', icon: 'bolt', items: [
      { n: 'الكهرباء والماء', d: 'انقطاع التيار وكسور المياه', t: '152', i: 'bolt' },
      { n: 'بلدية الكويت', d: 'الأشجار الساقطة والمخلفات والمباني الآيلة', t: '139', i: 'building' },
      { n: 'البترول — طوارئ القطاع النفطي', d: 'التسربات وحوادث المنشآت النفطية', t: '160', i: 'drop' },
      { n: 'الأشغال العامة', d: 'تجمّع مياه الأمطار والطرق والصرف', t: '150', i: 'road' } ] },
    { cat: 'الصحة والأسرة', icon: 'heart', items: [
      { n: 'وزارة الصحة', d: 'الاستفسارات والبلاغات الصحية', t: '151', i: 'heart' },
      { n: 'حماية الطفل', d: 'خط نجدة الطفل', t: '147', i: 'users' } ] },
    { cat: 'البيئة والنقل والمستهلك', icon: 'leaf', items: [
      { n: 'الهيئة العامة للبيئة', d: 'التلوث والبلاغات البيئية', t: '157', i: 'leaf' },
      { n: 'الطيران المدني', d: 'استعلامات الرحلات والأرصاد الجوية', t: '161', i: 'plane' },
      { n: 'حماية المستهلك', d: 'وزارة التجارة والصناعة', t: '135', i: 'cart' } ] }
  ];

  /* الأنشطة والفعاليات — من حساب كونا على X (الصور محفوظة في assets/events) */
  const activities = [
    { type: 'زيارة', d: '20', m: 'أكتوبر 2026', at: 'سلطنة عُمان', key: 'oman', n: 4,
      t: 'فريق «أمان» يطّلع على تجربة سلطنة عُمان في إدارة الحالات الطارئة',
      s: 'ضمن جهود تطوير منظومة وطنية متكاملة لإدارة الأزمات.', src: 'https://x.com/kuna_ar/status/2112574601372832077' },
    { type: 'زيارة', d: '10', m: 'سبتمبر 2026', at: 'سويسرا', key: 'swiss', n: 1,
      t: 'فريق «أمان» يزور المركز الوطني لعمليات الطوارئ في سويسرا',
      s: 'التابع للمكتب الاتحادي للحماية المدنية، للاطلاع على منظومة إدارة الأزمات وآليات التنسيق ودعم اتخاذ القرار.', src: 'https://x.com/kuna_ar/status/2097985395547861320' },
    { type: 'اجتماع مرئي', d: '17', m: 'مايو 2026', at: 'مع المملكة الأردنية الهاشمية', key: 'jordan', n: 4,
      t: 'اجتماع مع المركز الوطني للأمن وإدارة الأزمات في الأردن',
      s: 'استعراض آليات العمل والتنسيق وأفضل الممارسات في رفع الجاهزية.', src: 'https://x.com/kuna_ar/status/2055945914057998465' },
    { type: 'اجتماع مرئي', d: '21', m: 'أبريل 2026', at: 'مع دولة الإمارات', key: 'uae', n: 4,
      t: 'اجتماع تنسيقي مع الهيئة الوطنية لإدارة الطوارئ والأزمات في الإمارات',
      s: 'في إطار تعزيز التعاون المشترك وتبادل الخبرات في إدارة الأزمات والطوارئ.', src: 'https://x.com/kuna_ar/status/2046566665429582293' }
  ].map(e => ({ ...e, img: `assets/events/${e.key}-1.jpg`, photos: Array.from({ length: e.n }, (_, i) => `assets/events/${e.key}-${i + 1}.jpg`) }));

  const evCards = (list, full) => list.map(e => `<a class="ev" href="a-page.html?p=events#ev-${e.key}"><span class="ev-cv"><img src="${e.img}" alt="" loading="lazy"><span class="ev-tg">${e.type}</span>${e.n > 1 ? `<span class="ev-n"><i data-i="eye" data-s="13"></i>${e.n} صور</span>` : ''}<span class="ev-dt"><b>${e.d}</b>${e.m}</span></span><span class="ev-bd"><strong>${e.t}</strong>${full ? `<p>${e.s}</p>` : ''}<small><i data-i="pin" data-s="14"></i>${e.at}<span class="ev-src">المصدر: كونا</span></small></span></a>`).join('');

  /* حالة التأهب الوطني والتعميمات الرسمية (بيانات تجريبية) */
  const alerts = {
    levels: ['طبيعي', 'منخفض', 'متوسط', 'مرتفع', 'حرج'], level: 2, updated: 'آخر تحديث 13:20',
    items: [
      { tag: 'تعميم', i: 'info', t: 'تجربة صفارات الإنذار الشهرية', d: 'الاثنين القادم 12:00 ظهراً — لا يتطلب أي إجراء', when: 'منذ ساعتين' },
      { tag: 'تنبيه', i: 'alert', t: 'رفع الجاهزية لموسم الأمطار', d: 'الجهات المعنية في حالة تأهب حتى إشعار آخر', when: 'اليوم 09:00' },
      { tag: 'إرشاد', i: 'book', t: 'جهّز حقيبة الطوارئ المنزلية', d: 'قائمة بما تحتاجه أسرتك لمدة 72 ساعة', when: 'أمس', p: 'kit' }
    ]
  };

  const weather = {
    place: 'مدينة الكويت', updated: 'آخر تحديث 13:20',
    temp: 22, feels: 21, hi: 24, lo: 13, cond: 'غائم جزئياً مع غبار خفيف',
    metrics: [
      { k: 'dust', i: 'dust', l: 'الغبار', v: 'متوسط', s: 'PM10 · 180 ميكروغرام/م³', pct: 55, lvl: 'warn' },
      { k: 'rain', i: 'rain', l: 'المطر', v: '40٪', s: 'متوقع 2–5 ملم مساءً', pct: 40, lvl: 'info' },
      { k: 'wind', i: 'wind', l: 'الرياح', v: '28 كم/س', s: 'شمالية غربية · هبّات 45', pct: 45, lvl: 'warn' },
      { k: 'vis', i: 'eye', l: 'الرؤية الأفقية', v: '4 كم', s: 'تنخفض في المناطق المكشوفة', pct: 40, lvl: 'warn' },
      { k: 'hum', i: 'drop', l: 'الرطوبة', v: '48٪', s: 'نقطة الندى 11°', pct: 48, lvl: 'ok' },
      { k: 'uv', i: 'sun', l: 'الأشعة فوق البنفسجية', v: '5', s: 'متوسط', pct: 45, lvl: 'ok' }
    ],
    sea: { wave: '4–6 أقدام', state: 'مضطرب معتدل', temp: '23°', wind: '18–25 عقدة' },
    tide: { now: 'المد في ارتفاع', next: 'أعلى مد 16:47', ex: [
      { t: '04:12', h: 3.4, hi: true }, { t: '10:38', h: 0.9, hi: false },
      { t: '16:47', h: 3.1, hi: true }, { t: '22:55', h: 1.2, hi: false } ] },
    warnings: {
      land: [
        { lvl: 'orange', tag: 'تحذير', t: 'غبار مثار وانخفاض الرؤية', d: 'تتدنى الرؤية الأفقية إلى أقل من 1000 متر على الطرق المكشوفة والمناطق البرية.', until: 'حتى 18:00 اليوم' },
        { lvl: 'yellow', tag: 'تنبيه', t: 'أمطار رعدية متفرقة مساءً', d: 'احتمال تجمّع المياه في المناطق المنخفضة والأنفاق. تجنّب مجاري السيول.', until: '19:00 – 02:00' } ],
      sea: [
        { lvl: 'red', tag: 'تحذير بحري', t: 'ارتفاع الأمواج لأكثر من 6 أقدام', d: 'يُنصح مرتادو البحر وأصحاب القوارب الصغيرة بعدم الإبحار.', until: 'حتى 06:00 غداً' },
        { lvl: 'yellow', tag: 'تنبيه', t: 'تيارات قوية مع أعلى مد', d: 'تيارات مدّية قوية قرب السواحل والمراسي عند 16:47.', until: '15:30 – 18:00' } ]
    }
  };

  /* أفق مدينة الكويت — رسم أصلي (أبراج الكويت، برج التحرير، الحمراء، قصر السيف) */
  function skyline() {
    let s = 7, back = '', mid = '';
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let x = -10; x < 1610;) { const w = 26 + r() * 46, h = 50 + r() * 120; back += `<rect x="${x.toFixed(0)}" y="${(400 - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}"/>`; x += w + r() * 10; }
    for (let x = 20; x < 1600;) { const w = 34 + r() * 40, h = 90 + r() * 150; if ((x < 180 || x > 420) && (x < 1180 || x > 1300)) mid += `<rect x="${x.toFixed(0)}" y="${(400 - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}"/>`; x += w + 30 + r() * 70; }
    return `<svg viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<g class="sk-b">${back}</g>
<g class="sk-m">${mid}
  <path d="M700 400V150q18-72 52-92v342z"/><path d="M985 400V112l26-62 46 42v308z"/>
  <path d="M860 400V170l40-26v256z"/><path d="M1090 400V140h10V96h24v44h10v260z"/>
</g>
<g class="sk-f">
  <path d="M291 400 298 52h4l7 348z"/><ellipse cx="300" cy="218" rx="46" ry="37"/><ellipse cx="300" cy="128" rx="25" ry="19"/>
  <path d="M213 400l6-262h2l6 262z"/><ellipse cx="220" cy="252" rx="33" ry="29"/>
  <path d="M371 400l5-218h2l5 218z"/>
  <path d="M470 400v-52q52-74 104 0v52z"/><path d="M592 400V236l5-22 5 22v164z"/>
  <path d="M1232 400V118h16v282z"/><path d="M1206 140h68v9h-68zM1213 149h54l-9 30h-36z"/><path d="M1238 118V34h4v84z"/>
  <path d="M1400 400V222h42v178z"/><path d="M1394 222h54l-7-15h-40z"/><path d="M1408 207q13-44 26 0z"/><path d="M1420 176v-26h2v26z"/>
  <rect x="-10" y="392" width="1620" height="10"/>
</g></svg>`;
  }

  /* منحنى المد والجزر لـ 24 ساعة */
  function tideSvg(o = {}) {
    const W = o.w || 640, H = o.h || 190, pt = 34, pb = 44, now = 13.33;
    const ex = [[-1.4, 1.1], [4.2, 3.4], [10.63, 0.9], [16.78, 3.1], [22.92, 1.2], [29, 3.3]];
    const hAt = t => { for (let i = 0; i < ex.length - 1; i++) { const [a, ha] = ex[i], [b, hb] = ex[i + 1]; if (t >= a && t <= b) return ha + (hb - ha) * (1 - Math.cos(Math.PI * (t - a) / (b - a))) / 2; } return 0; };
    const X = t => 8 + t / 24 * (W - 16), Y = h => H - pb - (h / 3.8) * (H - pt - pb);
    let d = ''; for (let t = 0; t <= 24.001; t += 0.25) d += `${t ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(hAt(t)).toFixed(1)}`;
    const base = H - pb + 8, area = `${d}L${X(24)} ${base}L${X(0)} ${base}Z`;
    const lab = weather.tide.ex.map((e, i) => { const [t, h] = ex[i + 1], x = X(t), y = Y(h); return `<circle cx="${x}" cy="${y}" r="4" fill="${o.stroke}"/><text x="${x}" y="${e.hi ? y - 12 : y + 20}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${o.text}">${e.t} · ${e.h}م</text>`; }).join('');
    const ticks = [0, 6, 12, 18, 24].map(t => `<text x="${X(t)}" y="${H - 8}" text-anchor="${t === 0 ? 'start' : t === 24 ? 'end' : 'middle'}" font-size="11" fill="${o.mute}">${String(t).padStart(2, '0')}:00</text>`).join('');
    return `<svg viewBox="0 0 ${W} ${H}" width="100%" direction="ltr" role="img" aria-label="منحنى المد والجزر خلال 24 ساعة">
<defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.stroke}" stop-opacity=".38"/><stop offset="1" stop-color="${o.stroke}" stop-opacity="0"/></linearGradient></defs>
<path d="${area}" fill="url(#tg)"/><path d="${d}" fill="none" stroke="${o.stroke}" stroke-width="2.5" stroke-linecap="round"/>
<line x1="${X(now)}" x2="${X(now)}" y1="${pt - 14}" y2="${base}" stroke="${o.now}" stroke-width="1.5" stroke-dasharray="4 4"/>
<circle cx="${X(now)}" cy="${Y(hAt(now))}" r="6" fill="${o.now}" stroke="${o.bg}" stroke-width="3"/>
<text x="${X(now) + 8}" y="${pt - 4}" font-size="11.5" font-weight="700" fill="${o.now}">الآن</text>${lab}${ticks}</svg>`;
  }

  const emblem = 'assets/emblem-kuwait.svg';
  return { icon, hydrate, menu, buildNav, numbers, activities, evCards, alerts, weather, skyline, tideSvg, emblem };
})();
