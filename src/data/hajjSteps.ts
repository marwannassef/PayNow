import { HajjStep, UmrahStep } from '../types';

export const hajjSteps: HajjStep[] = [
  {
    id: 1,
    title: 'Ihram',
    titleAr: 'الإحرام',
    description: 'Put on the Ihram garments (two white unstitched cloths for men, regular modest clothing for women) at the Miqat. Make the intention (niyyah) for Hajj and recite the Talbiyah.',
    duas: [
      'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ لَا شَرِيكَ لَكَ\n(Labbayk Allahumma labbayk, labbayk la sharika laka labbayk, innal-hamda wan-ni\'mata laka wal-mulk, la sharika lak)',
    ],
    icon: '🤍',
  },
  {
    id: 2,
    title: 'Arrival in Makkah - Tawaf Al-Qudum',
    titleAr: 'الطواف القدوم',
    description: 'Upon arriving in Makkah, perform the arrival Tawaf (Tawaf al-Qudum). Circumambulate the Kaaba seven times counterclockwise, starting and ending at the Black Stone (Hajar al-Aswad).',
    duas: [
      'بِسْمِ اللَّهِ اللَّهُ أَكْبَرُ\n(Bismillah, Allahu Akbar) - when starting Tawaf',
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ\n(Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhab an-nar)',
    ],
    icon: '🕋',
  },
  {
    id: 3,
    title: "Sa'i between Safa and Marwa",
    titleAr: 'السعي بين الصفا والمروة',
    description: "Walk seven times between the hills of Safa and Marwa, commemorating Hajar's search for water for her son Ismail. Start at Safa and end at Marwa.",
    duas: [
      'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ\n(Recite this verse when starting at Safa)',
      'اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ\n(Allahu Akbar x3, walillahil-hamd)',
    ],
    icon: '🏃',
  },
  {
    id: 4,
    title: '8th Dhul Hijjah - Mina',
    titleAr: 'يوم التروية - منى',
    description: 'On the 8th of Dhul Hijjah (Yawm at-Tarwiyah), travel to Mina. Pray Dhuhr, Asr, Maghrib, Isha, and Fajr in Mina, each in its correct time.',
    duas: [
      'Continue reciting the Talbiyah frequently',
      'Make abundant dhikr, dua, and read Quran',
    ],
    icon: '⛺',
  },
  {
    id: 5,
    title: '9th Dhul Hijjah - Arafat (The Pillar of Hajj)',
    titleAr: 'يوم عرفة - الوقوف بعرفات',
    description: "On the 9th of Dhul Hijjah, travel from Mina to Arafat after sunrise. Stay at Arafat until sunset - this is the most important pillar of Hajj. Pray Dhuhr and Asr together (qasr). Make dua, dhikr, and seek forgiveness.",
    duas: [
      'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ\n(La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamd wa huwa ala kulli shayin qadir)',
      'اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي\n(Allahumma innaka afuwwun karimun tuhibbul-afwa fa\'fu anni)',
    ],
    icon: '🌄',
  },
  {
    id: 6,
    title: 'Muzdalifah',
    titleAr: 'المزدلفة',
    description: 'After sunset on the 9th, proceed from Arafat to Muzdalifah. Pray Maghrib and Isha combined. Spend the night there. Collect pebbles for stoning (49 or 70 pebbles). After Fajr, perform the morning dhikr until dawn.',
    duas: [
      'اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ',
      'Make abundant dua facing the Qibla after Fajr',
    ],
    icon: '🌙',
  },
  {
    id: 7,
    title: '10th Dhul Hijjah - Eid Day (Stoning, Sacrifice, Shaving)',
    titleAr: 'يوم النحر - رمي جمرة العقبة والنحر والحلق',
    description: 'Return to Mina before sunrise. Stone the large Jamrat (Jamrat al-Aqabah) with 7 pebbles. Then slaughter the sacrifice (Hady). Then shave or cut hair (men shave, women cut a small portion). This partial Ihram release occurs.',
    duas: [
      'بِسْمِ اللَّهِ اللَّهُ أَكْبَرُ\n(Say this with each pebble throw)',
      'اللَّهُمَّ اجْعَلْهُ حَجًّا مَبْرُورًا وَذَنْبًا مَغْفُورًا وَسَعْيًا مَشْكُورًا',
    ],
    icon: '🪨',
  },
  {
    id: 8,
    title: 'Tawaf Al-Ifadah (Tawaf Al-Ziyarah)',
    titleAr: 'طواف الإفاضة',
    description: 'Return to Makkah and perform the Tawaf al-Ifadah (obligatory circumambulation). This is a pillar of Hajj. Followed by Sa\'i if not done before.',
    duas: [
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
      'سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ',
    ],
    icon: '🕋',
  },
  {
    id: 9,
    title: '11th-13th Dhul Hijjah - Days of Tashreeq',
    titleAr: 'أيام التشريق - رمي الجمرات',
    description: 'Return to Mina. On 11th and 12th (and optionally 13th), stone all three Jamarat in order: Small, Medium, and Large, with 7 pebbles each after Zawal (midday). Those who leave on the 12th must leave before sunset.',
    duas: [
      'بِسْمِ اللَّهِ اللَّهُ أَكْبَرُ (with each pebble)',
      'Make dua after stoning the small and medium Jamarat (facing Qibla)',
    ],
    icon: '🕌',
  },
  {
    id: 10,
    title: 'Tawaf Al-Wada (Farewell Tawaf)',
    titleAr: 'طواف الوداع',
    description: 'Before leaving Makkah, perform the Farewell Tawaf (Tawaf al-Wada). This is wajib (obligatory). The last thing the pilgrim does before departing should be circling the Kaaba.',
    duas: [
      'اللَّهُمَّ الْبَيْتُ بَيْتُكَ وَالْعَبْدُ عَبْدُكَ وَابْنُ عَبْدِكَ وَابْنُ أَمَتِكَ',
      'Make heartfelt dua and bid farewell to the Kaaba',
    ],
    icon: '👋',
  },
];

