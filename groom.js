(function () {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = reducedMotionQuery.matches;

  /* ========================================================================
     0. MULTILINGUAL SYSTEM (ENGLISH DEFAULT / GUJARATI UNICODE)
     Source: Final Mohit & Shweta Marriage Invitation.pdf (Pages 1-4)
     ======================================================================== */
  let currentLang = 'en';

  const translations = {
    en: {
      docTitle: 'Mohit Ramani & Shweta Lakhmani — Groom-Side Wedding Invitation',
      envelopeDialogAria: 'Wedding Invitation Seal',
      blessing: '|| Shree Ganeshaya Namah ||',
      deityPitrudev: '|| Shri Pitrudevo Bhava ||',
      deityVihalnath: '|| Jai Vihalnath ||',
      deityChamunda: '|| Jai Shri Chamunda Maa ||',
      deityKhodiyar: '|| Jai Shri Khodiyar Maa ||',
      coupleFullNames: 'Mohit Ramani & Shweta Lakhmani',
      sealInitials: 'M&S',
      sealAria: 'Open wedding invitation sealed with MS',
      envelopeHint: 'Tap the wax seal or press Enter to open the invitation',
      heroSubtitle: '|| Shubh Vivah ||',
      groomHeroName: 'Mohit',
      brideHeroName: 'Shweta',
      heroAmp: '&',
      mainDateTime: 'Thursday, 11 February 2027 • 12:15 PM IST',
      invitersLabel: 'Hosts & Inviters',
      invitersPair: 'Shri Nitinbhai Hirabhai Ramani & Smt. Kailashben Nitinbhai Ramani',
      vadodaraFullAddress: '45, Shivshakti Society, Near Nava Ramji Mandir, Abhilasha Char Rasta, New Sama Road, Vadodara - 390008',
      vadodaraPhones: 'Mobile: 9824404751, 7600259605',
      saveTheDate: 'Save the Date',
      scrollHint: 'Scroll to Explore',
      coupleEyebrow: 'With Blessings & Joy',
      coupleTitle: 'The Groom & The Bride',
      roleGroom: 'The Groom',
      roleBride: 'The Bride',
      groomName: 'Mohit Ramani',
      brideName: 'Shweta Lakhmani',
      groomPortraitAlt: 'Solo portrait of Groom Mohit Ramani',
      bridePortraitAlt: 'Solo portrait of Bride Shweta Lakhmani',
      cdEyebrow: 'Counting Every Moment',
      cdTitle: 'Until the Auspicious Hast Melap',
      cdDays: 'Days',
      cdHours: 'Hours',
      cdMins: 'Minutes',
      cdSecs: 'Seconds',
      justMarried: 'Just Married',
      venueEyebrow: 'Where We Gather',
      venueTitle: 'Wedding Venue & Details',
      labelDate: 'Date',
      venueDate: 'Thursday, 11 February 2027',
      labelTime: 'Hast Melap Time',
      venueTime: '12:15 PM IST',
      labelVenue: 'Auspicious Venue',
      venueName: 'Kishan Farm & Partyplot',
      venueAddress: 'Bhat Gam, Gandhinagar (Near EDI & S.P. Ring Road Circle, Bhat, Gujarat 382428)',
      addCalendar: 'Add to Calendar (.ics)',
      getDirections: 'Get Directions',
      getDirectionsArrow: 'Get Directions →',
      mapAria: 'Open Kishan Farm & Partyplot in Google Maps',
      mapRingRoad: 'S.P. Ring Road Circle',
      mapArea: 'Bhat Gam, Gandhinagar',
      mapCaption: 'Kishan Farm & Partyplot — Bhat Gam, Gandhinagar',
      mapOpen: 'Open in Google Maps →',
      ganeshShloka: 'Vakratunda Mahakaya, Suryakoti Samaprabha — O Lord Ganesha, remove all obstacles and bless every auspicious endeavor always.',
      eventsEyebrow: 'Wednesday Celebrations • Vadodara',
      eventsTitle: 'Golden Moments of Joyous Celebrations',
      goldenQuote: 'The doors of fragrant bonds are opening wide, and boundless festive joy and colors fill our hearts.',
      day1Panchang: 'Vikram Samvat 2083 • Maha Sud – 4 • Wednesday, 10 February 2027',
      metaDate: 'Date:',
      metaDay: 'Day:',
      metaVenue: 'Venue:',
      metaBhojanVenue: 'Feast Venue:',
      evDate10: '10 Feb 2027',
      evDayWed: 'Wednesday',
      residenceShort: 'Our Residence, 45 Shivshakti Society, Vadodara',
      ev1Num: '1', ev1Name: 'Ganesh Sthapna', ev1Time: '08:00 AM',
      ev2Num: '2', ev2Name: 'Mandap Muhurat', ev2Time: '09:00 AM',
      ev3Num: '3', ev3Name: 'Pah-Pithi (Haldi)', ev3Time: '10:00 AM',
      ev4Num: '4', ev4Name: 'Bhojan Samarambh (Wedding Feast)', ev4Time: '12:00 PM & 07:00 PM',
      bhojanNoon: 'Afternoon 12:00 PM',
      bhojanEve: 'Evening 07:00 PM',
      bhojanVenue: 'Variya Prajapati Bhuvan, Opp. Swati Bus Stand, New Sama Road, Vadodara — 2nd Floor Cut-Out Hall',
      bhojanMapLabel: 'Variya Prajapati Bhuvan',
      bhojanMapAria: 'Open Variya Prajapati Bhuvan in Google Maps',
      swatiLabel: 'Swati Bus Stand',
      ev5Num: '5', ev5Name: 'Raas Garba', ev5Time: '04:30 PM',
      garbaVenue: 'Variya Devi Mandir Ground, Near Bhagwatnagar Society, New Sama Road, Vadodara',
      garbaMapLabel: 'Variyadevi Temple Ground',
      garbaMapAria: 'Open Variyadevi Temple Ground in Google Maps',
      newSamaLabel: 'New Sama Road',
      bhagwatLabel: 'Bhagwatnagar',
      ramjiLabel: 'Nava Ramji Mandir',
      residenceTitle: 'Courtyard of Celebration (Our Residence)',
      residenceAddress: '45, Shivshakti Society, Near Nava Ramji Mandir, New Sama Road, Vadodara.',
      residenceMapLabel: 'Courtyard of Our Residence',
      residenceMapAria: 'Open Courtyard of Our Residence in Google Maps',
      page2InviterTitle: '|| Inviters ||',
      page2InviterNames: 'Shri Nitinbhai Hirabhai Ramani • Smt. Kailashben Nitinbhai Ramani • & Ramani Family',
      parichayTitle: 'Mangal Parinay',
      parichayIntro: 'With immense joy, we share that by the boundless grace of our Kuldevi Shri Chamunda Mataji and Vihalnath, and with the blessings of Labhuben, w/o Late Hirabhai Narsinhbhai Ramani, the beloved son of Vadodara-residing Smt. Kailashben Nitinbhai and Shri Nitinbhai Hirabhai Ramani',
      parichayGroomParents: 'Son of Smt. Kailashben Nitinbhai & Shri Nitinbhai Hirabhai Ramani (Vadodara)',
      parichayWedLink: 'auspicious marriage with',
      parichayBrideParents: 'Daughter of Smt. Shobhnaben & Shri Hiteshbhai Devjibhai Lakhmani (Ahmedabad)',
      wedSamvat: 'Vikram Samvat 2083',
      wedTithi: 'Maha Sud – 5',
      wedDayLine: 'Thursday, 11 February 2027',
      wedProse1: 'Will be united in the sacred bond of marriage by taking the seven holy steps (Saptapadi) around the sacred fire (Agnidev) during the auspicious Mangal Choghadiya.',
      wedProse2: 'We warmly invite you to grace this auspicious occasion and shower your blessings upon the newlyweds.',
      janTitle: 'Jan Prasthan',
      janTime: '05:00 AM',
      janVenue: 'Bajrangdham, Near Nava Ramji Mandir, New Sama Road, Vadodara',
      hastTitle: 'Hast Melap',
      hastTime: '12:15 PM',
      hastVenue: 'Kishan Farm & Partyplot, Bhat Gam, Gandhinagar',
      snehaTitle: '|| Snehaadhin ||',
      snehaL1: 'Late Hirabhai Narsinhbhai Ramani',
      snehaL2: 'Shri Ishwarbhai Hirabhai Ramani',
      snehaL3: 'Shri Shaileshbhai Hirabhai Ramani',
      snehaL4: 'Shri Sagar Ishwarbhai Ramani',
      snehaL5: 'Shri Khushal Shaileshbhai Ramani',
      snehaR1: 'Labhuben, w/o Late Hirabhai Ramani',
      snehaR2: 'Smt. Jituben Ishwarbhai Ramani',
      snehaR3: 'Smt. Rekhaben Shaileshbhai Ramani',
      snehaR4: 'Nancy Sagar Ramani',
      snehaR5: 'Smt. Bhargavi Mitangkumar Hamirani (Daughter & Son-in-law)',
      snehaFamily: '& Ramani Family',
      tahukoText: 'Tahuko: I have received boundless love from my Mama, and now I will also receive affection from my Mami; join us in celebrating this beautiful bond and accept little Parthiv’s heartfelt invitation…',
      tahukoKids: 'Parthiv, Kriva, Viyan',
      poemsEyebrow: 'Heartfelt Verses',
      poemsTitle: 'Words From the Heart',
      poem1Title: 'I Would Love That!',
      poem1S1: 'I am quite impatient by nature,\nyet waiting for you — I would love that....',
      poem1S2: 'I am very stubborn indeed...\nyet listening to you — I would love that...',
      poem1S3: 'I am quite carefree too...\nyet taking care of you — I would love that...',
      poem1S4: 'I am used to... living in solitude,\nyet having your company forever — I would love that...',
      poem1S5: 'We share so many dreams together,\nand fulfilling them with you — I would love that...',
      poem1S6: 'Forgetting my own existence,\nmerging completely into you — I would love that...',
      poem1Sig: '– Mohit',
      poem2Title: 'Arrival of Our Daughter-in-Law',
      poem2Body: "Bidding farewell to your father's home, come grace your new home,\nReceiving your parents' blessings, come become the beloved of your in-laws,\nMany become a daughter-in-law, yet come into our home as our own daughter...\nWith your auspicious arrival, our hearts will blossom with joy...\nGathering the flowers of love from the Lakhmani family,\nCome soon to fill the Ramani family with fragrance....",
      poem2Sig: '– Mummy-Papa',
      albumEyebrow: 'Cherished Memories',
      albumTitle: 'Moments Together',
      openPhoto1: 'Open photo 1 of 5 in lightbox',
      openPhoto2: 'Open photo 2 of 5 in lightbox',
      openPhoto3: 'Open photo 3 of 5 in lightbox',
      openPhoto4: 'Open photo 4 of 5 in lightbox',
      openPhoto5: 'Open photo 5 of 5 in lightbox',
      photo1Alt: 'Mohit Ramani in navy bandhgala and Shweta Lakhmani in coral lehenga smiling at each other',
      photo2Alt: 'Mohit Ramani and Shweta Lakhmani walking arm in arm beneath pink bougainvillea',
      photo3Alt: 'Close-up portrait of Shweta Lakhmani smiling with Mohit Ramani beside her',
      photo4Alt: 'Black and white portrait of Mohit Ramani and Shweta Lakhmani embracing',
      photo5Alt: 'Mohit Ramani and Shweta Lakhmani touching foreheads and holding hands outdoors',
      footerCoupleAlt: 'Mohit Ramani and Shweta Lakhmani together',
      footerDateVenue: 'Thursday, 11 February 2027 • 12:15 PM IST • Kishan Farm & Partyplot, Bhat Gam, Gandhinagar',
      footerLoveHeading: 'With Warmth & Blessings — Ramani Family',
      callNum1: 'Call: +91 98244 04751',
      callNum2: 'Call: +91 76002 59605',
      footerRsvp: 'RSVP on WhatsApp: +91 98244 04751',
      waText: 'Hi, I will attend the wedding of Mohit Ramani and Shweta Lakhmani.',
      releaseLantern: 'Release a Wish Lantern',
      lightboxAria: 'Couple photo viewer',
      lightboxCloseAria: 'Close photo viewer',
      lightboxPrevAria: 'Previous photo',
      lightboxNextAria: 'Next photo'
    },
    gu: {
      docTitle: 'ચિ. મોહિત અને ચિ. શ્વેતા — શુભવિવાહ આમંત્રણ (રામાણી પરિવાર)',
      envelopeDialogAria: 'લગ્ન આમંત્રણ મુદ્રા',
      blessing: '|| શ્રી ગણેશાય નમઃ ||',
      deityPitrudev: '|| શ્રી પિતૃદેવો ભવ: ||',
      deityVihalnath: '|| જય વિહળાનાથ ||',
      deityChamunda: '|| જય શ્રી ચામુંડા માઁ ||',
      deityKhodiyar: '|| જય શ્રી ખોડિયાર માઁ ||',
      coupleFullNames: 'ચિ. મોહિત અને ચિ. શ્વેતા',
      sealInitials: 'M&S',
      sealAria: 'M&S મુદ્રા ખોલીને શુભવિવાહ આમંત્રણ જુઓ',
      envelopeHint: 'આમંત્રણ ખોલવા માટે મુદ્રા પર ટૅપ કરો અથવા Enter દબાવો',
      heroSubtitle: '॥ શુભવિવાહ ॥',
      groomHeroName: 'ચિ. મોહિત',
      brideHeroName: 'ચિ. શ્વેતા',
      heroAmp: 'અને',
      mainDateTime: 'ગુરૂવાર, તા. ૧૧/૦૨/૨૦૨૭ • બપોરે ૧૨:૧૫ કલાકે (IST)',
      invitersLabel: 'નિમંત્રક',
      invitersPair: 'શ્રી નિતીનભાઈ હીરાભાઈ રામાણી તથા અ.સૌ. કૈલાશબેન નિતીનભાઈ રામાણી',
      vadodaraFullAddress: '૪૫, શિવશક્તિ સોસાયટી, નવા રામજી મંદિર પાસે, અભિલાષા ચાર રસ્તા, ન્યુ સમા રોડ, વડોદરા - ૩૯૦૦૦૮',
      vadodaraPhones: 'મો:- ૯૮૨૪૪૦૪૭૫૧, ૭૬૦૦૨૫૯૬૦૫',
      saveTheDate: 'તારીખ સાચવો',
      scrollHint: 'આગળ જોવા માટે નીચે સ્ક્રોલ કરો',
      coupleEyebrow: 'સ્નેહ અને વડીલોના આશીર્વાદ સહ',
      coupleTitle: 'ચિ. વરરાજા અને સૌ. કાં. વધૂ',
      roleGroom: 'વરરાજા',
      roleBride: 'વધૂ',
      groomName: 'મોહિત રામાણી',
      brideName: 'શ્વેતા લખમાણી',
      groomPortraitAlt: 'વરરાજા મોહિત રામાણીનું એકલ છબીચિત્ર',
      bridePortraitAlt: 'વધૂ શ્વેતા લખમાણીનું એકલ છબીચિત્ર',
      cdEyebrow: 'દરેક પળની મંગલ પ્રતીક્ષા',
      cdTitle: 'શુભ હસ્ત મેળાપની ઘડીઓ',
      cdDays: 'દિવસ',
      cdHours: 'કલાક',
      cdMins: 'મિનિટ',
      cdSecs: 'સેકન્ડ',
      justMarried: 'શુભ પરિણય સંપન્ન',
      venueEyebrow: 'માંગલિક સ્થળ',
      venueTitle: 'શુભ સ્થળ અને વિગતો',
      labelDate: 'તારીખ',
      venueDate: 'ગુરૂવાર, તા. ૧૧/૦૨/૨૦૨૭',
      labelTime: 'હસ્ત મેળાપ સમય',
      venueTime: 'બપોરે ૧૨:૧૫ કલાકે (IST)',
      labelVenue: 'શુભ સ્થળ',
      venueName: 'કિશન ફાર્મ એન્ડ પાર્ટી પ્લોટ',
      venueAddress: 'ભાટ ગામ, ગાંધીનગર (ઈડીઆઈ અને સરદાર પટેલ રિંગ રોડ સર્કલ પાસે, ભાટ, ગુજરાત ૩૮૨૪૨૮)',
      addCalendar: 'કૅલેન્ડરમાં ઉમેરો (.ics)',
      getDirections: 'દિશા-નિર્દેશ મેળવો',
      getDirectionsArrow: 'દિશા-નિર્દેશ મેળવો →',
      mapAria: 'ગૂગલ મેપ્સમાં કિશન ફાર્મ એન્ડ પાર્ટી પ્લોટ ખોલો',
      mapRingRoad: 'એસ.પી. રિંગ રોડ સર્કલ',
      mapArea: 'ભાટ ગામ, ગાંધીનગર',
      mapCaption: 'કિશન ફાર્મ એન્ડ પાર્ટી પ્લોટ — ભાટ ગામ, ગાંધીનગર',
      mapOpen: 'ગૂગલ મેપ્સમાં ખોલો →',
      ganeshShloka: 'વક્રતુંડ મહાકાય, સૂર્યકોટિ સમપ્રભ: ।।\nનિર્વિઘ્નં કુરુમે દેવ, સર્વ કાર્યેષુ સર્વદા ।।',
      eventsEyebrow: 'બુધવારના માંગલિક પ્રસંગો • વડોદરા',
      eventsTitle: 'સોનેરી અવસરનાં સોહામણા પ્રસંગો',
      goldenQuote: 'મહેકતા સબંધોના ઉઘડી રહ્યા છે દ્વાર,\nછવાયા અમ ઉરમાં અઢળક અબીલ ગુલાલ',
      day1Panchang: 'વિક્રમ સંવત ૨૦૮૩ ના મહા સુદ-૦૪ ને બુધવાર, તા. ૧૦/૦૨/૨૦૨૭ ના રોજ',
      metaDate: 'તારીખ:',
      metaDay: 'વાર:',
      metaVenue: 'સ્થળ:',
      metaBhojanVenue: 'ભોજન સ્થળ :',
      evDate10: '૧૦/૦૨/૨૦૨૭',
      evDayWed: 'બુધવાર',
      residenceShort: 'અમારા નિવાસ સ્થાન, ૪૫, શિવશક્તિ સોસાયટી, વડોદરા',
      ev1Num: '૧', ev1Name: 'ગણેશ સ્થાપના', ev1Time: 'સવારે ૦૮.૦૦ કલાકે',
      ev2Num: '૨', ev2Name: 'મંડપ મુહૂર્ત', ev2Time: 'સવારે ૦૯.૦૦ કલાકે',
      ev3Num: '૩', ev3Name: 'પહ-પીઠી', ev3Time: 'સવારે ૧૦.૦૦ કલાકે',
      ev4Num: '૪', ev4Name: 'ભોજન સમારંભ', ev4Time: 'બપોરે ૧૨.૦૦ તથા સાંજે ૦૭.૦૦ કલાકે',
      bhojanNoon: 'બપોરે ૧૨.૦૦ કલાકે',
      bhojanEve: 'સાંજે ૦૭.૦૦ કલાકે',
      bhojanVenue: 'વરીયા પ્રજાપતિ ભુવન, સ્વાતિ બસ સ્ટેન્ડ સામે, ન્યુ સમા રોડ, વડોદરા. - બીજો માળ કટ આઉટ હોલ',
      bhojanMapLabel: 'વરીયા પ્રજાપતિ ભુવન',
      bhojanMapAria: 'ગૂગલ મેપ્સમાં વરીયા પ્રજાપતિ ભુવન ખોલો',
      swatiLabel: 'સ્વાતિ બસ સ્ટેન્ડ',
      ev5Num: '૫', ev5Name: 'રાસ ગરબા', ev5Time: 'સાંજે ૦૪.૩૦ કલાકે',
      garbaVenue: 'વરીયા દેવી મંદિરનું મેદાન, ભગવતનગર સોસાયટી પાસે, ન્યુ સમા રોડ, વડોદરા.',
      garbaMapLabel: 'વરિયાદેવી મંદિર ગ્રાઉન્ડ',
      garbaMapAria: 'ગૂગલ મેપ્સમાં વરિયાદેવી મંદિર ગ્રાઉન્ડ ખોલો',
      newSamaLabel: 'ન્યુ સમા રોડ',
      bhagwatLabel: 'ભગવતનગર',
      ramjiLabel: 'નવા રામજી મંદિર',
      residenceTitle: 'અવસરનું આંગણું (અમારું નિવાસ સ્થાન)',
      residenceAddress: '૪૫, શિવશક્તિ સોસાયટી, નવા રામજી મંદિર પાસે, ન્યુ સમા રોડ, વડોદરા.',
      residenceMapLabel: 'અમારું નિવાસસ્થાન',
      residenceMapAria: 'ગૂગલ મેપ્સમાં અમારું નિવાસસ્થાન ખોલો',
      page2InviterTitle: '।। નિમંત્રક ।।',
      page2InviterNames: 'શ્રી નિતીનભાઈ હીરાભાઈ રામાણી • અ.સૌ. કૈલાશબેન નિતીનભાઈ રામાણી • અને રામાણી પરિવાર',
      parichayTitle: 'મંગલ પરિણય',
      parichayIntro: 'સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કુળદેવી શ્રી ચામુંડા માતાજી અને વિહળનાથની અસીમ કૃપાથી ગં.સ્વ. લાભુબેન તથા સ્વ. હીરાભાઈ નરસિંહભાઈ રામાણી ના આશીષ થી વડોદરા નિવાસી અ.સૌ. કૈલાશબેન નિતીનભાઈ તથા શ્રી નિતીનભાઈ હીરાભાઈ રામાણી ના સુપુત્ર',
      parichayGroomParents: 'વડોદરા નિવાસી અ.સૌ. કૈલાશબેન નિતીનભાઈ તથા શ્રી નિતીનભાઈ હીરાભાઈ રામાણી ના સુપુત્ર',
      parichayWedLink: 'ના શુભ લગ્ન',
      parichayBrideParents: 'અમદાવાદ નિવાસી અ.સૌ. શોભનાબેન તથા શ્રી હિતેશભાઈ દેવજીભાઈ લખમાણી ની સુપુત્રી સાથે',
      wedSamvat: 'વિક્રમ સંવત ૨૦૮૩ના',
      wedTithi: 'મહાસુદ-૫',
      wedDayLine: 'ગુરૂવાર તા. ૧૧/૦૨/૨૦૨૭ ના શુભદિને',
      wedProse1: 'પવિત્ર અગ્નિદેવની સાક્ષી સહ શુભ ચોઘડીયે સપ્તપદીના ફેરા ફરી લગ્ન નાં પવિત્ર બંધને જોડાશે.',
      wedProse2: 'આ મંગલે પ્રસંગે નવદંપતિને આશીર્વાદ આપવા માટે પધારવા અમારૂં ભાવભર્યું આમંત્રણ છે.',
      janTitle: 'જાન પ્રસ્થાન',
      janTime: 'સવારે ૫:૦૦ કલાકે',
      janVenue: 'બજરંગધામ, નવા રામજી મંદિર પાસે, ન્યુ સમા રોડ, વડોદરા થી',
      hastTitle: 'હસ્ત મેળાપ',
      hastTime: 'બપોરે ૧૨:૧૫ કલાકે',
      hastVenue: 'કિશન ફાર્મ એન્ડ પાર્ટી પ્લોટ, ભાટ ગામ, ગાંધીનગર',
      snehaTitle: '।। સ્નેહાધિન ।।',
      snehaL1: 'સ્વ. હીરાભાઈ નરસિંહભાઈ રામાણી',
      snehaL2: 'શ્રી ઈશ્વરભાઈ હીરાભાઈ રામાણી',
      snehaL3: 'શ્રી શૈલેષભાઈ હીરાભાઈ રામાણી',
      snehaL4: 'શ્રી સાગર ઈશ્વરભાઈ રામાણી',
      snehaL5: 'શ્રી ખુશાલ શૈલેષભાઈ રામાણી',
      snehaR1: 'ગં.સ્વ. લાભુબેન હીરાભાઈ રામાણી',
      snehaR2: 'અ.સૌ. જીતુબેન ઈશ્વરભાઈ રામાણી',
      snehaR3: 'અ.સૌ. રેખાબેન શૈલેષભાઈ રામાણી',
      snehaR4: 'નેન્સી સાગર રામાણી',
      snehaR5: 'અ.સૌ. ભાર્ગવી મિતાંગકુમાર હમીરાણી (દીકરી-જમાઈ)',
      snehaFamily: 'તથા રામાણી પરિવાર',
      tahukoText: 'ટહુકો : મામાનો પ્રેમ તો મને મળ્યો છે અપાર, હવે મામીનો પણ મળશે લાડ અને પ્યાર,\nઆ સુંદર સંબંધની ખુશીમાં જોડાજો સૌ, નાનકડા પાર્થિવનું આમંત્રણ સ્વીકારજો સૌ...',
      tahukoKids: 'પાર્થિવ, ક્રિવા, વિયાન',
      poemsEyebrow: 'હૃદયના ઊંડાણથી',
      poemsTitle: 'શુભેચ્છા અને ભાવનાના શબ્દો',
      poem1Title: 'મને ગમશે !',
      poem1S1: 'ઉતાવળો તો બહું છું,\nપણ તમારી રાહ જોવી મને ગમશે....',
      poem1S2: 'જિદ્દી તો બહું જ છું...\nપણ તમારી વાત માનવી મને ગમશે...',
      poem1S3: 'બેદરકાર તો બહું જ છું...\nપણ તમારી સંભાળ રાખવાનું મને ગમશે...',
      poem1S4: 'ટેવાયેલો છું... એકાંતમાં રહેવા માટે,\nપણ તમારો સાથ હંમેશા મને ગમશે...',
      poem1S5: 'બહું બધાં સપનાઓ છે આપણાં,\nપણ તમારી સાથે પૂરા કરવાનું મને ગમશે...',
      poem1S6: 'મારા ખુદનાં અસ્તિત્વને ભૂલીને,\nતમારામાં સમાઈ જવાનું મને ગમશે...',
      poem1Sig: '– મોહિત',
      poem2Title: 'પુત્રવધૂનું આગમન',
      poem2Body: 'પિતાના ઘરેથી વિદાય લઈ, સાસરીયાનું ઘર શોભાવવા આવજે,\nમાતા-પિતાનાં આશિષ લઈ, સાસુ-સસરાની લાડલી બનવા આવજે,\nવહુતો સહુ બને પણ, તું દીકરી બનીને આવજે...\nતારા આ શુભ આગમનથી હ્રદય અમારૂં ખીલી જશે...\nલખમાણી પરિવારના પ્રેમ ફૂલડા વીણી,\nરામાણી પરિવારને મહેંકાવવાને વહેલી તું આવજે....',
      poem2Sig: '– મમ્મી-પપ્પા',
      albumEyebrow: 'મધુર સ્મૃતિઓ',
      albumTitle: 'સાથે વિતાવેલી પળો',
      openPhoto1: 'છબીદર્શકમાં છબી ૧ / ૫ ખોલો',
      openPhoto2: 'છબીદર્શકમાં છબી ૨ / ૫ ખોલો',
      openPhoto3: 'છબીદર્શકમાં છબી ૩ / ૫ ખોલો',
      openPhoto4: 'છબીદર્શકમાં છબી ૪ / ૫ ખોલો',
      openPhoto5: 'છબીદર્શકમાં છબી ૫ / ૫ ખોલો',
      photo1Alt: 'મોહિત રામાણી નેવી બંધગલામાં અને શ્વેતા લખમાણી કોરલ લહેંગામાં એકબીજાને સ્મિત આપતા',
      photo2Alt: 'મોહિત રામાણી અને શ્વેતા લખમાણી ગુલાબી બોગનવેલિયા નીચે હાથમાં હાથ નાખીને ચાલતા',
      photo3Alt: 'શ્વેતા લખમાણીના સ્મિત સાથે મોહિત રામાણીનું નજીકનું છબીચિત્ર',
      photo4Alt: 'મોહિત રામાણી અને શ્વેતા લખમાણીનું બ્લેક એન્ડ વ્હાઇટ સ્નેહભર્યું છબીચિત્ર',
      photo5Alt: 'મોહિત રામાણી અને શ્વેતા લખમાણી બહાર હાથ પકડીને એકબીજાની નજીક ઊભેલા',
      footerCoupleAlt: 'મોહિત રામાણી અને શ્વેતા લખમાણીની સાથે છબી',
      footerDateVenue: 'ગુરૂવાર, તા. ૧૧/૦૨/૨૦૨૭ • બપોરે ૧૨:૧૫ કલાકે (IST) • કિશન ફાર્મ એન્ડ પાર્ટી પ્લોટ, ભાટ ગામ, ગાંધીનગર',
      footerLoveHeading: 'સ્નેહ અને આશીર્વાદ સહ — રામાણી પરિવાર',
      callNum1: 'કૉલ કરો: +૯૧ ૯૮૨૪૪ ૦૪૭૫૧',
      callNum2: 'કૉલ કરો: +૯૧ ૭૬૦૦૨ ૫૯૬૦૫',
      footerRsvp: 'વોટ્સએપ દ્વારા RSVP: +૯૧ ૯૮૨૪૪ ૦૪૭૫૧',
      waText: 'નમસ્તે, હું મોહિત રામાણી અને શ્વેતા લખમાણીના શુભવિવાહમાં ઉપસ્થિત રહીશ.',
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
      rsvpLink.href = 'https://wa.me/919824404751?text=' + encodeURIComponent(dict.waText);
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
     1. OPENING ENVELOPE REVEAL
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
    if (typeof revealVisibleElements === 'function') {
      requestAnimationFrame(revealVisibleElements);
    }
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
     2. COUNTDOWN TIMER IN FIXED +05:30 IST
     Thursday, 11 February 2027, 12:15 PM IST == 2027-02-11T06:45:00Z
     ======================================================================== */
  const targetUtcMs = Date.UTC(2027, 1, 11, 6, 45, 0);
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');
  const cdDisplay = document.getElementById('countdown-display');
  const justMarried = document.getElementById('just-married');

  function toGuDigits(str) {
    return String(str).replace(/\d/g, (d) => '૦૧૨૩૪૫૬૭૮૯'[d]);
  }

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
     3. ADD TO CALENDAR (.ics) — ALL GROOM-SIDE PDF EVENTS
     ======================================================================== */
  const mapsUrl = 'https://www.google.com/maps/place/Kishan+Farm+and+Party+Plot/@22.8720514,72.8778504,8z/data=!4m6!3m5!1s0x395e8175970b78f9:0x9213f8dd1b4bdcbd!8m2!3d23.1145226!4d72.634971!16s%2Fg%2F11f401ttjr?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D';
  const vadodaraRes = '45\\, Shivshakti Society\\, Near Nava Ramji Mandir\\, New Sama Road\\, Vadodara 390008';
  const bhojanLoc = 'Variya Prajapati Bhuvan\\, Opp. Swati Bus Stand\\, New Sama Road\\, Vadodara (2nd Floor Cut-Out Hall)';
  const garbaLoc = 'Variya Devi Mandir Ground\\, Near Bhagwatnagar Society\\, New Sama Road\\, Vadodara';
  const janLoc = 'Bajrangdham\\, Near Nava Ramji Mandir\\, New Sama Road\\, Vadodara';
  const weddingLoc = 'Kishan Farm & Partyplot\\, Bhat Gam\\, Gandhinagar';

  function toIcsUtc(year, month1Based, day, hourIst, minIst) {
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
      { uid: 'ganesh-sthapna-2027', summary: 'Ganesh Sthapna - Mohit Ramani & Shweta Lakhmani', start: toIcsUtc(2027, 2, 10, 8, 0), end: toIcsUtc(2027, 2, 10, 9, 0), loc: vadodaraRes, desc: '10 Feb 2027 | Wednesday | 08:00 AM IST' },
      { uid: 'mandap-muhurat-2027', summary: 'Mandap Muhurat - Mohit Ramani & Shweta Lakhmani', start: toIcsUtc(2027, 2, 10, 9, 0), end: toIcsUtc(2027, 2, 10, 10, 0), loc: vadodaraRes, desc: '10 Feb 2027 | Wednesday | 09:00 AM IST' },
      { uid: 'pah-pithi-2027', summary: 'Pah-Pithi (Haldi) - Mohit Ramani & Shweta Lakhmani', start: toIcsUtc(2027, 2, 10, 10, 0), end: toIcsUtc(2027, 2, 10, 11, 30), loc: vadodaraRes, desc: '10 Feb 2027 | Wednesday | 10:00 AM IST' },
      { uid: 'bhojan-afternoon-2027', summary: 'Bhojan Samarambh (Afternoon) - Mohit Ramani & Shweta Lakhmani', start: toIcsUtc(2027, 2, 10, 12, 0), end: toIcsUtc(2027, 2, 10, 14, 30), loc: bhojanLoc, desc: '10 Feb 2027 | Wednesday | 12:00 PM IST' },
      { uid: 'raas-garba-2027', summary: 'Raas Garba - Mohit Ramani & Shweta Lakhmani', start: toIcsUtc(2027, 2, 10, 16, 30), end: toIcsUtc(2027, 2, 10, 19, 0), loc: garbaLoc, desc: '10 Feb 2027 | Wednesday | 04:30 PM IST' },
      { uid: 'bhojan-evening-2027', summary: 'Bhojan Samarambh (Evening) - Mohit Ramani & Shweta Lakhmani', start: toIcsUtc(2027, 2, 10, 19, 0), end: toIcsUtc(2027, 2, 10, 21, 30), loc: bhojanLoc, desc: '10 Feb 2027 | Wednesday | 07:00 PM IST' },
      { uid: 'jan-prasthan-2027', summary: 'Jan Prasthan - Mohit Ramani & Shweta Lakhmani', start: toIcsUtc(2027, 2, 11, 5, 0), end: toIcsUtc(2027, 2, 11, 6, 30), loc: janLoc, desc: '11 Feb 2027 | Thursday | 05:00 AM IST' },
      { uid: 'hast-melap-2027', summary: 'Hast Melap - Mohit Ramani & Shweta Lakhmani', start: toIcsUtc(2027, 2, 11, 12, 15), end: toIcsUtc(2027, 2, 11, 15, 0), loc: weddingLoc, desc: '11 Feb 2027 | Thursday | 12:15 PM IST\\nDirections: ' + mapsUrl }
    ];

    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Mohit Ramani & Shweta Lakhmani//Groom Wedding Invite//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH'
    ];

    events.forEach((ev) => {
      lines.push(
        'BEGIN:VEVENT',
        'UID:' + ev.uid + '@mohitshwetagroom2027',
        'DTSTAMP:20261214T063000Z',
        'DTSTART:' + ev.start,
        'DTEND:' + ev.end,
        'SUMMARY:' + ev.summary,
        'LOCATION:' + ev.loc,
        'DESCRIPTION:' + ev.desc,
        'END:VEVENT'
      );
    });
    lines.push('END:VCALENDAR');

    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mohit-ramani-shweta-lakhmani-groom-wedding.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  /* ========================================================================
     4. PHOTO ALBUM LIGHTBOX
     ======================================================================== */
  const photos = [
    { src: 'photo1.jpg', alt: 'Mohit Ramani in navy bandhgala and Shweta Lakhmani in coral lehenga smiling at each other' },
    { src: 'photo2.JPG', alt: 'Mohit Ramani and Shweta Lakhmani walking arm in arm beneath pink bougainvillea' },
    { src: 'photo3.jpg', alt: 'Close-up portrait of Shweta Lakhmani smiling with Mohit Ramani beside her' },
    { src: 'photo4.jpg', alt: 'Black and white portrait of Mohit Ramani and Shweta Lakhmani embracing' },
    { src: 'photo5.jpg', alt: 'Mohit Ramani and Shweta Lakhmani touching foreheads and holding hands outdoors' }
  ];

  function attachCaseFallback(imgEl) {
    if (!imgEl) return;
    imgEl.addEventListener('error', () => {
      const current = imgEl.getAttribute('src') || '';
      if (!imgEl.dataset.caseFallback && /\.jpg$/i.test(current)) {
        imgEl.dataset.caseFallback = '1';
        imgEl.src = current.endsWith('.JPG')
          ? current.slice(0, -4) + '.jpg'
          : current.slice(0, -4) + '.JPG';
      }
    });
  }

  attachCaseFallback(document.querySelector('.photo-btn[data-index="1"] img'));

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  attachCaseFallback(lightboxImg);
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxStage = document.getElementById('lightbox-stage');
  let activePhotoIdx = 0;
  let lastTriggerBtn = null;
  let touchStartX = 0;

  function renderLightboxPhoto() {
    const item = photos[activePhotoIdx];
    const dict = translations[currentLang] || translations.en;
    const altKey = 'photo' + (activePhotoIdx + 1) + 'Alt';
    delete lightboxImg.dataset.caseFallback;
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
     5. WISH LANTERNS BUTTON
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
     6. SCROLL REVEAL OBSERVER
     ======================================================================== */
  const revealEls = document.querySelectorAll('.reveal');
  let revealIo = null;

  function revealVisibleElements() {
    const viewBottom = window.innerHeight + 120;
    revealEls.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= viewBottom) {
        el.classList.add('is-visible');
        if (revealIo) revealIo.unobserve(el);
      }
    });
  }

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    revealIo = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealIo.unobserve(entry.target);
        }
      });
    }, { rootMargin: '120px 0px', threshold: 0.01 });
    revealEls.forEach((el) => revealIo.observe(el));
    window.addEventListener('scroll', revealVisibleElements, { passive: true });
    revealVisibleElements();
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ========================================================================
     7. PAPER-PLANE S-CURVE FLIGHT PATH + HERO PARALLAX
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
     8. PETALS, SUBTLE GLITTER & CANDLE-GLOW CURSOR
     ======================================================================== */
  let ambientStarted = false;

  function initAmbientEffects() {
    if (ambientStarted || prefersReducedMotion) return;
    ambientStarted = true;

    const isMobile = window.innerWidth < 600;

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
