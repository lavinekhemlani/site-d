/* LevelUp currency switcher for pages without the main page script (Cyber, blog).
   Base prices: keep in step with PRICES in index.html. Draft prices merge in from assets/draft-prices.js.
   Fills every [data-p="mini|mini-was|short|short-was|..."] and [data-save], wires any .ccy-toggle,
   and remembers the visitor's pick across the site (localStorage luCcy). */
(function(){
  var FMT = { USD:'US$', HKD:'HK$', SGD:'S$', AED:'AED ', GBP:'£', CAD:'C$', PHP:'₱', INR:'₹' };
  var PRICES = {
    mini:  { early:{USD:99,HKD:799,SGD:129,AED:369,GBP:79,CAD:139,PHP:5799},          was:{USD:150,HKD:1199,SGD:199,AED:549,GBP:119,CAD:209,PHP:8699} },
    short: { early:{USD:1000,HKD:7800,SGD:1349,AED:3690,GBP:799,CAD:1399,PHP:57999},  was:{USD:1500,HKD:11700,SGD:1999,AED:5499,GBP:1199,CAD:2099,PHP:86999} }
  };
  var D = window.LU_DRAFT || {};
  if (D.AVI && D.AVI.avi_course) PRICES.avi_course = { early:Object.assign({}, D.AVI.avi_course.early), was:Object.assign({}, D.AVI.avi_course.was) };
  if (D.INR) Object.keys(PRICES).forEach(function(k){ if (D.INR[k]) { PRICES[k].early.INR = D.INR[k].early; PRICES[k].was.INR = D.INR[k].was; } });
  var ccy = 'USD', picked = false;
  try {
    var TZ = { 'Asia/Hong_Kong':'HKD', 'Asia/Macau':'HKD', 'Asia/Singapore':'SGD', 'Asia/Dubai':'AED', 'Asia/Manila':'PHP', 'Europe/London':'GBP',
               'America/Toronto':'CAD', 'America/Vancouver':'CAD', 'America/Edmonton':'CAD', 'America/Winnipeg':'CAD', 'America/Halifax':'CAD',
               'Asia/Kolkata':'INR', 'Asia/Calcutta':'INR' };
    var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (TZ[tz]) ccy = TZ[tz];
    if ((navigator.languages || [navigator.language || '']).concat([Intl.DateTimeFormat().resolvedOptions().locale || '']).some(function(l){ return /^en-IN$/i.test(l); })) ccy = 'INR';
    var pg = (document.documentElement.getAttribute('data-ccy') || '').toUpperCase(); if (FMT[pg]) ccy = pg;
    var st = ''; try { st = (localStorage.getItem('luCcy') || '').toUpperCase(); } catch(e){}
    if (FMT[st]) { ccy = st; picked = true; }
    var q = (new URLSearchParams(location.search).get('ccy') || '').toUpperCase(); if (FMT[q]) { ccy = q; picked = true; }
  } catch(e){}
  function money(c, n){ return FMT[c] + n.toLocaleString('en-US'); }
  function set(c){
    ccy = c;
    document.querySelectorAll('.ccy-toggle button').forEach(function(b){ b.classList.toggle('on', b.dataset.ccy === c); });
    Object.keys(PRICES).forEach(function(t){
      var P = PRICES[t], k = (t === 'avi_course' && c === 'USD' && !picked) ? 'HKD' : c;
      if (P.early[k] == null) return;
      document.querySelectorAll('[data-p="' + t + '"]').forEach(function(el){ el.textContent = money(k, P.early[k]); });
      document.querySelectorAll('[data-p="' + t + '-was"]').forEach(function(el){ el.textContent = money(k, P.was[k]); });
      document.querySelectorAll('[data-save="' + t + '"]').forEach(function(el){ el.textContent = 'Early bird · save ' + Math.round((1 - P.early[k] / P.was[k]) * 100) + '%'; });
    });
    var n = document.getElementById('ccyNote');
    if (n) n.textContent = c === 'INR' ? 'Prices shown in INR. Enrol on WhatsApp to pay in rupees.' : 'Prices shown in ' + c + (c === 'USD' ? '.' : ', rounded from USD. You pay in the currency you choose.');
  }
  function init(){
    document.querySelectorAll('.ccy-toggle button').forEach(function(b){ b.addEventListener('click', function(){ picked = true; try { localStorage.setItem('luCcy', b.dataset.ccy); } catch(e){} set(b.dataset.ccy); }); });
    set(ccy);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
