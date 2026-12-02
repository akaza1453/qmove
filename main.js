'use strict';
/* QMove web sitesi · sharingan
 * Ayarlar: Paddle hesabı onaylanınca paddleToken ve priceId doldurulur,
 * deneme sürümü yayınlanınca trialUrl doldurulur. Boş kalanlar için
 * düğmeler kendiliğinden Microsoft Store'a yönlenir veya gizlenir. */
const CONFIG = {
  paddleToken: '',            // Paddle > Developer tools > Authentication > client-side token (live_...)
  priceId: '',                // Paddle > Catalog > QMove > fiyat kimliği (pri_...)
  trialUrl: '',               // Deneme kurulum dosyasının adresi (örn. GitHub Releases)
  storeUrl: 'https://apps.microsoft.com/detail/9P8KG0L4B1SC',
  price: 4.99,
  salePrice: 0,               // İndirim yok. İleride indirim yapılırsa fiyat ve bitiş tarihi buraya yazılır.
  saleEnds: ''
};

const T = {
  tr: {
    skip:'İçeriğe geç', nav_home:'Ana sayfa', nav_features:'Özellikler', nav_price:'Fiyat', nav_faq:'SSS',
    h1:'Dosyalarını hızlı taşı, her baytını doğrula.',
    lead:"QMove, Windows'ta dosya ve klasörlerini paralel kopyalar, sonra her dosyayı asıl dosyayla karşılaştırır. Bozuk ya da yarım kopya geride kalmaz.",
    price_once:'Tek seferlik ödeme, ömür boyu lisans',
    price_sale:'Açılış indirimi {date} tarihine kadar. Sonra {price}. Tek seferlik ödeme.',
    cta_buy_jump:'Satın al', cta_buy:'Satın al', cta_store:"Microsoft Store'dan al", cta_trial:'14 gün ücretsiz dene',
    req:"Windows 10 ve 11 için. İnternet bağlantısı istemez, veri toplamaz.",
    ro_copied:'Kopyalandı', ro_ok:'✓ doğrulandı',
    f_title:"Windows'un kopyalama penceresinden fazlası",
    f_intro:'Büyük videolardan binlerce küçük dosyaya, yedeklerden fotoğraf arşivlerine kadar her aktarımı tek pencereden yönetirsin.',
    f1_t:'Paralel ve hızlı', f1_p:'Birden çok dosyayı aynı anda kopyalar. İlk açılışta işlemcini ve diskini ölçüp en uygun ayarı kendisi seçer.',
    f2_t:'Bayt bayt doğrulama', f2_p:'Kopyalanan her dosya yeniden okunur ve asıl dosyayla karşılaştırılır. Bozuk disk ya da yarım kopya hemen fark edilir.',
    f3_t:'Güvenli taşıma', f3_p:'Taşırken kaynak dosya, ancak kopyası yazılıp doğrulandıktan sonra silinir. Aynı adlı dosyaların üzerine asla yazılmaz.',
    f4_t:'Duraklat ve sürdür', f4_p:'Süren aktarımı istediğin an durdur, sonra kaldığı yerden devam et. İptal edersen yarım dosya geride kalmaz.',
    f5_t:'Yerel ağda şifreli aktarım', f5_p:'Aynı ağdaki bilgisayarlara ve telefonlara uçtan uca şifreli dosya gönder. Cihazlar eşleştirme koduyla onaylanır. Bu özellik yalnızca sen açarsan çalışır.',
    f6_t:'Telefonla çalışır', f6_p:'USB ile bağlı Android telefonun klasörlerini kaynak ya da hedef seç. Telefonu QR kodla QMove Mobile uygulamasına eşleştir.',
    v_title:'Dört görünüm, dokuz tema, on iki dil', v_intro:'Sade bir pencere de isteyebilirsin, aktarımı canlı izlemek de.',
    v1_t:'Sürükle-bırak', v1_p:'Tek büyük bırakma alanı. Dosyaları at, gerisini QMove halleder.',
    v2_t:'Panel', v2_p:'Kaynak ve hedef yan yana, klasörler arasında hızlı gezinme.',
    v3_t:'Karadelik', v3_p:'Dosyalar kara deliğe akar, ilerlemeyi canlı izlersin.',
    v4_t:'Uçan daire', v4_p:'Bir uçan daire dosyaları kaynaktan hedefe taşır.',
    shapes:'Animasyonlu görünümlerde beş şekilden birini seçebilirsin: kara delik, halkalı gezegen, uzay istasyonu, kristal ya da su damlası. Koyu, açık, yüksek karşıtlık, orman, okyanus, gün batımı ve daha fazla tema var. Arayüz 12 dilde gelir.',
    p_title:'Bir kez öde, hep kullan',
    inc1:'Tüm özellikler, sınırsız aktarım', inc2:'Bu sürümün tüm güncellemeleri ücretsiz', inc3:'Kişisel kullanım için 2 bilgisayar', inc4:'30 gün içinde koşulsuz para iadesi',
    buy_note_paddle:'Ödeme, satıcı kaydı olarak Paddle.com üzerinden alınır. Vergiler fiyata eklenebilir.',
    buy_note_store:"Siteden satış çok yakında açılıyor. Şimdilik QMove'u Microsoft Store'dan alabilirsin.",
    buy_err:"Ödeme penceresi açılamadı. İnternet bağlantını kontrol edip tekrar dene ya da Microsoft Store'dan al.",
    w1_t:"Microsoft Store'dan da alabilirsin", w1_p:"QMove Microsoft Store'da da satılıyor. Store'dan alırsan lisans Microsoft hesabına bağlanır ve güncellemeler otomatik gelir.", w1_a:'Store sayfasını aç',
    w2_t:'Lisans anahtarı e-postana gelir', w2_p:'Siteden aldığında lisans anahtarın e-postana gönderilir. Uygulamada Ayarlar bölümüne yapıştırman yeterli. Anahtar bilgisayarında, internete bağlanmadan doğrulanır.',
    q_title:'Sık sorulan sorular',
    q1:'Deneme sürümünde neler kısıtlı?', a1:'Hiçbir şey. 14 gün boyunca tüm özellikleri kullanırsın. Süre bitince aktarım başlatmak için lisans gerekir.',
    q2:"Windows'un kendi kopyalamasından farkı ne?", a2:'QMove birden çok dosyayı aynı anda kopyalar, her dosyayı kopyadan sonra doğrular, duraklatıp sürdürmene izin verir ve aynı adlı dosyaların üzerine yazmaz.',
    q3:'Dosyalarım bir yere gönderiliyor mu?', a3:'Hayır. QMove veri toplamaz ve internete bağlanmaz. Yerel ağ özelliği yalnızca senin onayladığın cihazlarla, şifreli çalışır.',
    q4:'Lisansımı başka bilgisayara taşıyabilir miyim?', a4:'Evet. Bir lisans kişisel kullanım için 2 bilgisayarda geçerlidir. Bilgisayar değiştirirsen anahtarını yenisine girmen yeterli.',
    q5:'İade alabilir miyim?', a5:'Evet. Satın aldıktan sonraki 30 gün içinde sebep belirtmeden iade isteyebilirsin. Ayrıntılar iade politikasında.',
    q6:'Hangi Windows sürümlerinde çalışır?', a6:'Windows 10 ve Windows 11 (64 bit). En az 4 GB bellek önerilir.',
    l_priv:'Gizlilik politikası', l_terms:'Kullanım koşulları', l_refund:'İade politikası', l_contact:'İletişim',
    lang_btn:'EN', lang_label:'Switch to English',
    title:'QMove · Hızlı ve doğrulamalı dosya kopyalama'
  },
  en: {
    skip:'Skip to content', nav_home:'Home', nav_features:'Features', nav_price:'Pricing', nav_faq:'FAQ',
    h1:'Move your files fast. Verify every byte.',
    lead:'QMove copies files and folders on Windows in parallel, then compares each copy with the original. No corrupt or half-finished copies left behind.',
    price_once:'One-time payment, lifetime licence',
    price_sale:'Launch price until {date}. Then {price}. One-time payment.',
    cta_buy_jump:'Buy now', cta_buy:'Buy now', cta_store:'Get it on Microsoft Store', cta_trial:'Try free for 14 days',
    req:'For Windows 10 and 11. Needs no internet connection and collects no data.',
    ro_copied:'Copied', ro_ok:'✓ verified',
    f_title:"More than Windows' copy dialog",
    f_intro:'From huge videos to thousands of tiny files, backups to photo archives, you manage every transfer from one window.',
    f1_t:'Parallel and fast', f1_p:'Copies several files at once. On first launch it measures your processor and disk and picks the best settings for you.',
    f2_t:'Byte-by-byte verification', f2_p:'Each copied file is read back and compared with the original, so a failing disk or an unfinished copy is caught right away.',
    f3_t:'Safe move', f3_p:'When moving, the source file is deleted only after its copy has been written and verified. Files with the same name are never overwritten.',
    f4_t:'Pause and resume', f4_p:'Pause a running transfer at any moment and continue where it left off. Cancelling never leaves half-written files.',
    f5_t:'Encrypted local network transfer', f5_p:'Send files end-to-end encrypted to computers and phones on the same network. Devices are approved with a pairing code. This only runs if you turn it on.',
    f6_t:'Works with your phone', f6_p:'Pick folders on a USB-connected Android phone as source or destination. Pair your phone with the QMove Mobile app using a QR code.',
    v_title:'Four views, nine themes, twelve languages', v_intro:'Keep it to a plain window, or watch the transfer happen live.',
    v1_t:'Drag and drop', v1_p:'One big drop zone. Drop your files and QMove does the rest.',
    v2_t:'Panel', v2_p:'Source and destination side by side, with quick folder browsing.',
    v3_t:'Black hole', v3_p:'Files flow into a black hole while you watch progress live.',
    v4_t:'Flying saucer', v4_p:'A flying saucer carries files from source to destination.',
    shapes:'Animated views offer five shapes: black hole, ringed planet, space station, crystal or water drop. Themes include dark, light, high contrast, forest, ocean, sunset and more. The interface comes in 12 languages.',
    p_title:'Pay once, keep it',
    inc1:'Every feature, unlimited transfers', inc2:'All updates for this version included', inc3:'2 computers for personal use', inc4:'30-day no-questions-asked refund',
    buy_note_paddle:'Payment is handled by Paddle.com as merchant of record. Taxes may be added at checkout.',
    buy_note_store:'Buying from this site opens soon. For now you can get QMove on Microsoft Store.',
    buy_err:'The checkout could not open. Check your internet connection and try again, or get QMove on Microsoft Store.',
    w1_t:'Also on Microsoft Store', w1_p:'QMove is also sold on Microsoft Store. A Store purchase is tied to your Microsoft account and updates arrive automatically.', w1_a:'Open the Store page',
    w2_t:'Your licence key arrives by email', w2_p:'When you buy here, your licence key is emailed to you. Paste it into Settings in the app. The key is checked on your computer, without going online.',
    q_title:'Frequently asked questions',
    q1:'What is limited in the trial?', a1:'Nothing. You get every feature for 14 days. After that, starting a transfer needs a licence.',
    q2:"How is it different from Windows' own copy?", a2:'QMove copies several files at once, verifies each file after copying, lets you pause and resume, and never overwrites files with the same name.',
    q3:'Are my files sent anywhere?', a3:'No. QMove collects no data and does not connect to the internet. The local network feature only works, encrypted, with devices you approve.',
    q4:'Can I move my licence to another computer?', a4:'Yes. One licence covers 2 computers for personal use. If you change computers, just enter your key on the new one.',
    q5:'Can I get a refund?', a5:'Yes. You can ask for a refund within 30 days of purchase, no reason needed. See the refund policy for details.',
    q6:'Which Windows versions does it run on?', a6:'Windows 10 and Windows 11 (64-bit). At least 4 GB of memory is recommended.',
    l_priv:'Privacy policy', l_terms:'Terms of use', l_refund:'Refund policy', l_contact:'Contact',
    lang_btn:'TR', lang_label:"Türkçeye geç",
    title:'QMove · Fast, verified file copying'
  }
};

