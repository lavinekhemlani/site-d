/* Blog and standalone pages: show AI for Automation's price in the visitor's currency. Prices live in assets/prices.js. */
(function(){
  var P = (window.LU_PRICES || {}).course; if (!P) return;
  var FMT = { USD:'US$', SGD:'S$', AED:'AED ', GBP:'£', CAD:'C$', PHP:'₱', INR:'₹' }, ccy = 'USD';
  try {
    var TZ = { 'Asia/Singapore':'SGD', 'Asia/Dubai':'AED', 'Asia/Manila':'PHP', 'Europe/London':'GBP', 'America/Toronto':'CAD', 'America/Vancouver':'CAD',
               'America/Edmonton':'CAD', 'America/Winnipeg':'CAD', 'America/Halifax':'CAD', 'Asia/Kolkata':'INR', 'Asia/Calcutta':'INR' };
    var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; if (TZ[tz]) ccy = TZ[tz];
    var st = ''; try { st = (localStorage.getItem('luCcy') || '').toUpperCase(); } catch(e){} if (FMT[st]) ccy = st;
    var q = (new URLSearchParams(location.search).get('ccy') || '').toUpperCase(); if (FMT[q]) ccy = q;
  } catch(e){}
  function money(c, n){ return FMT[c] + n.toLocaleString('en-US'); }
  function set(){
    document.querySelectorAll('[data-p="course"]').forEach(function(el){ el.textContent = money(ccy, P.early[ccy]); });
    document.querySelectorAll('[data-p="course-was"]').forEach(function(el){ el.textContent = money(ccy, P.was[ccy]); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', set); else set();
})();
