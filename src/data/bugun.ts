// Bugungi Buxoro. Har bir mavzu /bugun/<slug>/ sahifasida ochiladi.
// Raqamlar 2026-yil dekabr holatiga ko‘ra, rasmiy e’lonlar va matbuot xabarlaridan olingan (har sahifada manba havolalari bor).
// Rejalar reja sifatida yozilgan — amalga oshgan natija emas.
import type { Entry } from './entry';

export const bugun: Entry[] = [
  {
    slug: 'aholi-va-shahar',
    title: 'Aholi va shahar rejasi',
    kicker: '289 ming → 385 ming (2043)',
    photo: 'chor-minor',
    summary: '2026-yil iyulda Buxoroning 2043-yilgacha mo‘ljallangan bosh rejasi tasdiqlandi: shahar maydoni bir yarim barobar kengayadi.',
    lead: '2026-yil 23-iyulda Vazirlar Mahkamasi Buxoro shahrining 2043-yilgacha mo‘ljallangan bosh rejasini tasdiqladi. Unga ko‘ra, shahar aholisi va maydoni sezilarli darajada o‘sadi, tarixiy markaz esa alohida muhofaza ostida qoladi.',
    facts: [
      ['Bosh reja tasdiqlangan', '2026-yil 23-iyul'],
      ['Reja muddati', '2043-yilgacha'],
      ['Aholi (hozir)', '289,2 ming kishi'],
      ['Aholi (2043, reja)', '385 ming kishi'],
      ['Shahar maydoni (hozir)', '7 966,78 gektar'],
      ['Shahar maydoni (reja)', '11 847,06 gektar'],
    ],
    sections: [
      {
        h: 'Bosh reja nimani belgilaydi',
        p: [
          'Yangi bosh reja 2007-yilda qabul qilingan va 2030-yilgacha mo‘ljallangan avvalgi hujjat o‘rnini egalladi. Unda shahar aholisi 289,2 ming kishidan 385 ming kishiga yetishi, shahar hududi esa 7 966,78 gektardan 11 847,06 gektarga kengayishi ko‘zda tutilgan.',
          'Reja uy-joy fondini ko‘paytirish, maktab, bog‘cha va shifoxonalar tarmog‘ini kengaytirish, muhandislik tarmoqlarini yangilashni nazarda tutadi. Jamoat transporti tizimi yiliga 163,8 million yo‘lovchigacha tashiy oladigan darajaga yetkazilishi rejalashtirilgan.',
        ],
      },
      {
        h: 'Yangi mavzelar',
        p: [
          '2026-yilda e’lon qilingan loyihalarga ko‘ra, Buxoro tumanidagi Rabotak mahallasida 63 gektar maydonda 10 mingdan ortiq xonadonli zamonaviy turar joy majmuasi barpo etiladi. Shuningdek, yangi ma’muriy markaz va Buxoro davlat universitetining yangi kampusi qurilishi rejalashtirilgan.',
          'Viloyat hokimligiga bosh rejani amalga oshirish dasturini ishlab chiqish va shahar chegaralarini qayta ko‘rib chiqish bo‘yicha taklif kiritish topshirilgan.',
        ],
      },
      {
        h: 'Tarixiy markaz bilan bog‘liq shart',
        p: [
          'Bosh rejaga ko‘ra, tarixiy markaz yoki uning muhofaza (bufer) hududiga ta’sir qiladigan har qanday o‘zgarish O‘zbekistonning YUNESKO ishlari bo‘yicha Milliy komissiyasi orqali YUNESKO Butunjahon merosi markazi bilan kelishilishi shart.',
          'Bu raqamlar tasdiqlangan reja ko‘rsatkichlari bo‘lib, ular 2043-yilgacha bosqichma-bosqich amalga oshirilishi kutiladi.',
        ],
      },
    ],
    lists: [{ h: 'Shu mavzuda', items: ['Merosni asrash', 'Transport va yo‘llar', 'Mustaqillik davri'] }],
    manbalar: [],
    links: [
      { label: 'UzDaily: Buxoro bosh rejasi 2043-yilgacha tasdiqlandi', url: 'https://www.uzdaily.uz/en/uzbekistan-approves-bukhara-master-plan-through-2043/' },
      { label: 'Kursiv: Buxoroni kengaytirish rejasi', url: 'https://uz.kursiv.media/en/2026-07-25/uzbekistan-approves-major-bukhara-expansion-and-development-plan/' },
      { label: 'Hukumat portali: Buxoro viloyati uchun yangi loyihalar', url: 'https://gov.uz/en/news/view/77479' },
    ],
  },
  {
    slug: 'turizm',
    title: 'Turizm',
    kicker: '19 loyiha · 3 mlrd dollar',
    photo: 'labi-hovuz',
    summary: 'Buxoroga yiliga millionlab sayyoh keladi. 2026-yilda umumiy qiymati 3 mlrd dollarlik 19 ta yirik turizm loyihasi boshlandi.',
    lead: 'Turizm — bugungi Buxoro iqtisodiyotining yetakchi tarmoqlaridan biri. So‘nggi yillarda sayyohlar soni keskin oshdi, 2026-yilda esa yirik turizm markazlari, mehmonxonalar va kongress-xoll qurilishi boshlandi.',
    facts: [
      ['Xorijiy sayyohlar (2024)', '1 745 200 dan ortiq (shahar bo‘yicha)'],
      ['Turizm eksporti (2024)', '435,3 mln dollar'],
      ['Tashriflar (2025, viloyat)', 'Taxminan 7,5 mln, shundan 2,7 mln dan ortig‘i xorijlik'],
      ['Yirik loyihalar (2026)', '19 ta, umumiy 3 mlrd dollar'],
      ['Turistik mavsum', '4 oydan 6 oyga uzaytirilgan'],
      ['Maqsad', '7 mln xorijiy sayyoh'],
    ],
    sections: [
      {
        h: 'Sayyohlar oqimi',
        p: [
          'Rasmiy ma’lumotlarga ko‘ra, 2024-yilda Buxoro shahriga 1 million 745 mingdan ortiq xorijiy sayyoh tashrif buyurgan, turizm xizmatlari eksporti 435,3 million dollarni tashkil etgan. Shu yili shaharda 17 ta mehmonxona, 15 ta hostel va 42 ta oilaviy mehmon uyi ishga tushirilgan.',
          'Viloyat hokimligi ma’lumotiga ko‘ra, 2025-yilda viloyatga tashrif buyurganlar soni taxminan 7,5 million kishini, shundan xorijiy sayyohlar 2,7 milliondan ortiqni tashkil etgan. Bu 2016-yilga nisbatan qariyb 15 barobar ko‘p.',
        ],
      },
      {
        h: '2026-yilgi loyihalar',
        p: [
          '2026-yil 3-noyabrda Buxoroda umumiy qiymati 3 milliard dollarlik 19 ta yirik turizm loyihasi boshlangani e’lon qilindi. Ular orasida qiymati 105 million dollarlik yangi turizm markazi bor — u yiliga qo‘shimcha 2 milliondan ortiq sayyoh jalb etishi kutilmoqda.',
          'Gulchorbog‘ mahallasida ko‘rgazma zali, amfiteatr va mehmonxonalardan iborat, qiymati 80 million dollarlik yana bir majmua rejalashtirilgan. Kongress-xoll va ikkita mehmonxona qurilishi (umumiy 136,6 million dollar) davom etmoqda.',
          '2026-yil davomida 73 ta yangi joylashtirish maskani ochish va 15 ta yangi turoperator tashkil etish belgilangan. Turistik mavsum 4 oydan 6 oyga uzaytirilgan.',
        ],
      },
      {
        h: 'Maqsadlar',
        p: [
          'Mas’ullarga xorijiy sayyohlar sonini 7 millionga yetkazish vazifasi qo‘yilgan. Bu — belgilangan maqsad; unga erishish yangi mehmonxonalar, aeroport va transport loyihalarining o‘z vaqtida bitishiga bog‘liq.',
          'Turizm o‘sishi bilan birga tarixiy markazni asrash masalasi ham dolzarb: sayyohlar oqimini boshqarish va raqamli chipta tizimini joriy etish rejalashtirilgan.',
        ],
      },
    ],
    lists: [{ h: 'Shu mavzuda', items: ['Merosni asrash', 'Transport va yo‘llar', 'Madaniy hayot va festivallar'] }],
    manbalar: [],
    links: [
      { label: 'O‘zA: 2024-yilda Buxoroga kelgan sayyohlar', url: 'https://uza.uz/en/posts/about-6-million-tourists-visited-bukhara-in-2024_684240' },
      { label: 'Buxoro viloyati hokimligi: yangi mehmonxona va 2025-yil ko‘rsatkichlari', url: 'https://gov.uz/oz/buxoro/news/view/172373' },
      { label: 'Daryo: 105 mln dollarlik turizm markazi (2026-yil noyabr)', url: 'https://daryo.uz/en/2026/11/04/uzbekistan-develops-105mn-tourism-center-in-bukhara-targeting-over-2mn-additional-tourists/' },
      { label: 'Daryo: xorijiy sayyohlar sonini 7 mln ga yetkazish maqsadi', url: 'https://daryo.uz/en/2026/11/04/uzbekistan-aims-to-double-foreign-tourist-arrivals-in-bukhara-to-7mn/' },
    ],
  },
  {
    slug: 'transport',
    title: 'Transport va yo‘llar',
    kicker: 'Toshkentdan 3 soat 47 daqiqa',
    photo: 'afrosiyob',
    summary: '“Afrosiyob” tezyurar poyezdi, Xivagacha elektrlashtirilgan temir yo‘l va qurilayotgan yangi xalqaro aeroport.',
    lead: 'Buxoro Toshkent va Samarqand bilan tezyurar temir yo‘l orqali bog‘langan, 2026-yildan Xiva yo‘nalishida ham tezyurar elektr poyezdlar qatnaydi. Shahar uchun yangi xalqaro aeroport majmuasi loyihasi amalga oshirilmoqda.',
    facts: [
      ['“Afrosiyob” ilk reysi', '2016-yil 25-avgust'],
      ['Muntazam qatnov', '2016-yil 15-sentabrdan'],
      ['Toshkent — Buxoro', 'Taxminan 3 soat 47 daqiqa'],
      ['Buxoro — Xiva yo‘li', '465 km, elektrlashtirilgan'],
      ['Aeroport yo‘lovchilari (2025)', '574 036 kishi'],
      ['Yangi aeroport loyihasi', 'Taxminan 300 mln dollar'],
    ],
    sections: [
      {
        h: 'Tezyurar temir yo‘l',
        p: [
          '“Afrosiyob” tezyurar poyezdi Toshkent — Buxoro yo‘nalishida ilk bor 2016-yil 25-avgustda qatnagan, 15-sentabrdan esa muntazam qatnov yo‘lga qo‘yilgan. O‘shanda poyezd Toshkentdan soat 08:00 da jo‘nab, Buxoroga 11:47 da yetib kelgan.',
          'Bu yo‘nalish Samarqand orqali o‘tadi, shuning uchun sayyohlar uch tarixiy shaharni — Toshkent, Samarqand va Buxoroni bir kunda bog‘lay oladi.',
        ],
      },
      {
        h: 'Xiva yo‘nalishi',
        p: [
          'Uzunligi 465 kilometr bo‘lgan Buxoro — Urganch — Xiva temir yo‘lini elektrlashtirish ishlari yakunlangan. 2026-yil 9-sentabrdan Xiva — Buxoro yo‘nalishida tezyurar elektr poyezdlar qatnay boshladi.',
          'Shu tariqa Buxoro Samarqand va Xiva oralig‘idagi asosiy bog‘lovchi bekatga aylandi.',
        ],
      },
      {
        h: 'Aeroport va avtomobil yo‘llari',
        p: [
          'Buxoro xalqaro aeroporti 2025-yilda 574 036 yo‘lovchiga xizmat ko‘rsatgan. Davlat-xususiy sheriklik asosida yangi aeroport majmuasini qurish loyihasi amalga oshirilmoqda: uning terminali xalqaro reyslarda soatiga 1 200, ichki reyslarda 400 yo‘lovchiga mo‘ljallangan. Loyiha qiymati taxminan 300 million dollar deb baholangan.',
          'Yangi aeroportni ishga tushirish muddati bir necha bor o‘zgargan; 2026-yil noyabrdagi xabarlarga ko‘ra, uni kelgusi Mustaqillik bayramigacha topshirish rejalashtirilgan.',
          'Bundan tashqari, viloyatning tranzit salohiyatini uch barobar oshirish uchun umumiy qiymati 565 million dollarlik yettita yo‘l loyihasi rejalashtirilgan.',
        ],
      },
    ],
    lists: [{ h: 'Shu mavzuda', items: ['Turizm', 'Aholi va shahar rejasi', 'Buxoro amirligi davri (1888-yil — temir yo‘l)'] }],
    manbalar: [],
    links: [
      { label: 'UzDaily: “Afrosiyob” Toshkent — Buxoro yo‘nalishida (2016)', url: 'https://www.uzdaily.uz/en/high-speed-train-afrosiyob-starts-to-run-on-route-tashkent-bukhara-15-09-2016/' },
      { label: 'Daryo: Xiva — Buxoro yo‘nalishida tezyurar poyezdlar (2026-yil sentabr)', url: 'https://daryo.uz/2026/09/08/uzbekistan-introduces-chinese-high-speed-trains-on-khivabukhara-route-from-september-9/' },
      { label: 'Daryo: Buxoro aeroporti terminali loyihasi', url: 'https://daryo.uz/en/2026/04/11/uzbekistan-plans-terminal-capacity-of-1200-passengers-per-hour-in-bukhara-airport-project/' },
      { label: 'Daryo: aeroportni topshirish muddati (2026-yil noyabr)', url: 'https://daryo.uz/en/2026/11/04/uzbekistan-to-commission-300mn-bukhara-airport-by-independence-day/' },
    ],
  },
  {
    slug: 'talim-va-ilm',
    title: 'Ta’lim va ilm',
    kicker: '117,7 ming talaba (viloyat)',
    photo: 'buxdu',
    summary: 'Buxoro viloyati talabalar soni bo‘yicha mamlakatda Toshkent shahridan keyin ikkinchi o‘rinda.',
    lead: 'Ilm an’anasi Buxoroda bugun ham davom etmoqda. 2025/2026 o‘quv yili boshida viloyat oliy ta’lim muassasalarida 117,7 ming talaba tahsil olgan — bu Toshkent shahridan keyingi ikkinchi ko‘rsatkich.',
    facts: [
      ['Talabalar soni (viloyat)', '117,7 ming (2025/2026 o‘quv yili boshi)'],
      ['Mamlakatdagi o‘rni', 'Toshkent shahridan keyin 2-o‘rin'],
      ['Buxoro davlat universiteti', '1930-yilda tashkil etilgan'],
      ['Universitet maqomi', '1992-yildan'],
      ['BuxDU talabalari', '20,5 mingdan ortiq (2025)'],
      ['Diniy ta’lim', 'Mir Arab madrasasi (1536-yildan)'],
    ],
    sections: [
      {
        h: 'Buxoro davlat universiteti',
        p: [
          'Shaharning eng yirik oliygohi 1930-yilda pedagogika instituti sifatida ochilgan va 1992-yilda universitet maqomini olgan. Universitetning 2025-yilgi ma’lumotiga ko‘ra, unda 20,5 mingdan ortiq talaba tahsil oladi.',
          '2026-yilda e’lon qilingan rejalarga ko‘ra, universitet uchun yangi kampus qurilishi ko‘zda tutilgan.',
        ],
      },
      {
        h: 'Boshqa oliygohlar',
        p: [
          'Buxoroda Abu Ali ibn Sino nomidagi Buxoro davlat tibbiyot instituti, muhandislik-texnologiya instituti va boshqa oliy ta’lim muassasalari faoliyat yuritadi. Tibbiyot institutining buyuk tabib nomi bilan atalishi shaharning ilmiy merosiga hurmat ramzidir.',
          'Statistika qo‘mitasi ma’lumotiga ko‘ra, 2025/2026 o‘quv yili boshida Buxoro viloyati oliygohlarida 117,7 ming kishi tahsil olgan. Bu ko‘rsatkich bo‘yicha viloyat mamlakat hududlari orasida Toshkent shahridan keyin ikkinchi o‘rinni egallagan.',
        ],
      },
      {
        h: 'Diniy ta’lim an’anasi',
        p: [
          'Poi Kalon ansamblidagi Mir Arab madrasasi 1536-yildan beri ilm dargohi bo‘lib kelmoqda. U 1946-yilda qayta ochilganidan buyon uzluksiz faoliyat yuritadi va bugun ham islomiy ta’lim beradi.',
          'Shu tariqa Buxoroda zamonaviy universitetlar va besh asrlik madrasa yonma-yon ishlaydi.',
        ],
      },
    ],
    lists: [{ h: 'Shu mavzuda', items: ['Mir Arab madrasasi', 'Abu Ali ibn Sino', 'Ulug‘bek madrasasi'] }],
    manbalar: [],
    links: [
      { label: 'Statistika qo‘mitasi: talabalar soni hududlar kesimida', url: 'https://stat.uz/en/press-center/news-of-committee/69092-talabalar-statistikasi-talim-bos-ichi-va-ududlar-kesimidagi-ta-simot-4' },
      { label: 'Buxoro davlat universiteti: tarixi', url: 'https://buxdu.uz/en/28-university-history/128/128-bukhara-state-university-in-the-years-of-independence/' },
      { label: 'BuxDU 2025-yilgi ma’lumotnomasi (PDF)', url: 'https://abit.buxdu.uz/wp-content/uploads/2026/06/prospekt-2025-ENG_compressed.pdf' },
    ],
  },
  {
    slug: 'iqtisodiyot',
    title: 'Iqtisodiyot va investitsiya',
    kicker: '145 loyiha · 7,8 mlrd dollar',
    photo: 'toqi',
    summary: '2026-yilda viloyatda 7,8 mlrd dollarlik 145 ta loyiha ishlab chiqildi; to‘qqiz yilda 9,5 mlrd dollar xorijiy investitsiya jalb etilgan.',
    lead: 'Buxoro viloyati iqtisodiyoti so‘nggi yillarda yirik investitsiya loyihalari hisobiga o‘smoqda. 2026-yil uchun xorijiy investitsiya, eksport va yalpi hududiy mahsulot bo‘yicha aniq maqsadlar belgilangan.',
    facts: [
      ['Xorijiy investitsiya maqsadi (2026)', '3,3 mlrd dollar'],
      ['Eksport maqsadi (2026)', '1,5 mlrd dollar'],
      ['YHM maqsadi (2026)', '102,1 trln so‘m (+9,1%)'],
      ['2026-yil 1-yarmi', '4,6 mlrd dollarlik 103 ta loyiha amalga oshirilmoqda'],
      ['2026-yil 3-noyabr', '7,8 mlrd dollarlik 145 ta loyiha'],
      ['To‘qqiz yilda', '9,5 mlrd dollar xorijiy investitsiya'],
    ],
    sections: [
      {
        h: '2026-yil uchun maqsadlar',
        p: [
          '2026-yil 2-aprelda Prezident ishtirokidagi yig‘ilishda Buxoro viloyati uchun shu yilga maqsadlar belgilandi: 3,3 milliard dollar xorijiy investitsiya jalb etish, eksportni 1,5 milliard dollarga yetkazish va umumiy qiymati 9,2 milliard dollarlik loyihalarni amalga oshirish.',
          'Yalpi hududiy mahsulot hajmini 102,1 trillion so‘mga yetkazish — o‘tgan yilga nisbatan 9,1 foiz o‘sish ko‘zda tutilgan. Kambag‘allik darajasini 2 foizgacha tushirish vazifasi ham qo‘yilgan.',
        ],
      },
      {
        h: 'Yil davomidagi natijalar',
        p: [
          'Rasmiy ma’lumotlarga ko‘ra, 2026-yilning birinchi yarmida viloyatda umumiy qiymati 4,6 milliard dollarlik 103 ta investitsiya loyihasi amalga oshirilgan, yarim yilda 1,3 milliard dollar xorijiy investitsiya jalb etilgan.',
          '2026-yil 3-noyabrda Buxoroda o‘tgan marosimda turli tarmoqlar bo‘yicha 7,8 milliard dollarlik 145 ta loyiha taqdim etildi: shundan 654 million dollarlik 55 ta loyiha ishga tushirildi, 7,1 milliard dollarlik 90 ta loyihaning qurilishi boshlandi.',
          'Shu marosimda so‘nggi to‘qqiz yilda viloyatga 9,5 milliard dollar xorijiy investitsiya jalb etilgani ta’kidlandi.',
        ],
      },
      {
        h: 'Asosiy tarmoqlar',
        p: [
          'Viloyat iqtisodiyotida an’anaviy ravishda tabiiy gaz qazib olish, neftni qayta ishlash, to‘qimachilik va qishloq xo‘jaligi yetakchi o‘rin tutadi. So‘nggi yillarda ularga turizm va xizmat ko‘rsatish sohasi qo‘shildi.',
          'Yuqoridagi raqamlarning bir qismi — belgilangan maqsad va boshlangan loyihalar; ularning yakuniy natijasi keyingi yillarda ma’lum bo‘ladi.',
        ],
      },
    ],
    lists: [{ h: 'Shu mavzuda', items: ['Turizm', 'Aholi va shahar rejasi', 'Hunarmandchilik'] }],
    manbalar: [],
    links: [
      { label: 'Kun.uz: Buxoro uchun 2026-yilgi maqsadlar', url: 'https://kun.uz/en/news/2026/04/03/bukhara-targets-33-billion-in-foreign-investment-aims-to-slash-poverty-to-2-percent' },
      { label: 'Daryo: 2026-yil birinchi yarmidagi investitsiyalar', url: 'https://daryo.uz/en/2026/08/13/uzbekistans-bukhara-region-attracts-13bn-in-foreign-investment-in-first-half-of-2026/' },
      { label: 'Daryo: 2026-yil 3-noyabrdagi loyihalar', url: 'https://daryo.uz/en/2026/11/03/uzbekistan-launches-654mn-worth-of-projects-in-bukhara-begins-construction-of-another-7-1bn/' },
      { label: 'Prezident matbuot xizmati: Buxoro viloyati bo‘yicha yig‘ilish', url: 'https://president.uz/en/lists/view/9069' },
    ],
  },
  {
    slug: 'merosni-asrash',
    title: 'Merosni asrash',
    kicker: 'YUNESKO ro‘yxatida 1993-yildan',
    photo: 'kalon-masjidi',
    summary: 'Tarixiy markaz 216 gektar maydonda YUNESKO muhofazasida. Yangi qurilishlar YUNESKO bilan kelishiladi.',
    lead: 'Buxoroning tarixiy markazi 1993-yildan YUNESKOning Butunjahon merosi ro‘yxatida. Shahar o‘sib, sayyohlar ko‘paygani sari obidalarni va eski mahallalar muhitini asrash eng muhim vazifalardan biriga aylanmoqda.',
    facts: [
      ['Ro‘yxatga kiritilgan', '1993-yil'],
      ['Meros hududi', '216 gektar'],
      ['Muhofaza (bufer) hududi', '339 gektar'],
      ['YUNESKOning so‘nggi qarori', '2025-yil (47-sessiya)'],
      ['Yangi tizim', 'Merosga ta’sirni baholash (2026)'],
    ],
    sections: [
      {
        h: 'Meros hududi',
        p: [
          'YUNESKO hujjatlariga ko‘ra, meros obyekti 216 gektar, uning atrofidagi muhofaza hududi 339 gektarni tashkil etadi. Bu hududda 140 dan ortiq me’moriy yodgorlik va an’anaviy mahallalar joylashgan.',
          'YUNESKO Buxoroni X–XVII asrlar shaharsozligi yaxlit saqlangan, Markaziy Osiyodagi o‘rta asr shahrining eng to‘liq namunasi sifatida baholagan.',
        ],
      },
      {
        h: 'YUNESKO tavsiyalari',
        p: [
          'Butunjahon merosi qo‘mitasi so‘nggi yillarda Buxoro bo‘yicha bir necha qaror qabul qilgan. Ularda tarixiy markaz uchun boshqaruv rejasini shahar bosh rejasi bilan uyg‘unlashtirish, meros hududi va muhofaza zonasidagi qurilishlarni qat’iy nazorat qilish so‘ralgan.',
          '2023–2024-yillarda qo‘mita muhofaza hududida rejalashtirilgan yirik turizm loyihasi yuzasidan qo‘shimcha ma’lumot taqdim etishni so‘ragan. Rejalar tasdiqlanguncha bu hududda yangi qurilishlarga cheklov amal qilgan.',
        ],
      },
      {
        h: '2026-yildagi choralar',
        p: [
          '2026-yilda tasdiqlangan shahar bosh rejasiga tarixiy markazga ta’sir qiladigan o‘zgarishlarni YUNESKO bilan kelishish sharti kiritildi. Tarixiy markaz uchun alohida boshqaruv tizimi joriy etish va “turistik mahallalar” tashkil qilish e’lon qilindi.',
          'Mamlakat miqyosida tarixiy shaharlar — Buxoro, Samarqand, Xiva va Shahrisabz uchun merosga ta’sirni baholash tizimi joriy etilmoqda. Sayyohlar oqimini boshqarish, raqamli chipta va zarur joylarda tashriflar sonini cheklash rejalashtirilgan.',
        ],
      },
    ],
    lists: [{ h: 'Shu mavzuda', items: ['Aholi va shahar rejasi', 'Turizm', 'Mustaqillik davri'] }],
    manbalar: [],
    links: [
      { label: 'YUNESKO: Buxoro tarixiy markazi', url: 'https://whc.unesco.org/en/list/602/' },
      { label: 'YUNESKO: Buxoro bo‘yicha hujjatlar va qarorlar', url: 'https://whc.unesco.org/en/list/602/documents' },
      { label: 'Daryo: tarixiy markazni YUNESKO talablariga moslash (2026-yil aprel)', url: 'https://daryo.uz/en/2026/04/03/uzbekistans-bukhara-development-to-align-with-unesco-standards-in-historical-center/' },
      { label: 'Kun.uz: tarixiy markaz uchun bosh va boshqaruv rejalari (2024)', url: 'https://kun.uz/en/news/2024/03/16/master-and-management-plans-to-be-adopted-to-protect-historical-center-of-bukhara' },
    ],
  },
  {
    slug: 'madaniy-hayot',
    title: 'Madaniy hayot va festivallar',
    kicker: 'Islom madaniyati poytaxti, 2020',
    photo: 'nodir-devonbegi',
    summary: '“Ipak va ziravorlar” festivali, zardo‘zlik va zargarlik festivali hamda xalqaro ko‘rgazmalar shaharga minglab mehmonlarni jalb etadi.',
    lead: 'Buxoro faqat muzey-shahar emas: bu yerda har yili hunarmandchilik festivallari va xalqaro madaniy tadbirlar o‘tkaziladi. 2020-yilda shahar Islom madaniyati poytaxti deb e’lon qilingan.',
    facts: [
      ['Islom madaniyati poytaxti', '2020-yil (ICESCO, Osiyo mintaqasi)'],
      ['“Ipak va ziravorlar”', '21-festival: 2025-yil 6–8-iyun'],
      ['Festival mehmonlari (2025)', '50 mingdan ortiq'],
      ['Zardo‘zlik va zargarlik festivali', '3-festival: 2026-yil 15–17-may'],
      ['Buxoro biennalesi', 'Birinchisi: 2025-yil sentabr — noyabr'],
    ],
    sections: [
      {
        h: '“Ipak va ziravorlar” festivali',
        p: [
          'Buxoroning eng mashhur an’anaviy tadbiri — “Ipak va ziravorlar” xalqaro festivali. 2025-yil 6–8-iyun kunlari u yigirma birinchi marta o‘tkazildi; tashkilotchilar ma’lumotiga ko‘ra, unda 50 mingdan ortiq mahalliy va xorijiy mehmon qatnashgan.',
          'Festival kunlari eski shahar ko‘chalari va savdo toqlarida hunarmandlar yarmarkasi bo‘lib o‘tadi: ipak matolar, so‘zanalar, kulolchilik va misgarlik buyumlari namoyish etiladi.',
        ],
      },
      {
        h: 'Zardo‘zlik va zargarlik festivali',
        p: [
          'Buxoroda xalqaro zardo‘zlik va zargarlik san’ati festivali ham o‘tkaziladi. Uchinchi festival 2026-yil 15–17-may kunlari bo‘lib o‘tdi. U Buxoroning eng nozik hunarlari — tilla ip bilan kashta tikish va zargarlikni keng targ‘ib qiladi.',
        ],
      },
      {
        h: 'Xalqaro tadbirlar',
        p: [
          '2020-yilda Islom dunyosi ta’lim, fan va madaniyat tashkiloti (ICESCO) Buxoroni Osiyo mintaqasi bo‘yicha Islom madaniyati poytaxti deb e’lon qilgan.',
          '2025-yil sentabr — noyabr oylarida shaharda birinchi Buxoro biennalesi — xalqaro san’at va hunarmandchilik ko‘rgazmasi o‘tkazildi. Tashkilotchilar ma’lumotiga ko‘ra, uni taxminan 1,8 million kishi tomosha qilgan. Navbatdagi biennale 2027-yil kuziga rejalashtirilgan.',
        ],
      },
    ],
    lists: [{ h: 'Shu mavzuda', items: ['Zardo‘zlik', 'Kashtachilik va so‘zana', 'Turizm'] }],
    manbalar: [],
    links: [
      { label: 'Turizm qo‘mitasi: 21-“Ipak va ziravorlar” festivali', url: 'https://gov.uz/en/uzbektourism/news/view/59550' },
      { label: 'Turizm qo‘mitasi: 3-zardo‘zlik va zargarlik festivali', url: 'https://gov.uz/en/uzbektourism/news/view/158491' },
      { label: 'ICESCO: Buxoro — Islom madaniyati poytaxti', url: 'https://icesco.org/en/2020/02/18/icesco-delegation-examines-in-uzbekistan-preparations-for-bukhara-celebration-as-islamic-culture-capital/' },
      { label: 'Arab News: Buxoro biennalesi 2025', url: 'https://www.arabnews.com/node/2615650/lifestyle' },
    ],
  },
];
