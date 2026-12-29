/* LevelUp site script: nav, reveal, region, currency, WhatsApp links, countdown, sticky bar. */
(function(){
  var $ = function(s){ return document.querySelector(s); }, $$ = function(s){ return document.querySelectorAll(s); };
  var root = document.documentElement;

  /* nav */
  var mb = $('.menu-btn'), dr = $('#drawer'), hdr = $('header');
  if (mb && dr) {
    mb.addEventListener('click', function(){ dr.style.top = hdr.getBoundingClientRect().bottom + 'px'; var o = dr.classList.toggle('open'); mb.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; });
    dr.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ dr.classList.remove('open'); document.body.style.overflow = ''; }); });
  }
  $$('.dd').forEach(function(d){
    var b = d.querySelector('.dd-b');
    b.addEventListener('click', function(e){ e.stopPropagation(); var o = d.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
    document.addEventListener('click', function(e){ if (!d.contains(e.target)) { d.classList.remove('open'); b.setAttribute('aria-expanded', false); } });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') d.classList.remove('open'); });
  });
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin:'0px 0px -6% 0px' }) : null;
  $$('.rv').forEach(function(el){ io ? io.observe(el) : el.classList.add('in'); });

  /* currency: online courses only. The Hong Kong course is always HK$7,800. */
  var P = (window.LU_PRICES || {}).course || { early:{USD:1000}, was:{USD:1500} };
  var HK = ((window.LU_PRICES || {}).hk || {}).HKD || 7800;
  var FMT = { USD:'US$', SGD:'S$', AED:'AED ', GBP:'£', CAD:'C$', PHP:'₱', INR:'₹' };
  function money(c, n){ return FMT[c] + n.toLocaleString('en-US'); }
  var ccy = 'USD';
  try {
    var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    var TZ = { 'Asia/Singapore':'SGD', 'Asia/Dubai':'AED', 'Asia/Manila':'PHP', 'Europe/London':'GBP', 'America/Toronto':'CAD', 'America/Vancouver':'CAD',
               'America/Edmonton':'CAD', 'America/Winnipeg':'CAD', 'America/Halifax':'CAD', 'Asia/Kolkata':'INR', 'Asia/Calcutta':'INR' };
    if (TZ[tz]) ccy = TZ[tz];
    if (root.classList.contains('is-in')) ccy = 'INR';
    if (root.classList.contains('mk-ph')) ccy = 'PHP';
    var st = ''; try { st = (localStorage.getItem('luCcy') || '').toUpperCase(); } catch(e){}
    if (FMT[st]) ccy = st;
    var rg = new URLSearchParams(location.search).get('region') || ''; if (rg === 'us') ccy = 'USD'; if (rg === 'ph') ccy = 'PHP';
    var q = (new URLSearchParams(location.search).get('ccy') || '').toUpperCase(); if (FMT[q]) ccy = q;
    var pg = (root.getAttribute('data-ccy') || '').toUpperCase(); if (FMT[pg]) ccy = pg;
  } catch(e){}
  function setCcy(c){
    ccy = c;
    $$('.ccy-toggle button').forEach(function(b){ b.classList.toggle('on', b.dataset.ccy === c); b.setAttribute('aria-pressed', b.dataset.ccy === c); });
    $$('[data-p="course"]').forEach(function(el){ el.textContent = money(c, P.early[c]); });
    $$('[data-p="course-was"]').forEach(function(el){ el.textContent = money(c, P.was[c]); });
    ['starter','career'].forEach(function(k){ var T = (window.LU_PRICES || {})[k]; if (T) $$('[data-p="' + k + '"]').forEach(function(el){ el.textContent = money(c, T[c]); }); });
    $$('[data-ccy-name]').forEach(function(el){ el.textContent = c; });
    $$('[data-p-fix]').forEach(function(el){ var f = el.getAttribute('data-p-fix'); if (FMT[f]) el.textContent = money(f, (el.getAttribute('data-p-kind') === 'was' ? P.was : P.early)[f]); });
    waLinks();
  }

  /* WhatsApp: every button opens a message that names the course and its price. */
  var WA = 'https://wa.me/16728553515?text=';
  function waText(a){
    var k = a.dataset.wa, co = a.dataset.cohort ? ', ' + a.dataset.cohort + ' cohort' : '';
    var c = FMT[a.dataset.waCcy] ? a.dataset.waCcy : ccy;
    if (k === 'hk') return "Hi LevelUp, I'd like to book Build and launch your own AI app in Hong Kong (in person, starts 2 February) at HK$" + HK.toLocaleString('en-US') + '. Please send me the booking details.';
    var LP = window.LU_PRICES || {}, role = window.luRole ? ' (' + window.luRole + ')' : '';
    if (k === 'zero-4w' && LP.starter) return "Hi LevelUp, I'd like to join the LevelUp × Zero 4-week course" + role + ' at ' + money(c, LP.starter[c]) + '. Please send me the details.';
    if (k === 'zero-3m' && LP.career) return "Hi LevelUp, I'd like to join the LevelUp × Zero 3-month programme" + role + ' at ' + money(c, LP.career[c]) + '. Please send me the details.';
    /* waitlist pages: course, market, plan and price */
    if (k === 'wl') { var pr = a.dataset.price || (a.dataset.waP && LP[a.dataset.waP] ? money(c, LP[a.dataset.waP][c]) : ''); return "Hi LevelUp, please add me to the waitlist for " + a.dataset.course + ' (' + (window.luMkt || 'online') + (a.dataset.plan ? ', ' + a.dataset.plan : '') + (pr ? ', ' + pr : '') + ').'; }
    if (k === 'ask-wl') return "Hi LevelUp, I have a question about " + a.dataset.course + '.';
    if (k === 'automation') return "Hi LevelUp, I'd like to join AI for Automation (4 weeks live online, starts January 2027" + co + ') at ' + money(c, P.early[c]) + '. Please send me the booking details.';
    if (k === 'cyber') return "Hi LevelUp, I'd like to join Cyber (4 weeks live online, starts January 2027) at " + money(c, P.early[c]) + '. Please send me the booking details.';
    if (k === 'ask-cyber') return "Hi LevelUp, I have a question about Cyber.";
    if (k === 'htb') return "Hi LevelUp, please tell me when the next Hack the Bot night is.";
    if (k === 'jobs') return "Hi LevelUp, I'd like to hear about LevelUp Jobs.";
    if (k === 'hire') return "Hi LevelUp, I'm hiring and would like to hear about LevelUp graduates.";
    if (k === 'pick') return "Hi LevelUp, which course fits me?";
    if (k === 'ask-hk') return "Hi LevelUp, I have a question about Build and launch your own AI app in Hong Kong.";
    if (k === 'ask-auto') return "Hi LevelUp, I have a question about AI for Automation.";
    return "Hi LevelUp, I have a question about your courses.";
  }
  function waLinks(){ $$('[data-wa]').forEach(function(a){ a.href = WA + encodeURIComponent(waText(a)); a.target = '_blank'; a.rel = 'noopener'; }); }

  $$('.ccy-toggle button').forEach(function(b){ b.addEventListener('click', function(){ try { localStorage.setItem('luCcy', b.dataset.ccy); } catch(e){} setCcy(b.dataset.ccy); }); });
  setCcy(FMT[ccy] ? ccy : 'USD');
  $$('[data-role]').forEach(function(a){ a.addEventListener('click', function(){ window.luRole = a.dataset.role; waLinks(); }); });

  /* Location picker: country sets the view (Hong Kong in person, India, online) and the currency. Saved, then reload. */
  var LOC = { HK:['🇭🇰','Hong Kong','USD'], SG:['🇸🇬','Singapore','SGD'], AE:['🇦🇪','UAE','AED'], IN:['🇮🇳','India','INR'], PH:['🇵🇭','Philippines','PHP'], GB:['🇬🇧','United Kingdom','GBP'], US:['🇺🇸','United States','USD'], CA:['🇨🇦','Canada','CAD'], XX:['🌐','Elsewhere','USD'] };
  var TZL = { 'Asia/Hong_Kong':'HK', 'Asia/Macau':'HK', 'Asia/Singapore':'SG', 'Asia/Dubai':'AE', 'Asia/Kolkata':'IN', 'Asia/Calcutta':'IN', 'Asia/Manila':'PH', 'Europe/London':'GB', 'America/Toronto':'CA', 'America/Vancouver':'CA', 'America/Edmonton':'CA', 'America/Winnipeg':'CA', 'America/Halifax':'CA' };
  var loc = ''; try { loc = localStorage.getItem('luLoc') || ''; } catch(e){}
  if (!LOC[loc]) { var z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch(e){} loc = TZL[z] || (/^America\//.test(z) ? 'US' : ''); }
  var rq = ''; try { rq = new URLSearchParams(location.search).get('region') || ''; } catch(e){}
  if (rq === 'us') loc = 'US';
  if (root.classList.contains('is-hk')) loc = 'HK'; else if (root.classList.contains('is-in')) loc = 'IN'; else if (root.classList.contains('mk-ph')) loc = 'PH';
  window.luMkt = LOC[loc] && loc !== 'XX' ? LOC[loc][1] : 'online'; waLinks();
  if (LOC[loc]) { $$('[data-loc-flag]').forEach(function(el){ el.textContent = LOC[loc][0]; }); $$('[data-loc-name]').forEach(function(el){ el.textContent = LOC[loc][1]; }); }
  $$('.loc-m button').forEach(function(b){ b.classList.toggle('on', b.dataset.loc === loc); b.addEventListener('click', function(){
    var c = b.dataset.loc; try { localStorage.setItem('luLoc', c); localStorage.setItem('luCcy', LOC[c][2]); localStorage.setItem('lu_region', c === 'HK' ? 'hk' : c === 'IN' ? 'in' : 'online'); } catch(e){}
    var u = new URL(location.href); u.searchParams.delete('region'); u.searchParams.delete('ccy'); location.href = u.toString();
  }); });
  $$('.loc-b').forEach(function(b){ b.addEventListener('click', function(e){ e.stopPropagation(); var o = b.parentNode.classList.toggle('open'); b.setAttribute('aria-expanded', o); }); });
  document.addEventListener('click', function(){ $$('.loc.open').forEach(function(d){ d.classList.remove('open'); }); });

  /* countdown to the Hong Kong course: 2 February 2027, 7:30pm HKT */
  var days = Math.ceil((new Date('2027-02-02T19:30:00+08:00') - new Date()) / 864e5);
  $$('[data-countdown]').forEach(function(el){ el.textContent = days > 1 ? days + ' days to go' : '1 day to go'; if (days < 1 && el.parentNode) el.parentNode.style.display = 'none'; });

  /* sticky bar after the hero */
  var sbar = $('#sbar');
  function onScroll(){ var h = $$('.hx'), top = 0; h.forEach(function(x){ if (x.offsetHeight) top = x.offsetHeight; }); sbar.classList.toggle('on', window.scrollY > (top || 400) - 100); }
  if (sbar) { window.addEventListener('scroll', onScroll, { passive:true }); onScroll(); }
})();