function store(k, v){ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k, v); }catch(e){ return null; } }

let lang = store('qm_lang') || ((navigator.language||'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en');
const isHome = !!document.getElementById('bh');

function fmtMoney(n){ return lang==='tr' ? n.toFixed(2).replace('.', ',') + ' $' : '$' + n.toFixed(2); }
function fmtDate(iso){
  // Bitiş anını Türkiye saatine göre göster (bitiş 1 Ocak 02:00 TR; son gün 31 Aralık gösterilir)
  const d = new Date(new Date(iso).getTime() - 3*3600000);
  return d.toLocaleDateString(lang==='tr' ? 'tr-TR' : 'en-US', {day:'numeric', month:'long', year:'numeric', timeZone:'Europe/Istanbul'});
}
function onSale(){ return !!(CONFIG.salePrice && CONFIG.saleEnds) && Date.now() < Date.parse(CONFIG.saleEnds); }
function paddleReady(){ return !!(CONFIG.paddleToken && CONFIG.priceId); }

function applyLang(){
  const t = T[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if(t[k] !== undefined) el.textContent = t[k]; });
  const lb = document.getElementById('langBtn');
  if(lb){ lb.textContent = t.lang_btn; lb.setAttribute('aria-label', t.lang_label); }
  if(isHome){ document.title = t.title; renderPrices(); renderButtons(); }
  document.querySelectorAll('[data-lang-section]').forEach(s => { s.hidden = s.dataset.langSection !== lang; });
}

