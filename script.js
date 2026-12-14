(function () {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = reducedMotionQuery.matches;

  /* ========================================================================
     0. MULTILINGUAL SYSTEM (ENGLISH DEFAULT / GUJARATI UNICODE)
     ======================================================================== */
  let currentLang = 'en';

  const translations = {
    en: {
      docTitle: 'Shweta Lakhmani & Mohit Ramani — Wedding Invitation',
      envelopeDialogAria: 'Wedding Invitation Seal',
      blessing: 'Shree Ganeshaya Namah',
      coupleFullNames: 'Shweta Lakhmani & Mohit Ramani',
      sealInitials: 'S&M',
      sealAria: 'Open wedding invitation sealed with S&M',
      envelopeHint: 'Tap the wax seal or press Enter to open the invitation',
      heroSubtitle: 'Wedding Invitation',
      brideName: 'Shweta Lakhmani',
      heroAmp: '&',
      groomName: 'Mohit Ramani',
      mainDateTime: '11 February 2027, 12:15 PM IST',
      saveTheDate: 'Save the Date',
      scrollHint: 'Scroll to Explore',
      coupleEyebrow: 'With Blessings & Joy',
      coupleTitle: 'The Bride & The Groom',
      roleBride: 'The Bride',
      roleGroom: 'The Groom',
      bridePortraitAlt: 'Solo portrait of Bride Shweta Lakhmani',
      groomPortraitAlt: 'Solo portrait of Groom Mohit Ramani',
      cdEyebrow: 'Counting Every Moment',
      cdTitle: 'Until the Wedding Celebration',
      cdDays: 'Days',
      cdHours: 'Hours',
      cdMins: 'Minutes',
      cdSecs: 'Seconds',
      justMarried: 'Just Married',
      venueEyebrow: 'Where We Gather',
      venueTitle: 'Venue & Details',
      labelDate: 'Date',
      venueDate: '11 February 2027',
      labelTime: 'Time',
      venueTime: '12:15 PM IST',
      labelVenue: 'Venue',
      venueName: 'Kishan Farm & Partyplot',
      venueAddress: 'Near EDI & Sardar Patel Ring Road Circle, Bhat, GIDC Bhat, Bhat, Ahmedabad / Gandhinagar, Gujarat 382428',
      addCalendar: 'Add to Calendar (.ics)',
      getDirections: 'Get Directions',
      getDirectionsArrow: 'Get Directions →',
      mapAria: 'Open Kishan Farm & Partyplot in Google Maps',
      mapRingRoad: 'S.P. Ring Road Circle',
      mapArea: 'Bhat / GIDC Bhat',
      mapCaption: 'Kishan Farm & Partyplot — Bhat, Ahmedabad / Gandhinagar',
      mapOpen: 'Open in Google Maps →',
      eventsEyebrow: 'Sacred Ceremonies',
      eventsTitle: 'Wedding Functions',
      day1Panchang: 'Vikram Samvat 2083 • Maha Sud – 4 • Wednesday, 10th February 2027',
      metaDate: 'Date:',
      metaDay: 'Day:',
      metaVenue: 'Venue:',
      ev1Num: '1', ev1Name: 'Ganesh Pujan', ev1Time: '7:30 AM', ev1Date: '10 Feb 2027', ev1Day: 'Wednesday',
      ev2Num: '2', ev2Name: 'Mandap Murat', ev2Time: '8:00 AM', ev2Date: '10 Feb 2027', ev2Day: 'Wednesday',
      ev3Num: '3', ev3Name: 'Mameru', ev3Time: '10:00 AM', ev3Date: '10 Feb 2027', ev3Day: 'Wednesday',
      mameruQuote: '“The most beautiful gift in any relationship is the love of Mameru… The Mokani family will grace this occasion with their heartfelt Mameru.”',
      mameruName1: 'Shri Naranbhai Pragjibhai Mokani (Nana)',
      mameruName2: 'Shri Vinodbhai Naranbhai Mokani (Mama)',
      mameruName3: 'Shri Ketanbhai Naranbhai Mokani (Mama)',
      mameruName4: 'Shri Ashokbhai Dharmshibhai Golaniya (Masa)',
      ev4Num: '4', ev4Name: 'Haldi Ceremony', ev4Time: '4:00 PM', ev4Date: '10 Feb 2027', ev4Day: 'Wednesday',
      haldiQuote: '“The glow of Haldi, the love of family, and the joyful blessings of our beloved Fai Ba come together in a beautiful celebration…”',
      haldiHost: 'Fai Ba Nitaben Ashokbhai Ranpara – Shubham Ranpara',
      ev5Num: '5', ev5Name: 'Ras Garba', ev5Time: '9:00 PM', ev5Date: '10 Feb 2027', ev5Day: 'Wednesday',
      wedMantra: 'With the divine blessings of Lord Ganesha,',
      wedTitle: 'WEDDING CEREMONY',
      wedBrideParents: 'The beloved daughter of Shobhnaben and Shri Hiteshbhai Devjibhai Lakhmani',
      wedBrideFirst: 'Shweta',
      wedWith: 'With',
      wedGroomParents: 'The beloved son of Kailashben and Shri Nitinbhai Hirabhai Ramani',
      wedGroomFirst: 'Mohit',
      wedSamvat: 'Vikram Samvat 2083',
      wedTithi: 'Maha Sud – 5',
      wedDayLine: 'On the auspicious day of Thursday, 11th February 2027',
      wedProse1: 'Amidst the melodious notes of the Shehnai and in the sacred presence of Agnidev, the couple shall take the seven sacred steps and solemnize their marriage during the auspicious Mangal Choghadiya.',
      wedProse2: 'We cordially invite you to grace the wedding of our beloved daughter, bless the newlyweds with your love and blessings, and become a cherished part of our joyous celebration.',
      wedCardTitle: 'Wedding Ceremony',
      wedCardTimeBadge: '12:15 PM',
      wedDetailDateLabel: 'Date:',
      wedDetailDateVal: 'Thursday, 11 February 2027',
      wedDetailTimeLabel: 'Time:',
      wedDetailTimeVal: '12:15 PM',
      wedDetailCeremonyLabel: 'Ceremony:',
      wedDetailCeremonyVal: 'Hast Melap / Wedding Ceremony',
      albumEyebrow: 'Cherished Memories',
      albumTitle: 'Moments Together',
      openPhoto1: 'Open photo 1 of 5 in lightbox',
      openPhoto2: 'Open photo 2 of 5 in lightbox',
      openPhoto3: 'Open photo 3 of 5 in lightbox',
      openPhoto4: 'Open photo 4 of 5 in lightbox',
      openPhoto5: 'Open photo 5 of 5 in lightbox',
      photo1Alt: 'Shweta Lakhmani in coral lehenga and Mohit Ramani in navy bandhgala smiling at each other',
      photo2Alt: 'Shweta Lakhmani and Mohit Ramani walking arm in arm beneath pink bougainvillea',
      photo3Alt: 'Close-up portrait of Shweta Lakhmani smiling with Mohit Ramani beside her',
      photo4Alt: 'Black and white portrait of Mohit Ramani and Shweta Lakhmani embracing',
      photo5Alt: 'Mohit Ramani and Shweta Lakhmani touching foreheads and holding hands outdoors',
      footerCoupleAlt: 'Shweta Lakhmani and Mohit Ramani together',
      footerDateVenue: '11 February 2027, 12:15 PM IST • Kishan Farm & Partyplot',
      footerLoveHeading: 'With Love & Blessings,',
      footerMale1: 'Shri Devjibhai Makanbhai Lakhmani',
      footerMale2: 'Shri Hiteshbhai Devjibhai Lakhmani',
      footerMale3: 'Shri Rakeshbhai Devjibhai Lakhmani',
      footerMale4: 'Shri Priyesh Hiteshbhai Lakhmani',
      footerMale5: 'Shri Kushal Rakeshbhai Lakhmani',
      footerFemale1: 'Prabhaben Devjibhai Lakhmani',
      footerFemale2: 'Shobhnaben Hiteshbhai Lakhmani',
      footerFemale3: 'Kiranben Rakeshbhai Lakhmani',
      footerFemale4: 'Shruti Rakeshbhai Lakhmani',
      footerRsvp: 'RSVP on WhatsApp: +91 98792 17727(Hiteshbhai)',
      waText: 'Hi, I will attend the wedding of Shweta Lakhmani and Mohit Ramani.',
      releaseLantern: 'Release a Wish Lantern',
      lightboxAria: 'Couple photo viewer',
      lightboxCloseAria: 'Close photo viewer',
      lightboxPrevAria: 'Previous photo',
      lightboxNextAria: 'Next photo'
    },
    gu: {
      docTitle: 'શ્વેતા લખમાણી અને મોહિત રામાણી — શુભ લગ્ન આમંત્રણ',
      envelopeDialogAria: 'લગ્ન આમંત્રણ મુદ્રા',
      blessing: 'શ્રી ગણેશાય નમઃ',
      coupleFullNames: 'શ્વેતા લખમાણી અને મોહિત રામાણી',
      sealInitials: 'શ્વે · મો',
      sealAria: 'શ્વે · મો મુદ્રા ખોલીને શુભ લગ્ન આમંત્રણ જુઓ',
      envelopeHint: 'આમંત્રણ ખોલવા માટે મુદ્રા પર ટૅપ કરો અથવા Enter દબાવો',
      heroSubtitle: 'સહર્ષ શુભ લગ્ન નિમંત્રણ',
      brideName: 'શ્વેતા લખમાણી',
      heroAmp: 'અને',
      groomName: 'મોહિત રામાણી',
      mainDateTime: '૧૧ ફેબ્રુઆરી ૨૦૨૭, બપોરે ૧૨:૧૫ કલાકે (IST)',
      saveTheDate: 'તારીખ સાચવો',
      scrollHint: 'આગળ જોવા માટે નીચે સ્ક્રોલ કરો',
      coupleEyebrow: 'સ્નેહ અને વડીલોના આશીર્વાદ સહ',
      coupleTitle: 'સૌ. કાં. વધૂ અને ચિ. વરરાજા',
      roleBride: 'વધૂ',
      roleGroom: 'વરરાજા',
      bridePortraitAlt: 'વધૂ શ્વેતા લખમાણીનું એકલ છબીચિત્ર',
      groomPortraitAlt: 'વરરાજા મોહિત રામાણીનું એકલ છબીચિત્ર',
      cdEyebrow: 'દરેક પળની મંગલ પ્રતીક્ષા',
      cdTitle: 'શુભ લગ્નોત્સવની ઘડીઓ',
      cdDays: 'દિવસ',
      cdHours: 'કલાક',
      cdMins: 'મિનિટ',
      cdSecs: 'સેકન્ડ',
      justMarried: 'શુભ પરિણય સંપન્ન',
      venueEyebrow: 'માંગલિક સ્થળ',
      venueTitle: 'શુભ સ્થળ અને વિગતો',
      labelDate: 'તારીખ',
      venueDate: '૧૧ ફેબ્રુઆરી ૨૦૨૭',
      labelTime: 'સમય',
      venueTime: 'બપોરે ૧૨:૧૫ કલાકે (IST)',
      labelVenue: 'સ્થળ',
      venueName: 'કિશન ફાર્મ એન્ડ પાર્ટીપ્લોટ',
      venueAddress: 'ઇડીઆઈ (EDI) અને સરદાર પટેલ રિંગ રોડ સર્કલ પાસે, ભાટ, જીઆઈડીસી ભાટ, અમદાવાદ / ગાંધીનગર, ગુજરાત ૩૮૨૪૨૮',
      addCalendar: 'કૅલેન્ડરમાં ઉમેરો (.ics)',
      getDirections: 'દિશા-નિર્દેશ મેળવો',
      getDirectionsArrow: 'દિશા-નિર્દેશ મેળવો →',
      mapAria: 'ગૂગલ મેપ્સમાં કિશન ફાર્મ એન્ડ પાર્ટીપ્લોટ ખોલો',
      mapRingRoad: 'એસ.પી. રિંગ રોડ સર્કલ',
      mapArea: 'ભાટ / જીઆઈડીસી ભાટ',
      mapCaption: 'કિશન ફાર્મ એન્ડ પાર્ટીપ્લોટ — ભાટ, અમદાવાદ / ગાંધીનગર',
      mapOpen: 'ગૂગલ મેપ્સમાં ખોલો →',
      eventsEyebrow: 'માંગલિક પ્રસંગો',
      eventsTitle: 'શુભ પ્રસંગોની રૂપરેખા',
      day1Panchang: 'વિક્રમ સંવત ૨૦૮૩ • મહા સુદ – ૪ • બુધવાર, તા. ૧૦ ફેબ્રુઆરી ૨૦૨૭',
      metaDate: 'તારીખ:',
      metaDay: 'વાર:',
      metaVenue: 'સ્થળ:',
      ev1Num: '૧', ev1Name: 'ગણેશ પૂજન', ev1Time: 'સવારે ૭:૩૦ કલાકે', ev1Date: '૧૦ ફેબ્રુઆરી ૨૦૨૭', ev1Day: 'બુધવાર',
      ev2Num: '૨', ev2Name: 'મંડપ મુહૂર્ત', ev2Time: 'સવારે ૮:૦૦ કલાકે', ev2Date: '૧૦ ફેબ્રુઆરી ૨૦૨૭', ev2Day: 'બુધવાર',
      ev3Num: '૩', ev3Name: 'મામેરું', ev3Time: 'સવારે ૧૦:૦૦ કલાકે', ev3Date: '૧૦ ફેબ્રુઆરી ૨૦૨૭', ev3Day: 'બુધવાર',
      mameruQuote: '“સંબંધોમાં સૌથી સુંદર ભેટ એટલે મામેરાનો પ્રેમ... રુડું મામેરું શોભાવશે મોંકાણી પરિવાર.”',
      mameruName1: 'શ્રી નારણભાઈ પ્રાગજીભાઈ મોંકાણી (નાના)',
      mameruName2: 'શ્રી વિનોદભાઈ નારણભાઈ મોંકાણી (મામા)',
      mameruName3: 'શ્રી કેતનભાઈ નારણભાઈ મોંકાણી (મામા)',
      mameruName4: 'શ્રી અશોકભાઈ ધર્મશીભાઈ ગોલાણીયા (માસા)',
      ev4Num: '૪', ev4Name: 'હલ્દી વિધિ', ev4Time: 'સાંજે ૪:૦૦ કલાકે', ev4Date: '૧૦ ફેબ્રુઆરી ૨૦૨૭', ev4Day: 'બુધવાર',
      haldiQuote: '“પીઠીનો રંગ, પરિવારનો પ્રેમ અને ફઈબા ની ખુશીઓનો સંગમ...”',
      haldiHost: 'ફઈબા શ્રીમતી નીતાબેન અશોકભાઈ રાણપરા – શુભમ રાણપરા',
      ev5Num: '૫', ev5Name: 'રાસ ગરબા', ev5Time: 'રાત્રે ૯:૦૦ કલાકે', ev5Date: '૧૦ ફેબ્રુઆરી ૨૦૨૭', ev5Day: 'બુધવાર',
      wedMantra: '॥ શ્રી ગણેશાય નમઃ ॥',
      wedTitle: 'શુભ વિવાહ',
      wedBrideParents: 'શોભનાબેન અને શ્રી હિતેશભાઈ દેવજીભાઈ લખમાણીની સુપુત્રી',
      wedBrideFirst: 'શ્વેતા',
      wedWith: 'સાથે',
      wedGroomParents: 'કૈલાશબેન અને શ્રી નીતિનભાઈ હીરાભાઈ રમાણીના સુપુત્ર',
      wedGroomFirst: 'મોહિત',
      wedSamvat: 'વિક્રમ સંવત ૨૦૮૩',
      wedTithi: 'મહા સુદ – ૫',
      wedDayLine: 'ગુરુવાર, તા. ૧૧-૦૨-૨૦૨૭ ના શુભ દિવસે',
      wedProse1: 'શરણાઈના સૂરો અને અગ્નિદેવની સાક્ષીએ, શુભ મંગલ ચોઘડિયે સપ્તપદીના પવિત્ર ફેરા ફરશે.',
      wedProse2: 'આપ અમારી દીકરીના લગ્ન પ્રસંગે પધારી નવદંપતીને આશીર્વાદ આપવા અને અમારા અવસરમાં સહભાગી બનવા પધારો, એ જ અમારું ભાવભર્યું આમંત્રણ છે.',
      wedCardTitle: 'શુભ લગ્ન / હસ્ત મેળાપ',
      wedCardTimeBadge: 'બપોરે ૧૨:૧૫ વાગ્યે',
      wedDetailDateLabel: 'તારીખ:',
      wedDetailDateVal: 'ગુરુવાર, ૧૧ ફેબ્રુઆરી ૨૦૨૭',
      wedDetailTimeLabel: 'સમય:',
      wedDetailTimeVal: 'બપોરે ૧૨:૧૫ વાગ્યે',
      wedDetailCeremonyLabel: 'પ્રસંગ:',
      wedDetailCeremonyVal: 'હસ્ત મેળાપ / શુભ લગ્ન',
      albumEyebrow: 'મધુર સ્મૃતિઓ',
      albumTitle: 'સાથે વિતાવેલી પળો',
      openPhoto1: 'છબીદર્શકમાં છબી ૧ / ૫ ખોલો',
      openPhoto2: 'છબીદર્શકમાં છબી ૨ / ૫ ખોલો',
      openPhoto3: 'છબીદર્શકમાં છબી ૩ / ૫ ખોલો',
      openPhoto4: 'છબીદર્શકમાં છબી ૪ / ૫ ખોલો',
      openPhoto5: 'છબીદર્શકમાં છબી ૫ / ૫ ખોલો',
      photo1Alt: 'શ્વેતા લખમાણી કોરલ લહેંગામાં અને મોહિત રામાણી નેવી બંધગલામાં એકબીજાને સ્મિત આપતા',
      photo2Alt: 'શ્વેતા લખમાણી અને મોહિત રામાણી ગુલાબી બોગનવેલિયા નીચે હાથમાં હાથ નાખીને ચાલતા',
      photo3Alt: 'શ્વેતા લખમાણીના સ્મિત સાથે મોહિત રામાણીનું નજીકનું છબીચિત્ર',
      photo4Alt: 'મોહિત રામાણી અને શ્વેતા લખમાણીનું બ્લેક એન્ડ વ્હાઇટ સ્નેહભર્યું છબીચિત્ર',
      photo5Alt: 'મોહિત રામાણી અને શ્વેતા લખમાણી બહાર હાથ પકડીને એકબીજાની નજીક ઊભેલા',
      footerCoupleAlt: 'શ્વેતા લખમાણી અને મોહિત રામાણીની સાથે છબી',
      footerDateVenue: '૧૧ ફેબ્રુઆરી ૨૦૨૭, બપોરે ૧૨:૧૫ કલાકે (IST) • કિશન ફાર્મ એન્ડ પાર્ટીપ્લોટ',
      footerLoveHeading: 'સ્નેહ અને આશીર્વાદ સાથે,',
      footerMale1: 'શ્રી દેવજીભાઈ મકનભાઈ લખમાણી',
      footerMale2: 'શ્રી હિતેશભાઈ દેવજીભાઈ લખમાણી',
      footerMale3: 'શ્રી રાકેશભાઈ દેવજીભાઈ લખમાણી',
      footerMale4: 'શ્રી પ્રિયેશ હિતેશભાઈ લખમાણી',
      footerMale5: 'શ્રી કુશાલ રાકેશભાઈ લખમાણી',
      footerFemale1: 'પ્રભાબેન દેવજીભાઈ લખમાણી',
      footerFemale2: 'શોભનાબેન હિતેશભાઈ લખમાણી',
      footerFemale3: 'કિરણબેન રાકેશભાઈ લખમાણી',
      footerFemale4: 'શ્રુતિ રાકેશભાઈ લખમાણી',
      footerRsvp: 'વોટ્સએપ દ્વારા RSVP: +91 98792 17727 (હિતેશભાઈ)',
      waText: 'નમસ્તે, હું શ્વેતા લખમાણી અને મોહિત રામાણીના શુભ લગ્નમાં ઉપસ્થિત રહીશ.',
      releaseLantern: 'શુભેચ્છા દીપક પ્રગટાવો',
      lightboxAria: 'દંપતી છબીદર્શક',
      lightboxCloseAria: 'છબીદર્શક બંધ કરો',
      lightboxPrevAria: 'પાછલી છબી',
      lightboxNextAria: 'આગલી છબી'
    }
  };

  const langBtnEn = document.getElementById('lang-btn-en');
  const langBtnGu = document.getElementById('lang-btn-gu');
  const rsvpLink = document.getElementById('rsvp-whatsapp-link');

  function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    const dict = translations[lang];

    document.documentElement.lang = lang;
    document.title = dict.docTitle;

    langBtnEn.setAttribute('aria-pressed', String(lang === 'en'));
    langBtnGu.setAttribute('aria-pressed', String(lang === 'gu'));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.dataset.i18nAria;
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.dataset.i18nAlt;
      if (dict[key] !== undefined) el.setAttribute('alt', dict[key]);
    });

    if (rsvpLink) {
      rsvpLink.href = 'https://wa.me/919879217727?text=' + encodeURIComponent(dict.waText);
    }

    if (typeof updateCountdown === 'function') {
      updateCountdown();
    }

    if (!lightbox.hidden) {
      renderLightboxPhoto();
    }

    if (typeof rebuildFlightPath === 'function') {
      requestAnimationFrame(rebuildFlightPath);
    }
  }

  langBtnEn.addEventListener('click', () => setLanguage('en'));
  langBtnGu.addEventListener('click', () => setLanguage('gu'));

  /* ========================================================================
     1. OPENING ENVELOPE REVEAL (SECTION 5.1)
     ======================================================================== */
  const envelopeOverlay = document.getElementById('envelope-overlay');
  const envelopeFlash = document.getElementById('envelope-flash');
  const waxSealBtn = document.getElementById('wax-seal-btn');
  const envelopeCard = document.getElementById('envelope-card');
  let hasOpened = false;

  function unlockAndShowPage() {
    document.body.classList.remove('scroll-locked');
    envelopeOverlay.classList.add('is-revealed');
    envelopeOverlay.setAttribute('aria-hidden', 'true');
    initAmbientEffects();
    rebuildFlightPath();
  }

  function spawnSealBurst() {
    const count = 18;
    for (let i = 0; i < count; i++) {
      const spark = document.createElement('span');
      spark.className = 'burst-spark';
      const angle = (Math.PI * 2 * i) / count;
      const dist = 65 + Math.random() * 85;
      spark.style.setProperty('--bx', Math.cos(angle) * dist + 'px');
      spark.style.setProperty('--by', Math.sin(angle) * dist + 'px');
      envelopeCard.appendChild(spark);
      setTimeout(() => spark.remove(), 1000);
    }
  }

  function openInvitation() {
    if (hasOpened) return;
    hasOpened = true;
    if (prefersReducedMotion) {
      unlockAndShowPage();
      return;
    }
    envelopeOverlay.classList.add('is-opening');
    setTimeout(spawnSealBurst, 340);
    setTimeout(() => envelopeFlash.classList.add('is-active'), 950);
    setTimeout(() => {
      unlockAndShowPage();
      envelopeFlash.classList.remove('is-active');
    }, 1450);
  }

  if (prefersReducedMotion) {
    unlockAndShowPage();
  } else {
    waxSealBtn.addEventListener('click', openInvitation);
    envelopeOverlay.addEventListener('click', (e) => {
      if (e.target === envelopeOverlay || e.target.closest('.envelope-card')) {
        openInvitation();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (!hasOpened && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        openInvitation();
      }
    });
  }

  /* ========================================================================
     2. COUNTDOWN TIMER IN FIXED +05:30 IST (SECTION 5.4)
     11 February 2027, 12:15 PM IST == 2027-02-11T06:45:00Z
     ======================================================================== */
  const targetUtcMs = Date.UTC(2027, 1, 11, 6, 45, 0);
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');
  const cdDisplay = document.getElementById('countdown-display');
  const justMarried = document.getElementById('just-married');

  function updateCountdown() {
    const diff = targetUtcMs - Date.now();
    if (diff <= 0) {
      cdDisplay.hidden = true;
      justMarried.hidden = false;
      return;
    }
    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const fmt = (n) => {
      const s = String(n).padStart(2, '0');
      return currentLang === 'gu' ? toGuDigits(s) : s;
    };
    cdDays.textContent = fmt(days);
    cdHours.textContent = fmt(hours);
    cdMins.textContent = fmt(mins);
    cdSecs.textContent = fmt(secs);
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ========================================================================
     3. ADD TO CALENDAR (.ics) WITH EVERY FUNCTION FROM SECTION 3 (SECTION 5.5)
     ======================================================================== */
  const mapsUrl = 'https://www.google.com/maps/place/Kishan+Farm+and+Party+Plot/@22.8720514,72.8778504,8z/data=!4m6!3m5!1s0x395e8175970b78f9:0x9213f8dd1b4bdcbd!8m2!3d23.1145226!4d72.634971!16s%2Fg%2F11f401ttjr?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D';
  const venueLocation = 'Kishan Farm & Partyplot\\, Near EDI & Sardar Patel Ring Road Circle\\, Bhat\\, GIDC Bhat\\, Bhat\\, Ahmedabad / Gandhinagar\\, Gujarat 382428';

  function toIcsUtc(year, month1Based, day, hourIst, minIst) {
    // Convert IST (+05:30) to UTC timestamp
    const utcMs = Date.UTC(year, month1Based - 1, day, hourIst, minIst) - (5.5 * 3600 * 1000);
    const d = new Date(utcMs);
    const pad = (n) => String(n).padStart(2, '0');
    return (
      d.getUTCFullYear() +
      pad(d.getUTCMonth() + 1) +
      pad(d.getUTCDate()) + 'T' +
      pad(d.getUTCHours()) +
      pad(d.getUTCMinutes()) + '00Z'
    );
  }

  document.getElementById('add-calendar-btn').addEventListener('click', () => {
    const events = [
      { uid: 'ganesh-pujan-2027', summary: 'Ganesh Pujan - Shweta Lakhmani & Mohit Ramani', start: toIcsUtc(2027, 2, 10, 7, 30), end: toIcsUtc(2027, 2, 10, 8, 30), desc: '10 Feb 2027 | Wednesday | 7:30 AM IST' },
      { uid: 'mandap-murat-2027', summary: 'Mandap Murat - Shweta Lakhmani & Mohit Ramani', start: toIcsUtc(2027, 2, 10, 8, 0), end: toIcsUtc(2027, 2, 10, 9, 30), desc: '10 Feb 2027 | Wednesday | 8:00 AM IST' },
      { uid: 'mameru-2027', summary: 'Mameru - Shweta Lakhmani & Mohit Ramani', start: toIcsUtc(2027, 2, 10, 10, 0), end: toIcsUtc(2027, 2, 10, 12, 0), desc: '10 Feb 2027 | Wednesday | 10:00 AM IST' },
      { uid: 'haldi-2027', summary: 'Haldi Ceremony - Shweta Lakhmani & Mohit Ramani', start: toIcsUtc(2027, 2, 10, 16, 0), end: toIcsUtc(2027, 2, 10, 18, 0), desc: '10 Feb 2027 | Wednesday | 4:00 PM IST' },
      { uid: 'ras-garba-2027', summary: 'Ras Garba - Shweta Lakhmani & Mohit Ramani', start: toIcsUtc(2027, 2, 10, 21, 0), end: toIcsUtc(2027, 2, 10, 23, 30), desc: '10 Feb 2027 | Wednesday | 9:00 PM IST' },
      { uid: 'wedding-hast-melap-2027', summary: 'Wedding Ceremony (Hast Melap) - Shweta Lakhmani & Mohit Ramani', start: toIcsUtc(2027, 2, 11, 12, 15), end: toIcsUtc(2027, 2, 11, 15, 0), desc: '11 Feb 2027 | Thursday | 12:15 PM IST' }
    ];

    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Shweta Lakhmani & Mohit Ramani//Wedding Invite//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH'
    ];

    events.forEach((ev) => {
      lines.push(
        'BEGIN:VEVENT',
        'UID:' + ev.uid + '@shwetamohit2027',
        'DTSTAMP:20261208T050000Z',
        'DTSTART:' + ev.start,
        'DTEND:' + ev.end,
        'SUMMARY:' + ev.summary,
        'LOCATION:' + venueLocation,
        'DESCRIPTION:' + ev.desc + '\\nDirections: ' + mapsUrl,
        'END:VEVENT'
      );
    });
    lines.push('END:VCALENDAR');

    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'shweta-lakhmani-mohit-ramani-wedding.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  /* ========================================================================
     4. PHOTO ALBUM LIGHTBOX (SECTION 5.7)
     ======================================================================== */
  const photos = [
    { src: 'photo1.jpg', alt: 'Shweta Lakhmani in coral lehenga and Mohit Ramani in navy bandhgala smiling at each other' },
    { src: 'photo2.jpg', alt: 'Shweta Lakhmani and Mohit Ramani walking arm in arm beneath pink bougainvillea' },
    { src: 'photo3.jpg', alt: 'Close-up portrait of Shweta Lakhmani smiling with Mohit Ramani beside her' },
    { src: 'photo4.jpg', alt: 'Black and white portrait of Mohit Ramani and Shweta Lakhmani embracing' },
    { src: 'photo5.jpg', alt: 'Mohit Ramani and Shweta Lakhmani touching foreheads and holding hands outdoors' }
  ];

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxStage = document.getElementById('lightbox-stage');
  let activePhotoIdx = 0;
  let lastTriggerBtn = null;
  let touchStartX = 0;

  function toGuDigits(str) {
    return String(str).replace(/\d/g, (d) => '૦૧૨૩૪૫૬૭૮૯'[d]);
  }

  function renderLightboxPhoto() {
    const item = photos[activePhotoIdx];
    const dict = translations[currentLang] || translations.en;
    const altKey = 'photo' + (activePhotoIdx + 1) + 'Alt';
    lightboxImg.src = item.src;
    lightboxImg.alt = dict[altKey] || item.alt;
    const counterText = (activePhotoIdx + 1) + ' / ' + photos.length;
    lightboxCounter.textContent = currentLang === 'gu' ? toGuDigits(counterText) : counterText;
  }

  function openLightbox(idx, trigger) {
    activePhotoIdx = idx;
    lastTriggerBtn = trigger;
    renderLightboxPhoto();
    lightbox.hidden = false;
    requestAnimationFrame(() => lightbox.classList.add('is-open'));
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    setTimeout(() => {
      lightbox.hidden = true;
      if (lastTriggerBtn) lastTriggerBtn.focus();
    }, 260);
  }

  function stepLightbox(delta) {
    activePhotoIdx = (activePhotoIdx + delta + photos.length) % photos.length;
    renderLightboxPhoto();
  }

  document.querySelectorAll('.photo-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(Number(btn.dataset.index), btn);
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  lightboxNext.addEventListener('click', () => stepLightbox(1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === lightboxStage) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  lightboxStage.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  lightboxStage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 42) stepLightbox(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ========================================================================
     5. WISH LANTERNS BUTTON (SECTION 5.8)
     ======================================================================== */
  const lanternLayer = document.getElementById('lantern-layer');
  document.getElementById('release-lantern-btn').addEventListener('click', () => {
    const offsets = [22, 50, 76];
    offsets.forEach((leftPct, idx) => {
      const el = document.createElement('div');
      el.className = 'wish-lantern';
      el.style.left = (leftPct + (Math.random() * 8 - 4)) + '%';
      el.style.setProperty('--lan-dur', (6.8 + idx * 0.9) + 's');
      el.style.setProperty('--lan-drift', ((idx % 2 === 0 ? 1 : -1) * (18 + Math.random() * 24)) + 'px');
      el.innerHTML =
        '<svg viewBox="0 0 46 62" width="46" height="62" aria-hidden="true">' +
        '<path d="M8 16 C8 5, 38 5, 38 16 L34 48 L12 48 Z" fill="url(#lantern-glow)" stroke="#FDE5A8" stroke-width="1.3"/>' +
        '<ellipse cx="23" cy="48" rx="11" ry="3.5" fill="#7A1525" stroke="#FDE5A8" stroke-width="1"/>' +
        '<circle cx="23" cy="44" r="4" fill="#FFF7D4"/>' +
        '</svg>';
      lanternLayer.appendChild(el);
      setTimeout(() => el.remove(), 9200);
    });
  });

  /* ========================================================================
     6. SCROLL REVEAL OBSERVER (SECTION 5.13)
     ======================================================================== */
  const revealEls = document.querySelectorAll('.reveal');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ========================================================================
     7. PAPER-PLANE S-CURVE FLIGHT PATH + HERO PARALLAX (SECTIONS 5.2 & 5.9)
     ======================================================================== */
  const flightLayer = document.getElementById('flight-layer');
  const flightSvg = document.getElementById('flight-svg');
  const flightBase = document.getElementById('flight-base');
  const flightTrail = document.getElementById('flight-trail');
  const planeGroup = document.getElementById('paper-plane-group');
  const heroParallax = document.getElementById('hero-parallax');
  let totalPathLen = 0;

  function rebuildFlightPath() {
    const pageW = document.documentElement.clientWidth;
    const pageH = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    flightLayer.style.height = pageH + 'px';
    flightSvg.setAttribute('viewBox', '0 0 ' + pageW + ' ' + pageH);

    const leftX = pageW * 0.10;
    const rightX = pageW * 0.90;
    const segments = Math.max(4, Math.round(pageH / 760));
    const segH = pageH / segments;

    // Start along the right margin so the hero names stay unobstructed
    let d = 'M ' + rightX.toFixed(1) + ' 90';
    for (let i = 0; i < segments; i++) {
      const y0 = i === 0 ? 90 : i * segH;
      const y1 = Math.min(pageH - 70, (i + 1) * segH);
      const xStart = i % 2 === 0 ? rightX : leftX;
      const xEnd = i % 2 === 0 ? leftX : rightX;
      const cy = (y0 + y1) / 2;
      d += ' C ' + xStart.toFixed(1) + ' ' + cy.toFixed(1) + ', ' + xEnd.toFixed(1) + ' ' + cy.toFixed(1) + ', ' + xEnd.toFixed(1) + ' ' + y1.toFixed(1);
    }

    flightBase.setAttribute('d', d);
    flightTrail.setAttribute('d', d);
    totalPathLen = flightBase.getTotalLength();
    updateScrollMotion();
  }

  function findLenAtY(targetY) {
    if (totalPathLen <= 0) return 0;
    let lo = 0;
    let hi = totalPathLen;
    for (let iter = 0; iter < 18; iter++) {
      const mid = (lo + hi) * 0.5;
      const pt = flightBase.getPointAtLength(mid);
      if (pt.y < targetY) lo = mid;
      else hi = mid;
    }
    return (lo + hi) * 0.5;
  }

  function updateScrollMotion() {
    const scrollY = window.scrollY || window.pageYOffset;

    // Hero background parallax at ~35% scroll speed
    if (!prefersReducedMotion && heroParallax && scrollY < window.innerHeight * 1.4) {
      heroParallax.style.transform = 'translate3d(0, ' + (scrollY * 0.35).toFixed(1) + 'px, 0)';
    }

    if (totalPathLen <= 0) return;
    const planeTargetY = Math.max(95, Math.min(flightSvg.viewBox.baseVal.height - 80, scrollY + window.innerHeight * 0.42));
    const len = findLenAtY(planeTargetY);
    const pt = flightBase.getPointAtLength(len);
    const ptNext = flightBase.getPointAtLength(Math.min(totalPathLen, len + 4));
    const ptPrev = flightBase.getPointAtLength(Math.max(0, len - 4));
    const angle = (Math.atan2(ptNext.y - ptPrev.y, ptNext.x - ptPrev.x) * 180) / Math.PI;

    const scale = window.innerWidth < 560 ? 0.82 : 1;
    planeGroup.setAttribute(
      'transform',
      'translate(' + pt.x.toFixed(1) + ', ' + pt.y.toFixed(1) + ') rotate(' + angle.toFixed(1) + ') scale(' + scale + ')'
    );

    const pattern = [];
    let acc = 0;
    while (acc + 22 < len) {
      pattern.push('12', '10');
      acc += 22;
    }
    const rem = Math.max(0, len - acc);
    if (rem > 0) pattern.push(Math.min(12, rem).toFixed(1), (totalPathLen + 200).toFixed(1));
    else pattern.push('0', (totalPathLen + 200).toFixed(1));
    flightTrail.setAttribute('stroke-dasharray', pattern.join(' '));
  }

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(() => {
        updateScrollMotion();
        scrollTicking = false;
      });
    }
  }, { passive: true });

  window.addEventListener('resize', rebuildFlightPath, { passive: true });
  if ('ResizeObserver' in window) {
    new ResizeObserver(rebuildFlightPath).observe(document.body);
  }
  window.addEventListener('load', rebuildFlightPath);

  /* ========================================================================
     8. PETALS, SUBTLE GLITTER & CANDLE-GLOW CURSOR (SECTIONS 5.10, 5.11, 5.12)
     ======================================================================== */
  let ambientStarted = false;

  function initAmbientEffects() {
    if (ambientStarted || prefersReducedMotion) return;
    ambientStarted = true;

    const isMobile = window.innerWidth < 600;

    // 5.10 Falling marigold & rose petals (10 on phones, 18 on desktop)
    const petalsLayer = document.getElementById('petals-layer');
    const petalCount = isMobile ? 10 : 18;
    const petalColors = ['#D95B43', '#B22B3B', '#E59A38', '#C84B59'];
    for (let i = 0; i < petalCount; i++) {
      const wrap = document.createElement('div');
      wrap.className = 'petal-wrap';
      wrap.style.left = (Math.random() * 96) + '%';
      wrap.style.setProperty('--fall-dur', (11 + Math.random() * 9) + 's');
      wrap.style.setProperty('--fall-delay', (-Math.random() * 14) + 's');

      const sway = document.createElement('div');
      sway.className = 'petal-sway';
      sway.style.setProperty('--sway-dur', (3.2 + Math.random() * 2.4) + 's');
      const color = petalColors[i % petalColors.length];
      const size = 14 + Math.round(Math.random() * 8);
      sway.innerHTML =
        '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24">' +
        '<path d="M12 2 C18 6, 21 13, 15 20 C11 23, 6 20, 5 14 C4 8, 8 4, 12 2 Z" fill="' + color + '" opacity="0.82"/>' +
        '</svg>';
      wrap.appendChild(sway);
      petalsLayer.appendChild(wrap);
    }

    // 5.11 Subtle 4-point glitter (14 on phones, 28 on desktop)
    const glitterLayer = document.getElementById('glitter-layer');
    const glitterCount = isMobile ? 14 : 28;
    for (let i = 0; i < glitterCount; i++) {
      const spark = document.createElement('div');
      spark.className = 'glitter-spark';
      spark.style.left = (4 + Math.random() * 92) + '%';
      spark.style.top = (4 + Math.random() * 92) + '%';
      spark.style.setProperty('--twinkle-dur', (3.5 + Math.random() * 4.5) + 's');
      spark.style.setProperty('--twinkle-delay', (Math.random() * 4) + 's');
      const tint = i % 2 === 0 ? '#D4AF5A' : '#FFF7E0';
      spark.innerHTML =
        '<svg viewBox="0 0 16 16" width="14" height="14">' +
        '<path d="M8 0 L9.6 6.4 L16 8 L9.6 9.6 L8 16 L6.4 9.6 L0 8 L6.4 6.4 Z" fill="' + tint + '"/>' +
        '</svg>';
      glitterLayer.appendChild(spark);
    }

    // 5.12 Candle-glow cursor / tap ripple canvas (sleeps when idle, DPR capped at 2)
    const canvas = document.getElementById('candle-canvas');
    const ctx = canvas.getContext('2d');
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cw = 0;
    let ch = 0;
    let trail = [];
    let ripples = [];
    let rafId = null;

    function resizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = window.innerWidth;
      ch = window.innerHeight;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    function renderCanvas() {
      ctx.clearRect(0, 0, cw, ch);

      // Desktop candle ember trail
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.alpha -= 0.04;
        if (p.alpha <= 0) {
          trail.splice(i, 1);
          continue;
        }
        const flicker = p.r + Math.sin(performance.now() * 0.02 + i) * 2.5;
        const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, flicker);
        grad.addColorStop(0, 'rgba(255, 224, 150, ' + (p.alpha * 0.42).toFixed(3) + ')');
        grad.addColorStop(0.5, 'rgba(212, 175, 90, ' + (p.alpha * 0.18).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(184, 134, 45, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, flicker, 0, Math.PI * 2);
        ctx.fill();
      }

      // Phone / touch warm bloom ripple
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.2;
        rp.alpha -= 0.028;
        if (rp.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = 'rgba(212, 175, 90, ' + rp.alpha.toFixed(3) + ')';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (trail.length > 0 || ripples.length > 0) {
        rafId = requestAnimationFrame(renderCanvas);
      } else {
        rafId = null;
      }
    }

    function wakeCanvas() {
      if (!rafId) rafId = requestAnimationFrame(renderCanvas);
    }

    window.addEventListener('mousemove', (e) => {
      trail.push({ x: e.clientX, y: e.clientY, r: 28, alpha: 0.9 });
      if (trail.length > 14) trail.shift();
      wakeCanvas();
    }, { passive: true });

    window.addEventListener('touchstart', (e) => {
      const t = e.touches[0];
      if (t) {
        ripples.push({ x: t.clientX, y: t.clientY, r: 8, alpha: 0.72 });
        wakeCanvas();
      }
    }, { passive: true });
  }
})();
