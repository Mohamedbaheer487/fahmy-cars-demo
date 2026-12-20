/* Mohamed Fahmy Cars - car finder + trade-in. Real photos (their showroom, cars on their floor) for each body type; choose new/used,
   cash/installments, add your current car for trade-in, pick a visit time. The team lines up matching cars before you arrive. No prices. */
window.FEATURE = (() => {
 const B = [
  { id: 'suv', img: 'media/g2.jpg', ar: 'SUV / كروس أوفر', en: 'SUV / crossover', dAr: 'للعيلة والمشاوير الطويلة', dEn: 'For family and long trips' },
  { id: 'sedan', img: 'media/g3.jpg', ar: 'سيدان', en: 'Sedan', dAr: 'عملية واقتصادية', dEn: 'Practical and economical' },
  { id: 'lux', img: 'media/v/luxury.jpg', ar: 'فاخرة', en: 'Luxury', dAr: 'راحة وفخامة', dEn: 'Comfort and class' }
 ];
 const st = { body: 'suv', cond: 'new', pay: 'cash', trade: false };
 const L = {
  ar: { kick: 'لاقي عربيتك', title: 'قولنا بتدور على إيه، <em>ونجهزهالك.</em>', sub: 'اختار النوع وطريقة الدفع، ولو عندك عربية للاستبدال ضيفها. فريق المبيعات يجهز العربيات المناسبة قبل ما توصل.', body: 'نوع العربية', cond: 'الحالة', new: 'زيرو', used: 'مستعمل', pay: 'الدفع', cash: 'كاش', inst: 'تقسيط', trade: 'عندي عربية للاستبدال', tMake: 'عربيتك الحالية', tMakePh: 'مثلًا: نيسان صني 2018', tKm: 'العداد (كم)', want: 'موديل في بالك؟ (اختياري)', wantPh: 'مثلًا: توسان', day: 'ميعاد الزيارة', name: 'الاسم', phone: 'واتساب', book: 'احجز معاينة', need: 'اكتب اسمك ورقمك', ok: 'اتحجز! رقم الطلب', wa: 'كمّل على واتساب', days: ['النهارده بالليل', 'بكرة', 'بعد بكرة', 'الجمعة'], sum: 'طلبك', inShow: 'من المعرض' },
  en: { kick: 'Find your car', title: 'Tell us what you want, <em>we line it up.</em>', sub: 'Pick the type and how you want to pay, and add your current car if you want to trade it in. The sales team gets matching cars ready before you arrive.', body: 'Car type', cond: 'Condition', new: 'Brand new', used: 'Certified used', pay: 'Payment', cash: 'Cash', inst: 'Installments', trade: 'I have a car to trade in', tMake: 'Your current car', tMakePh: 'e.g. Nissan Sunny 2018', tKm: 'Mileage (km)', want: 'Model in mind? (optional)', wantPh: 'e.g. Tucson', day: 'Visit', name: 'Name', phone: 'WhatsApp', book: 'Book a viewing', need: 'Add your name and number', ok: 'Booked! Ref.', wa: 'Continue on WhatsApp', days: ['Tonight', 'Tomorrow', 'Day after', 'Friday'], sum: 'Your request', inShow: 'From the showroom' }
 };
 function upd(ctx) {
  const l = L[ctx.lang], b = B.find(x => x.id === st.body);
  ctx.$$('.cf-img').forEach(i => i.classList.toggle('on', i.dataset.b === st.body));
  ctx.$('#cfCap').innerHTML = `<small>${l.inShow}</small><b>${ctx.nm(b)}</b><span>${l[st.cond]} · ${l[st.pay]}${st.trade ? ' · ' + (ctx.lang === 'ar' ? 'استبدال' : 'trade-in') : ''}</span>`;
  ctx.$$('[data-bd]').forEach(x => x.classList.toggle('on', x.dataset.bd === st.body));
  ctx.$$('[data-c]').forEach(x => x.classList.toggle('on', x.dataset.c === st.cond));
  ctx.$$('[data-p]').forEach(x => x.classList.toggle('on', x.dataset.p === st.pay));
  ctx.$('#cfTr').hidden = !st.trade; ctx.$('#cfT').checked = st.trade;
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat cf-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="cf"><div class="cf-stage">${B.map(b => `<img class="cf-img" data-b="${b.id}" src="${b.img}" alt="">`).join('')}<div class="cf-cap" id="cfCap"></div></div>
   <div class="cf-side"><p class="cf-l">${l.body}</p><div class="cf-b">${B.map(b => `<button type="button" data-bd="${b.id}"><img src="${b.img}" alt=""><span><b>${ctx.nm(b)}</b><small>${ctx.lang === 'ar' ? b.dAr : b.dEn}</small></span></button>`).join('')}</div>
    <div class="cf-2"><div><p class="cf-l">${l.cond}</p><div class="cf-seg"><button type="button" data-c="new">${l.new}</button><button type="button" data-c="used">${l.used}</button></div></div>
     <div><p class="cf-l">${l.pay}</p><div class="cf-seg"><button type="button" data-p="cash">${l.cash}</button><button type="button" data-p="inst">${l.inst}</button></div></div></div>
    <label class="cf-chk"><input type="checkbox" id="cfT"><span>${l.trade}</span></label>
    <div class="cf-2" id="cfTr" hidden><label><span>${l.tMake}</span><input id="cfTM" placeholder="${l.tMakePh}"></label><label><span>${l.tKm}</span><input id="cfTK" type="number" inputmode="numeric"></label></div>
    <div class="cf-2"><label><span>${l.want}</span><input id="cfW" placeholder="${l.wantPh}"></label><label><span>${l.day}</span><select id="cfD">${l.days.map((d, i) => `<option value="${i}">${d}</option>`).join('')}</select></label></div>
    <div class="cf-2"><label><span>${l.name}</span><input id="cfN" autocomplete="name"></label><label><span>${l.phone}</span><input id="cfP" dir="ltr" inputmode="tel"></label></div>
    <button type="button" class="btn pri wide" id="cfBook">${l.book}</button><p class="err" id="cfErr" hidden>${l.need}</p><div class="cf-ok" id="cfOk" hidden></div></div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; upd(ctx);
   ctx.$$('[data-bd]').forEach(x => x.onclick = () => { st.body = x.dataset.bd; upd(ctx); });
   ctx.$$('[data-c]').forEach(x => x.onclick = () => { st.cond = x.dataset.c; upd(ctx); });
   ctx.$$('[data-p]').forEach(x => x.onclick = () => { st.pay = x.dataset.p; upd(ctx); });
   $('#cfT').onchange = e => { st.trade = e.target.checked; upd(ctx); };
   $('#cfBook').onclick = () => {
    const l = L[ctx.lang], n = $('#cfN').value.trim(), ph = $('#cfP').value.replace(/\D/g, '');
    if (n.length < 2 || ph.length < 8) { $('#cfErr').hidden = false; return; }
    $('#cfErr').hidden = true;
    const b = B.find(x => x.id === st.body), w = $('#cfW').value.trim(), di = +$('#cfD').value, off = [0, 1, 2, (5 - new Date().getDay() + 7) % 7 || 7][di];
    const tr = st.trade ? ($('#cfTM').value.trim() + ($('#cfTK').value ? ', ' + $('#cfTK').value + ' km' : '')) : '';
    const svc = st.trade ? ['trade', st.cond] : st.pay === 'inst' ? ['finance', st.cond] : [st.cond];
    const it = ctx.DB.add({ name: n, phone: ph, services: svc, date: ctx.DB.off(off), time: di ? '19:00' : '21:00', car: w || b.en, body: st.body === 'lux' ? 'sedan' : st.body, pay: st.pay, trade: tr, status: 'new', source: 'website' });
    $('#cfOk').hidden = false; $('#cfOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`Mohamed Fahmy Cars ${it.id}: looking for ${w || b.en} (${st.cond === 'new' ? 'brand new' : 'used'}, ${st.pay === 'cash' ? 'cash' : 'installments'})${tr ? '. Trade-in: ' + tr : ''}. Visit ${it.date}. ${n}`)}">${l.wa}</a>`;
   };
  }
 };
})();