function renderPrices(){
  const t = T[lang], sale = onSale();
  document.querySelectorAll('[data-price]').forEach(box => {
    box.querySelector('[data-price-now]').textContent = fmtMoney(sale ? CONFIG.salePrice : CONFIG.price);
    const old = box.querySelector('[data-price-old]');
    old.hidden = !sale; old.textContent = fmtMoney(CONFIG.price);
    box.querySelector('[data-price-note]').textContent = sale
      ? t.price_sale.replace('{date}', fmtDate(CONFIG.saleEnds)).replace('{price}', fmtMoney(CONFIG.price))
      : t.price_once;
  });
}

function renderButtons(){
  const t = T[lang];
  const buy = document.getElementById('buyBtn'), note = document.getElementById('buyNote');
  if(buy){ buy.textContent = paddleReady() ? t.cta_buy : t.cta_store; }
  if(note){ note.textContent = paddleReady() ? t.buy_note_paddle : t.buy_note_store; }
  document.querySelectorAll('[data-trial]').forEach(a => {
    if(CONFIG.trialUrl){ a.hidden = false; a.href = CONFIG.trialUrl; } else { a.hidden = true; }
  });
  document.querySelectorAll('[data-paddle-only]').forEach(el => { el.hidden = !paddleReady(); });
  document.querySelectorAll('[data-trial-only]').forEach(el => { el.hidden = !CONFIG.trialUrl; });
}

