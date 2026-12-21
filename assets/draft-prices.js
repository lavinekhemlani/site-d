/* =====================================================================
   LevelUp draft prices. Every page reads this one file.
   Nothing here is final. Change a number here and every page follows.
   ===================================================================== */
window.LU_DRAFT = {

  /* DRAFT INR prices, awaiting Lavine.
     Mini and Short Course: set by Lavine's brief (21 Dec 2026).
     Avi's workshop and course: derived from the HKD draft below at
     purchasing-power level (about INR 6.3 per HKD, the same ratio as
     Mini HK$799 -> INR 4,999 and Short HK$7,800 -> INR 49,999).
     INR has no Stripe links: INR enrolments go to WhatsApp booking. */
  INR: {
    status: 'DRAFT INR prices, awaiting Lavine',
    mini:         { early: 4999,  was: 7999 },
    short:        { early: 49999, was: 79999 },
    avi_workshop: { early: 7499,  was: 9999 },   /* from HK$1,180 / HK$1,580 */
    avi_course:   { early: 49999, was: 79999 }   /* from HK$7,800 / HK$11,700 */
  },

  /* DRAFT, awaiting Lavine.
     Avishek's Hong Kong programme. The course document (AI_Course_Overview_and_Schedule_2027.pdf)
     has no student prices; its only figure is the instructor's pilot rate, which is a cost, not a price.
     Workshop: pitched at the US$100 to 200 "shorter course" band Lavine gave on 12 Dec 2026.
     Course: same tier as the Short Course (US$1,000 early bird, US$1,500 regular).
     No Stripe links yet: enrol goes to WhatsApp booking in every currency. */
  AVI: {
    status: 'DRAFT, awaiting Lavine',
    avi_workshop: {
      early: { USD: 150, HKD: 1180, SGD: 199, AED: 549, GBP: 119, CAD: 209, PHP: 8699 },
      was:   { USD: 200, HKD: 1580, SGD: 269, AED: 739, GBP: 159, CAD: 279, PHP: 11599 }
    },
    avi_course: {
      early: { USD: 1000, HKD: 7800,  SGD: 1349, AED: 3690, GBP: 799,  CAD: 1399, PHP: 57999 },
      was:   { USD: 1500, HKD: 11700, SGD: 1999, AED: 5499, GBP: 1199, CAD: 2099, PHP: 86999 }
    }
  }
};
