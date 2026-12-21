/* =====================================================================
   LevelUp draft prices. Every page reads this one file.
   DRAFT: not final. Change a number here and every page follows.
   ===================================================================== */
window.LU_DRAFT = {

  /* DRAFT INR prices.
     The Hong Kong course is derived from its HKD price at purchasing-power
     level (about INR 6.3 per HKD, the same ratio as Mini HK$799 -> INR 4,999).
     INR has no Stripe links: INR enrolments go to WhatsApp booking. */
  INR: {
    status: 'DRAFT INR prices',
    mini:       { early: 4999,  was: 7999 },
    short:      { early: 49999, was: 79999 },
    avi_course: { early: 49999, was: 49999 }   /* single price, no strike-through */
  },

  /* DRAFT. Build and Launch Your Own AI App, Hong Kong, 4 weeks from Wed 17 Feb 2027.
     Single price, no early-bird strike-through (was = early).
     No Stripe links yet: enrol goes to WhatsApp booking in every currency. */
  AVI: {
    status: 'DRAFT',
    avi_course: {
      early: { USD: 1000, HKD: 7800, SGD: 1349, AED: 3690, GBP: 799, CAD: 1399, PHP: 57999 },
      was:   { USD: 1000, HKD: 7800, SGD: 1349, AED: 3690, GBP: 799, CAD: 1399, PHP: 57999 }
    }
  }
};