export const umrahSteps: UmrahStep[] = [
  {
    id: 1,
    title: 'Ihram',
    titleAr: 'الإحرام',
    description: "Put on the Ihram garments at the Miqat. Make the intention (niyyah) for Umrah: 'Labbayk Allahumma Umrah'. Recite the Talbiyah continuously until you see the Kaaba.",
    duas: [
      'لَبَّيْكَ اللَّهُمَّ عُمْرَةً\n(Labbayk Allahumma umrah - Intention for Umrah)',
      'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ\n(Continue reciting Talbiyah)',
    ],
    icon: '🤍',
  },
  {
    id: 2,
    title: 'Tawaf',
    titleAr: 'الطواف',
    description: 'Upon entering Masjid al-Haram, proceed to the Kaaba and perform Tawaf. Circumambulate the Kaaba seven times counterclockwise. Men should perform Idtibaa (draping ihram under right arm) and Raml (brisk walk) in first 3 rounds.',
    duas: [
      'بِسْمِ اللَّهِ اللَّهُ أَكْبَرُ (when starting each round at Black Stone)',
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ (between Yemeni Corner and Black Stone)',
    ],
    icon: '🕋',
  },
  {
    id: 3,
    title: 'Prayer at Maqam Ibrahim',
    titleAr: 'الصلاة عند مقام إبراهيم',
    description: 'After completing Tawaf, pray two rakats behind Maqam Ibrahim (or anywhere in the Masjid if crowded). Recite Al-Kafirun in first rakat and Al-Ikhlas in second rakat.',
    duas: [
      'وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى (recite this when approaching Maqam Ibrahim)',
    ],
    icon: '🙏',
  },
  {
    id: 4,
    title: 'Zamzam Water',
    titleAr: 'شرب ماء زمزم',
    description: "Drink Zamzam water while facing the Qibla. It is sunnah to drink to one's fill. Make dua while drinking as this is a blessed moment.",
    duas: [
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا وَاسِعًا وَشِفَاءً مِنْ كُلِّ دَاءٍ\n(Allahumma inni as\'aluka ilman nafi\'an wa rizqan wasi\'an wa shifa\'an min kulli da\')',
    ],
    icon: '💧',
  },
  {
    id: 5,
    title: "Sa'i between Safa and Marwa",
    titleAr: 'السعي بين الصفا والمروة',
    description: "Walk seven times between Safa and Marwa. Start at Safa, recite the dua, then walk to Marwa (one trip). Continue until you complete 7 trips ending at Marwa. Men should jog between the green markers.",
    duas: [
      'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ ۖ فَمَنْ حَجَّ الْبَيْتَ أَوِ اعْتَمَرَ فَلَا جُنَاحَ عَلَيْهِ أَنْ يَطَّوَّفَ بِهِمَا',
      'أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ\n(Abda\'u bima bada\'allahu bih)',
      'لَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ\n(at top of Safa and Marwa)',
    ],
    icon: '🏃',
  },
  {
    id: 6,
    title: 'Halq or Taqsir (Shaving/Trimming Hair)',
    titleAr: 'الحلق أو التقصير',
    description: 'After completing Sa\'i, men should shave (Halq) or trim (Taqsir) their hair. Shaving is more rewarding. Women should cut a small portion (fingertip length) from their hair. This completes the Umrah and exits Ihram.',
    duas: [
      'اللَّهُمَّ اغْفِرْ لِلْمُحَلِّقِينَ\n(Allahumma ighfir lil-muhalliqin) - Dua the Prophet made for those who shave',
    ],
    icon: '✂️',
  },
];