let paddleLoad = null;
function loadPaddle(){
  if(paddleLoad) return paddleLoad;
  paddleLoad = new Promise((ok, fail) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
    s.onload = () => { try{ window.Paddle.Initialize({ token: CONFIG.paddleToken }); ok(window.Paddle); }catch(e){ fail(e); } };
    s.onerror = () => { paddleLoad = null; fail(new Error('load')); };
    document.head.appendChild(s);
  });
  return paddleLoad;
}

let busy = false;
async function onBuy(){
  if(!paddleReady()){ window.location.href = CONFIG.storeUrl; return; }
  if(busy) return;            // hızlı çift tıklamada ikinci pencere açılmasın
  busy = true;
  const btn = document.getElementById('buyBtn');
  btn.setAttribute('aria-busy', 'true');
  try{
    const P = await loadPaddle();
    P.Checkout.open({ items:[{ priceId: CONFIG.priceId, quantity:1 }], settings:{ locale: lang } });
  }catch(e){
    const note = document.getElementById('buyNote');
    if(note){ note.textContent = T[lang].buy_err; note.setAttribute('role', 'alert'); }
  }finally{
    busy = false; btn.removeAttribute('aria-busy');
  }
}

/* Kara delik: dosyalar spiral çizerek içeri akar, her biri doğrulanıp sayaç artar */
function blackHole(){
  const cv = document.getElementById('bh'); if(!cv) return;
  const ctx = cv.getContext('2d'); if(!ctx) return;
  const W = cv.width, C = W/2;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const exts = ['.mp4','.jpg','.pdf','.zip','.docx','.png','.mkv','.psd','.mp3','.xlsx'];
  const stars = Array.from({length:140}, () => ({x:Math.random()*W, y:Math.random()*W, r:Math.random()*1.6+.3, a:Math.random()*.7+.2}));
  const countEl = document.getElementById('count');
  let count = 1284, flash = 0;
  const mk = (phase) => ({ ang: Math.random()*Math.PI*2, rad: 430 + Math.random()*60, ext: exts[Math.random()*exts.length|0], spd: .0045 + Math.random()*.002, phase });
  const files = Array.from({length:9}, (_, i) => { const f = mk(); f.rad = 170 + i*32; return f; });
  const nf = new Intl.NumberFormat(lang==='tr' ? 'tr-TR' : 'en-US');
  countEl.textContent = nf.format(count);

  function draw(dt){
    ctx.clearRect(0,0,W,W);
    ctx.fillStyle = '#0E1230'; ctx.fillRect(0,0,W,W);
    for(const s of stars){ ctx.globalAlpha = s.a; ctx.fillStyle = '#DCE2FF'; ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,7); ctx.fill(); }
    ctx.globalAlpha = 1;
    // Toplanma diski (arka yarı)
    ctx.save(); ctx.translate(C,C); ctx.rotate(-.32); ctx.scale(1,.32);
    const g = ctx.createRadialGradient(0,0,90,0,0,330);
    g.addColorStop(0,'rgba(255,214,140,0)'); g.addColorStop(.32,'rgba(255,196,99,.95)'); g.addColorStop(.55,'rgba(240,166,58,.55)'); g.addColorStop(1,'rgba(91,69,201,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0,0,330,Math.PI,2*Math.PI); ctx.fill(); ctx.restore();
    // Dosyalar
    for(const f of files){
      if(!reduce){
        f.ang += (f.spd * (520 / Math.max(f.rad, 60))) * dt;
        f.rad -= (.55 + (480 - f.rad) * .004) * dt;
      }
      const x = C + Math.cos(f.ang)*f.rad, y = C + Math.sin(f.ang)*f.rad*.55;
      const s = Math.max(.15, Math.min(1, (f.rad-90)/300));
      ctx.save(); ctx.translate(x,y); ctx.rotate(f.ang*.5); ctx.scale(s,s); ctx.globalAlpha = Math.min(1, s*1.4);
      ctx.fillStyle = '#ECEEF6'; roundRect(ctx,-38,-46,76,92,10); ctx.fill();
      ctx.fillStyle = '#5B45C9'; roundRect(ctx,-38,-46,76,24,10); ctx.fill(); ctx.fillRect(-38,-30,76,8);
      ctx.fillStyle = '#161C3A'; ctx.font = '600 20px Onest, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(f.ext,0,18);
      ctx.restore();
      if(f.rad < 95){ Object.assign(f, mk()); count++; flash = 1; countEl.textContent = nf.format(count); }
    }
    // Olay ufku
    ctx.globalAlpha = 1;
    const h = ctx.createRadialGradient(C,C,60,C,C,135);
    h.addColorStop(0,'#000'); h.addColorStop(.7,'#000'); h.addColorStop(.86,'rgba(255,200,110,.9)'); h.addColorStop(1,'rgba(240,166,58,0)');
    ctx.fillStyle = h; ctx.beginPath(); ctx.arc(C,C,135,0,7); ctx.fill();
    // Doğrulama halkası
    if(flash > 0){ ctx.strokeStyle = `rgba(111,215,162,${flash})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(C,C,140 + (1-flash)*60,0,7); ctx.stroke(); flash -= .03*dt; }
    // Toplanma diski (ön yarı)
    ctx.save(); ctx.translate(C,C); ctx.rotate(-.32); ctx.scale(1,.32);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0,0,330,0,Math.PI); ctx.fill(); ctx.restore();
  }
  function roundRect(c,x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }

  if(reduce){ draw(0); return; }
  let last = performance.now(), visible = true;
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(cv);
  (function loop(now){
    const dt = Math.min(3, (now - last) / 16.67); last = now;
    if(visible && !document.hidden) draw(dt);
    requestAnimationFrame(loop);
  })(last);
}

document.addEventListener('DOMContentLoaded', () => {
  applyLang();
  const lb = document.getElementById('langBtn');
  if(lb) lb.addEventListener('click', () => { lang = lang==='tr' ? 'en' : 'tr'; store('qm_lang', lang); applyLang(); });
  const buy = document.getElementById('buyBtn');
  if(buy) buy.addEventListener('click', onBuy);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(blackHole); else blackHole();
});
