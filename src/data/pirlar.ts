// Buxoroning yetti piri — ziyorat tartibida. Har biri /yetti-pir/<slug>/ sahifasida ochiladi.
// Koordinatalar OpenStreetMap'dan olingan. Yashagan yillari manbalarda farq qiladi — shuning uchun "taxminan" deb berilgan.
// Masofalar: Buxoro markazidan to'g'ri chiziq bo'yicha (yo'l bilan biroz uzoqroq).
import type { Entry } from './entry';

export const pirlar: Entry[] = [
  {
    slug: 'abdulxoliq-gijduvoniy',
    title: 'Xoja Abdulxoliq G‘ijduvoniy',
    kicker: '1-pir · G‘ijduvon',
    photo: 'pir-gijduvoniy',
    summary: 'Silsilaning birinchi piri, Xojagon yo‘lining asoschisi. Ziyoratgohi G‘ijduvon shahri markazida, Ulug‘bek madrasasi yonida.',
    lead: 'Yetti pir ziyorati G‘ijduvondan boshlanadi. Bu yerda Xojagon tariqatiga asos solgan, “Xojai Jahon” — “jahon xojasi” deb ulug‘langan Abdulxoliq G‘ijduvoniy dafn etilgan.',
    facts: [
      ['Ziyorat tartibida', '1-pir'],
      ['Yashagan yillari', '1103–1179 (ayrim manbalarda 1220-yilgacha)'],
      ['Laqabi', 'Xojai Jahon'],
      ['Ustozi', 'Xoja Yusuf Hamadoniy'],
      ['Ziyoratgoh', 'G‘ijduvon shahri markazi'],
      ['Buxorodan masofa', 'Taxminan 42 km (shimoli-sharq)'],
    ],
    sections: [
      {
        h: 'Pir haqida',
        p: [
          'Abdulxoliq G‘ijduvoniy 1103-yilda G‘ijduvonda tug‘ilgan. Yoshligida Buxoroda tahsil olgan, so‘ng mashhur shayx Yusuf Hamadoniyga shogird tushgan va uning yo‘lini davom ettirgan.',
          'U Xojagon yo‘lining sakkiz asosiy qoidasini belgilab bergan va zikrni ovoz chiqarmasdan — qalbda qilishni joriy etgan. Keyingi olti pirning barchasi shu yo‘lning davomchilaridir, shuning uchun ziyorat aynan undan boshlanadi.',
        ],
      },
      {
        h: 'Ziyoratgohda nimalar bor',
        p: [
          'Majmua markazida allomaning qabri — ochiq dahma joylashgan, uning ustiga naqshinkor yog‘och ustunli ayvon qurilgan. Yonida masjid, tahoratxona va kichik bog‘ bor.',
          'Qabr yonidagi Ulug‘bek madrasasi 1433-yilda Mirzo Ulug‘bek buyrug‘i bilan qurilgan — bu u bunyod ettirgan uch madrasaning eng kichigi. Madrasa oldida minora ham saqlangan.',
          '2003-yilda allomaning 900 yilligi munosabati bilan majmua qayta ta’mirlangan va obod qilingan.',
        ],
      },
      {
        h: 'Qanday boriladi',
        p: [
          'G‘ijduvon Buxorodan shimoli-sharqda, Samarqand yo‘li ustida joylashgan. Ziyoratgoh shahar markazida, markaziy bozor yaqinida. Buxorodan avtomobilda bir soatga yaqin yo‘l.',
          'G‘ijduvonga kelganda mashhur kulolchilik ustaxonalarini ham ko‘rish mumkin.',
        ],
      },
    ],
    gallery: ['gijduvon', 'pir-gijduvon-masjid'],
    geo: { lat: 40.10335, lon: 64.67775, address: 'G‘ijduvon shahri, Buxoro viloyati (Ulug‘bek madrasasi yonida)' },
    video: { id: '3N0Jnv01YTQ', title: 'Abdulxoliq G‘ijduvoniy — “Buxoroning yetti piri”', channel: 'Buxoro MTRK' },
    lists: [{ h: 'Shu mavzuda', items: ['Abdulxoliq G‘ijduvoniy', 'G‘ijduvon kulolchiligi', 'Xoja Orif Revgariy'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Abdulxoliq G‘ijduvoniy”', 'OpenStreetMap: ziyoratgoh joylashuvi'],
  },
  {
    slug: 'orif-revgariy',
    title: 'Xoja Orif Revgariy',
    kicker: '2-pir · Shofirkon',
    photo: 'pir-revgariy',
    summary: 'Abdulxoliq G‘ijduvoniyning shogirdi va vorisi, “Mohitobon” laqabi bilan mashhur. Ziyoratgohi Shofirkon shahrida.',
    lead: 'Ikkinchi pir — Xoja Muhammad Orif Revgariy. U Abdulxoliq G‘ijduvoniyning eng yaqin shogirdlaridan biri bo‘lib, ustozidan keyin Xojagon yo‘lini boshqargan.',
    facts: [
      ['Ziyorat tartibida', '2-pir'],
      ['Vafot etgan', 'Taxminan 1259-yil (ayrim manbalarda 1262)'],
      ['Laqabi', 'Mohitobon — “porloq oy”'],
      ['Ustozi', 'Abdulxoliq G‘ijduvoniy'],
      ['Ziyoratgoh', 'Shofirkon shahri'],
      ['Buxorodan masofa', 'Taxminan 39 km (shimol)'],
    ],
    sections: [
      {
        h: 'Pir haqida',
        p: [
          'Orif Revgariy Buxoro vohasidagi Revgar qishlog‘ida — hozirgi Shofirkon hududida tug‘ilgan. Xalq uni chehrasining nuroniyligi uchun “Mohitobon” — “porloq oy” deb atagan.',
          'U yoshligidan Abdulxoliq G‘ijduvoniy huzurida tarbiya topgan va ustozi vafotidan so‘ng uning yo‘lini davom ettirgan. Unga “Orifnoma” nomli risola nisbat beriladi.',
        ],
      },
      {
        h: 'Ziyoratgohda nimalar bor',
        p: [
          'Ziyoratgoh Shofirkon shahrining markaziy qismida joylashgan. Majmuada pirning qabri, masjid va ziyoratchilar uchun ayvonlar bor; hududi mustaqillik yillarida obod qilingan.',
        ],
      },
      {
        h: 'Qanday boriladi',
        p: [
          'Shofirkon Buxorodan shimolda joylashgan. Ziyorat yo‘nalishida G‘ijduvondan keyin shu yerga kelinadi: ikki shahar orasi avtomobilda yarim soatcha yo‘l.',
        ],
      },
    ],
    geo: { lat: 40.12207, lon: 64.49968, address: 'Shofirkon shahri, Mustaqillik ko‘chasi, Buxoro viloyati' },
    video: { id: '2HWH1ZhZsBs', title: 'Xoja Muhammad Orif Revgariy — “Buxoroning yetti piri”', channel: 'Buxoro MTRK' },
    lists: [{ h: 'Shu mavzuda', items: ['Xoja Abdulxoliq G‘ijduvoniy', 'Xoja Mahmud Anjir Fag‘naviy'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Orif Revgariy”', 'OpenStreetMap: ziyoratgoh joylashuvi'],
  },
  {
    slug: 'mahmud-anjir-fagnaviy',
    title: 'Xoja Mahmud Anjir Fag‘naviy',
    kicker: '3-pir · Vobkent',
    photo: 'pir-fagnaviy',
    summary: 'Orif Revgariyning shogirdi. Ziyoratgohi Vobkent tumanidagi Anjirbog‘ qishlog‘ida.',
    lead: 'Uchinchi pir — Xoja Mahmud Anjir Fag‘naviy. U Vobkent yaqinidagi qishloqda tug‘ilib o‘sgan va umr bo‘yi o‘z qo‘l mehnati bilan kun kechirgan.',
    facts: [
      ['Ziyorat tartibida', '3-pir'],
      ['Vafot etgan', 'Taxminan 1286-yil (manbalarda turlicha)'],
      ['Kasbi', 'Duradgorlik'],
      ['Ustozi', 'Xoja Orif Revgariy'],
      ['Ziyoratgoh', 'Vobkent tumani'],
      ['Buxorodan masofa', 'Taxminan 33 km (shimol)'],
    ],
    sections: [
      {
        h: 'Pir haqida',
        p: [
          'Mahmud Anjir Fag‘naviy XIII asr boshlarida Vobkent tumanidagi Anjirfag‘na qishlog‘ida tug‘ilgan. U duradgorlik bilan shug‘ullangan — Xojagon yo‘lining “halol kasb” haqidagi ta’limotiga amal qilgan.',
          'Orif Revgariydan ta’lim olgach, uning vorisi bo‘lgan. Manbalarda u zarurat tug‘ilganda zikrni ovoz chiqarib qilishga ham ruxsat bergani qayd etiladi.',
        ],
      },
      {
        h: 'Ziyoratgohda nimalar bor',
        p: [
          'Ziyoratgoh qishloq hududida joylashgan bo‘lib, pirning qabri, masjid, quduq va bog‘dan iborat. Majmua mustaqillik yillarida qayta tiklangan.',
        ],
      },
      {
        h: 'Qanday boriladi',
        p: [
          'Ziyoratgoh Vobkent tumanida, Shofirkon va Vobkent oralig‘idagi yo‘l yaqinida. Yo‘l-yo‘lakay Vobkent shahridagi XII asrga oid minorani ham ko‘rish mumkin.',
        ],
      },
    ],
    geo: { lat: 40.0642, lon: 64.4882, address: 'Vobkent tumani, Buxoro viloyati' },
    video: { id: '6xzWRKpQkVs', title: 'Xoja Mahmud Anjir Fag‘naviy — “Buxoroning yetti piri”', channel: 'Buxoro MTRK' },
    lists: [{ h: 'Shu mavzuda', items: ['Xoja Orif Revgariy', 'Xoja Ali Rometaniy', 'Vobkent minorasi'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Mahmud Anjir Fag‘naviy”', 'OpenStreetMap: ziyoratgoh joylashuvi'],
  },
  {
    slug: 'ali-rometaniy',
    title: 'Xoja Ali Rometaniy',
    kicker: '4-pir · Romitan',
    photo: 'pir-rometaniy',
    summary: '“Hazrati Azizon” nomi bilan mashhur pir. Ziyoratgohi Romitan tumanida.',
    lead: 'To‘rtinchi pir — Xoja Ali Rometaniy. Xalq uni hurmat bilan “Hazrati Azizon” deb atagan. U to‘quvchilik hunari bilan shug‘ullangan.',
    facts: [
      ['Ziyorat tartibida', '4-pir'],
      ['Vafot etgan', 'XIV asr boshi (manbalarda 1310–1321 oralig‘i)'],
      ['Laqabi', 'Hazrati Azizon'],
      ['Kasbi', 'To‘quvchilik'],
      ['Ustozi', 'Xoja Mahmud Anjir Fag‘naviy'],
      ['Ziyoratgoh', 'Romitan tumani'],
      ['Buxorodan masofa', 'Taxminan 21 km (shimoli-g‘arb)'],
    ],
    sections: [
      {
        h: 'Pir haqida',
        p: [
          'Ali Rometaniy Romitan hududida tug‘ilgan va mato to‘qish bilan tirikchilik qilgan. Mahmud Anjir Fag‘naviydan ta’lim olib, uning vorisi bo‘lgan.',
          'Manbalarda u umrining bir qismini Xorazmda o‘tkazgani aytiladi; vafot etgan yili va dafn etilgan joyi haqida turli ma’lumotlar bor. Romitandagi ziyoratgoh uning nomi bilan bog‘liq asosiy maskandir.',
          'Uning hikmatlari “Risolai Hazrati Azizon” nomi bilan ma’lum.',
        ],
      },
      {
        h: 'Ziyoratgohda nimalar bor',
        p: [
          'Majmuada maqbara, masjid va obodonlashtirilgan hovli bor. Ziyoratgoh mustaqillik yillarida qayta qurilgan.',
        ],
      },
      {
        h: 'Qanday boriladi',
        p: [
          'Ziyoratgoh Buxorodan shimoli-g‘arbda, Romitan tumanida joylashgan. Beshinchi pir — Boboyi Samosiy ziyoratgohi shu tumanda, bir necha kilometr narida.',
        ],
      },
    ],
    geo: { lat: 39.9107, lon: 64.26696, address: 'Romitan tumani, Buxoro viloyati' },
    video: { id: '87Lpciaf4eg', title: 'Xoja Ali Rometaniy — “Buxoroning yetti piri”', channel: 'Buxoro MTRK' },
    lists: [{ h: 'Shu mavzuda', items: ['Xoja Mahmud Anjir Fag‘naviy', 'Xoja Muhammad Boboyi Samosiy'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Ali Romitaniy”', 'OpenStreetMap: ziyoratgoh joylashuvi'],
  },
  {
    slug: 'boboyi-samosiy',
    title: 'Xoja Muhammad Boboyi Samosiy',
    kicker: '5-pir · Romitan',
    photo: 'pir-samosiy',
    summary: 'Bahouddin Naqshbandning ilk ustozi. Ziyoratgohi Romitan tumanidagi Samos qishlog‘ida.',
    lead: 'Beshinchi pir — Xoja Muhammad Boboyi Samosiy. U Bahouddin Naqshbandni go‘dakligidayoq ma’naviy farzandlikka olgan ustoz sifatida mashhur.',
    facts: [
      ['Ziyorat tartibida', '5-pir'],
      ['Vafot etgan', 'Taxminan 1354-yil'],
      ['Ustozi', 'Xoja Ali Rometaniy'],
      ['Shogirdlari', 'Sayyid Amir Kulol, Bahouddin Naqshband'],
      ['Ziyoratgoh', 'Samos qishlog‘i, Romitan tumani'],
      ['Buxorodan masofa', 'Taxminan 24 km (shimoli-g‘arb)'],
    ],
    sections: [
      {
        h: 'Pir haqida',
        p: [
          'Boboyi Samosiy Romitan tumanidagi Samos qishlog‘ida tug‘ilgan va Ali Rometaniydan ta’lim olgan. U dehqonchilik va bog‘dorchilik bilan shug‘ullangan.',
          'Rivoyatga ko‘ra, u Qasri Hinduvon qishlog‘i yonidan o‘tayotib: “Bu tuproqdan bir ulug‘ zotning hidi kelmoqda”, — degan. Ko‘p o‘tmay o‘sha qishloqda Bahouddin Naqshband tug‘ilgan. Samosiy uni ma’naviy farzandlikka qabul qilgan va tarbiyasini shogirdi Amir Kulolga topshirgan.',
        ],
      },
      {
        h: 'Ziyoratgohda nimalar bor',
        p: [
          'Majmuada pirning maqbarasi, jome masjidi, quduq va bog‘ bor. Ziyoratgoh mustaqillik yillarida obod qilingan.',
        ],
      },
      {
        h: 'Qanday boriladi',
        p: [
          'Samos qishlog‘i Romitan tumanida, to‘rtinchi pir ziyoratgohidan g‘arbroqda joylashgan. Shu yerdan yo‘nalish Buxoro shahri orqali Kogon tumaniga davom etadi.',
        ],
      },
    ],
    geo: { lat: 39.91195, lon: 64.21487, address: 'Samos qishlog‘i, Romitan tumani, Buxoro viloyati' },
    video: { id: 'oqvPy2LlXPQ', title: 'Xoja Muhammad Boboyi Samosiy — “Buxoroning yetti piri”', channel: 'Buxoro MTRK' },
    lists: [{ h: 'Shu mavzuda', items: ['Xoja Ali Rometaniy', 'Sayyid Amir Kulol', 'Bahouddin Naqshband'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Boboyi Samosiy”', 'OpenStreetMap: ziyoratgoh joylashuvi'],
  },
  {
    slug: 'amir-kulol',
    title: 'Sayyid Amir Kulol',
    kicker: '6-pir · Kogon',
    photo: 'pir-amir-kulol',
    summary: 'Bahouddin Naqshbandning bevosita ustozi. Ziyoratgohi Kogon tumanidagi Suxor qishlog‘ida.',
    lead: 'Oltinchi pir — Sayyid Amir Kulol. “Kulol” — kulolchi degani: u shu hunar bilan tirikchilik qilgan. Bahouddin Naqshband ko‘p yillar uning huzurida tarbiya topgan.',
    facts: [
      ['Ziyorat tartibida', '6-pir'],
      ['Vafot etgan', 'Taxminan 1370-yil'],
      ['Kasbi', 'Kulolchilik'],
      ['Ustozi', 'Xoja Muhammad Boboyi Samosiy'],
      ['Mashhur shogirdi', 'Bahouddin Naqshband'],
      ['Ziyoratgoh', 'Kogon tumani, Yangi hayot (Suxor)'],
      ['Buxorodan masofa', 'Taxminan 12 km (sharq)'],
    ],
    sections: [
      {
        h: 'Pir haqida',
        p: [
          'Amir Kulol Buxoro yaqinidagi Suxor qishlog‘ida tug‘ilgan. Rivoyatlarga ko‘ra, yoshligida kurash bilan shug‘ullangan, keyin Boboyi Samosiyga shogird tushgan va kulolchilik bilan kun kechirgan.',
          'Ustozi unga yosh Bahouddinning tarbiyasini topshirgan. Amir Kulol shogirdiga yetarli ta’lim bergach, uni o‘z yo‘lini topishga yo‘llagan. Manbalarda Amir Temur ham uni ulug‘lagani aytiladi.',
        ],
      },
      {
        h: 'Ziyoratgohda nimalar bor',
        p: [
          'Majmuada pirning maqbarasi, jome masjidi va keng obodonlashtirilgan hudud bor. Ziyoratgoh mustaqillik yillarida qayta qurilgan.',
        ],
      },
      {
        h: 'Qanday boriladi',
        p: [
          'Ziyoratgoh Buxoro shahridan sharqda, Kogon tumanida joylashgan. Yettinchi pir — Bahouddin Naqshband majmuasi shu yerdan bir necha kilometr shimolda.',
        ],
      },
    ],
    geo: { lat: 39.77326, lon: 64.57073, address: 'Yangi hayot qishlog‘i, Kogon tumani, Buxoro viloyati' },
    video: { id: 'DYrR0m3--bs', title: 'Sayyid Amir Kulol — “Buxoroning yetti piri”', channel: 'Buxoro MTRK' },
    lists: [{ h: 'Shu mavzuda', items: ['Xoja Muhammad Boboyi Samosiy', 'Bahouddin Naqshband'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Amir Kulol”', 'OpenStreetMap: ziyoratgoh joylashuvi'],
  },
  {
    slug: 'bahouddin-naqshband',
    title: 'Xoja Bahouddin Naqshband',
    kicker: '7-pir · Kogon',
    photo: 'naqshband',
    summary: 'Naqshbandiya tariqatining asoschisi. Ziyoratgohi Kogon tumanidagi Qasri Orifon qishlog‘ida — ziyorat shu yerda yakunlanadi.',
    lead: 'Yettinchi pir — Bahouddin Naqshband. Ziyorat uning Qasri Orifondagi majmuasida yakunlanadi. Bu yer yetti ziyoratgohning eng kattasi va eng mashhuri.',
    facts: [
      ['Ziyorat tartibida', '7-pir'],
      ['Yashagan yillari', '1318–1389'],
      ['Ustozlari', 'Boboyi Samosiy, Sayyid Amir Kulol'],
      ['Shiori', '“Dil ba yoru, dast ba kor”'],
      ['Ziyoratgoh', 'Qasri Orifon, Kogon tumani'],
      ['Buxorodan masofa', 'Taxminan 10 km (sharq)'],
    ],
    sections: [
      {
        h: 'Pir haqida',
        p: [
          'Bahouddin Naqshband 1318-yilda shu qishloqda tug‘ilgan va shu yerda vafot etgan. U matoga naqsh solish hunari bilan shug‘ullangan — “Naqshband” nomi shundan.',
          'Uning ta’limoti “Dil ba yoru, dast ba kor” — “Qalbing Alloh bilan, qo‘ling mehnatda bo‘lsin” degan hikmatda jamlangan. Undan keyin Xojagon yo‘li Naqshbandiya nomi bilan butun Islom olamiga tarqalgan.',
        ],
      },
      {
        h: 'Ziyoratgohda nimalar bor',
        p: [
          'Majmua markazida pirning qabri — marmar panjarali dahma (1544-yil) joylashgan. Uning atrofida hovuz, yog‘och ustunli ayvonli masjidlar, katta xonaqoh, kichik minora va hukmdorlar dafn etilgan qadimiy qabriston — Dahmai Shohon bor.',
          'Majmua 1993 va 2003-yillarda qayta tiklangan. Hududda tasavvuf tarixiga bag‘ishlangan muzey ham ishlaydi.',
        ],
      },
      {
        h: 'Qanday boriladi',
        p: [
          'Qasri Orifon Buxoro shahridan sharqda, Kogon tumanida. Shahardan avtomobil yoki yo‘nalishli transportda 20–25 daqiqada yetib boriladi.',
        ],
      },
    ],
    gallery: ['naqshband-dahma', 'naqshband-xonaqoh'],
    geo: { lat: 39.80238, lon: 64.53659, address: 'Qasri Orifon qishlog‘i, Kogon tumani, Buxoro viloyati' },
    video: { id: 's1PvUK6JbyI', title: 'Bahouddin Naqshband — “Buxoroning yetti piri”', channel: 'Buxoro MTRK' },
    lists: [{ h: 'Shu mavzuda', items: ['Bahouddin Naqshband', 'Bahouddin Naqshband majmuasi', 'Sayyid Amir Kulol'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Bahouddin Naqshband”', 'OpenStreetMap: ziyoratgoh joylashuvi'],
  },
];
