// Buyuk allomalar. Har biri /allomalar/<slug>/ sahifasida ochiladi.
// Odam tasviri qo‘yilmaydi — rasm o‘rnida alloma bilan bog‘liq joy yoki qo‘lyozma beriladi.
import type { Entry } from './entry';

export const allomalar: Entry[] = [
  {
    slug: 'imom-buxoriy',
    title: 'Imom al-Buxoriy',
    kicker: 'Muhaddis · 810–870',
    photo: 'imom-buxoriy',
    summary: 'Buxoroda tug‘ilgan buyuk muhaddis. “Al-Jome’ as-sahih” asari Qur’oni karimdan keyingi eng ishonchli manba hisoblanadi.',
    lead: 'Abu Abdulloh Muhammad ibn Ismoil al-Buxoriy — hadis ilmining eng buyuk imomlaridan biri. U 810-yilda Buxoroda tug‘ilgan va umrini Payg‘ambar alayhissalom hadislarini to‘plash hamda saralashga bag‘ishlagan.',
    facts: [
      ['To‘liq ismi', 'Abu Abdulloh Muhammad ibn Ismoil'],
      ['Tug‘ilgan', '810-yil (hijriy 194), Buxoro'],
      ['Vafot etgan', '870-yil (hijriy 256), Xartang'],
      ['Asosiy asari', '“Al-Jome’ as-sahih”'],
      ['Asar ustida ishlagan', 'Taxminan 16 yil'],
      ['Ziyoratgohi', 'Samarqand viloyati, Xartang'],
    ],
    sections: [
      {
        h: 'Yoshligi va ilm safari',
        p: [
          'Bo‘lajak imom otasidan erta yetim qolgan va onasi tarbiyasida o‘sgan. U juda yoshligidan hadis yodlay boshlagan va o‘tkir xotirasi bilan ustozlarini hayratga solgan.',
          'O‘n olti yoshida onasi va akasi bilan hajga borgan, so‘ng ilm olish uchun Makkada qolgan. Shundan keyin u ko‘p yillar davomida Hijoz, Shom, Misr, Iroq va Xuroson shaharlarini kezib, mingdan ortiq ustozdan hadis eshitgan.',
        ],
      },
      {
        h: '“Al-Jome’ as-sahih”',
        p: [
          'Imomning bosh asari odatda “Sahihi Buxoriy” deb ataladi. Rivoyatlarga ko‘ra, u bu kitobni taxminan o‘n olti yil davomida yozgan va unga o‘zi bilgan yuz minglab hadislar orasidan faqat eng ishonchlilarini kiritgan.',
          'Asarga hadis qabul qilishda juda qat’iy shartlar qo‘yilgan: har bir roviyning hayoti, halolligi va xotirasi tekshirilgan. Kitobda takrorlari bilan yetti mingdan ortiq hadis bor. Islom ulamolari uni Qur’oni karimdan keyingi eng ishonchli kitob deb e’tirof etgan.',
          'Imom boshqa asarlar ham yozgan: roviylar tarixiga oid “At-Tarix al-kabir” va odob-axloq hadislari jamlangan “Al-Adab al-mufrad” shular jumlasidan.',
        ],
      },
      {
        h: 'So‘nggi yillari va ziyoratgohi',
        p: [
          'Umrining oxirida imom ona yurtiga qaytgan. U 870-yilda Samarqand yaqinidagi Xartang qishlog‘ida vafot etgan va o‘sha yerda dafn qilingan.',
          'Mustaqillik yillarida uning qabri ustida katta yodgorlik majmuasi barpo etilgan. Bugun bu joy butun Islom olamidan ziyoratchilar keladigan maskandir.',
        ],
      },
    ],
    lists: [{ h: 'Shu mavzuda', items: ['Islom nuri davri (VIII asr)', 'Abu Hafs Kabir Buxoriy', 'Kalon masjidi'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Buxoriy”', 'Imom Buxoriy xalqaro ilmiy-tadqiqot markazi nashrlari'],
  },
  {
    slug: 'ibn-sino',
    title: 'Abu Ali ibn Sino',
    kicker: 'Tabib va olim · 980–1037',
    photo: 'ibn-sino',
    summary: 'Buxoro yaqinidagi Afshonada tug‘ilgan qomusiy olim. “Tib qonunlari” asrlar davomida tibbiyot darsligi bo‘lgan.',
    lead: 'Abu Ali Husayn ibn Abdulloh ibn Sino — tabib, faylasuf va qomusiy olim. U 980-yilda Buxoro yaqinidagi Afshona qishlog‘ida tug‘ilgan va ilk tahsilni Somoniylar poytaxti Buxoroda olgan.',
    facts: [
      ['Tug‘ilgan', '980-yil, Afshona (Buxoro yaqini)'],
      ['Vafot etgan', '1037-yil, Hamadon'],
      ['Asosiy asarlari', '“Tib qonunlari”, “Kitob ash-shifo”'],
      ['“Tib qonunlari”', '5 kitobdan iborat'],
      ['Yevropada nomi', 'Avitsenna'],
      ['Muzeyi', 'Afshona, Peshku tumani'],
    ],
    sections: [
      {
        h: 'Buxorodagi yoshlik yillari',
        p: [
          'Ibn Sinoning otasi Somoniylar davlatida amaldor bo‘lgan. Oila Afshonadan Buxoroga ko‘chgach, bola yaxshi ta’lim oldi: o‘n yoshida Qur’oni karimni yod bilgan, so‘ng mantiq, handasa, falakiyot va tabiiy fanlarni o‘rgangan.',
          'U tibbiyotni juda yosh egallagan. O‘n yetti yoshida og‘ir xastalikka chalingan amir Nuh ibn Mansurni davolagan va mukofot o‘rniga saroy kutubxonasidan foydalanishga ruxsat so‘ragan. O‘z tarjimai holida u yerda boshqa hech qayerda uchramagan kitoblarni ko‘rganini yozadi.',
        ],
      },
      {
        h: 'Asarlari',
        p: [
          '“Al-Qonun fit-tib” — “Tib qonunlari” besh kitobdan iborat bo‘lib, o‘z davrigacha to‘plangan tibbiy bilimlarni tartibga solgan: inson tanasi tuzilishi, kasalliklar va ularni aniqlash, dorilar tayyorlash. Asar XII asrda lotin tiliga tarjima qilingan va Yevropa universitetlarida bir necha asr davomida darslik bo‘lgan.',
          '“Kitob ash-shifo” esa falsafa, mantiq, tabiatshunoslik va matematikani qamragan qomusiy asardir. Olim jami bir necha yuz asar yozgan, ularning bir qismi bizgacha yetib kelgan.',
        ],
      },
      {
        h: 'Buxorodan keyin',
        p: [
          'Somoniylar davlati qulagach, Ibn Sino Buxoroni tark etgan. U Xorazmda Abu Rayhon Beruniy kabi olimlar bilan birga ishlagan, keyin Jurjon, Ray, Hamadon va Isfahonda yashagan. 1037-yilda Hamadonda vafot etgan.',
          'Tug‘ilgan qishlog‘i Afshonada bugun uning muzeyi faoliyat yuritadi.',
        ],
      },
    ],
    lists: [{ h: 'Shu mavzuda', items: ['Somoniylar davri (819–999)', 'Ismoil Somoniy maqbarasi', 'Abu Ali Bal’amiy'] }],
    manbalar: ['Abu Ali ibn Sino. Tarjimai hol', 'O‘zbekiston Milliy ensiklopediyasi: “Ibn Sino”'],
  },
  {
    slug: 'bahouddin-naqshband',
    title: 'Bahouddin Naqshband',
    kicker: 'Tasavvuf allomasi · 1318–1389',
    photo: 'naqshband',
    summary: 'Naqshbandiya tariqati asoschisi. “Dil ba yoru, dast ba kor” hikmati butun dunyoga tarqalgan.',
    lead: 'Bahouddin Muhammad ibn Muhammad al-Buxoriy — Naqshbandiya tariqatining asoschisi. U 1318-yilda Buxoro yaqinidagi Qasri Hinduvon qishlog‘ida tug‘ilgan va butun umrini shu yerda o‘tkazgan.',
    facts: [
      ['Tug‘ilgan', '1318-yil, Qasri Hinduvon'],
      ['Vafot etgan', '1389-yil, Qasri Orifon'],
      ['Ustozlari', 'Muhammad Boboyi Samosiy, Sayyid Amir Kulol'],
      ['Tariqati', 'Naqshbandiya (Xojagon silsilasi)'],
      ['Shiori', '“Dil ba yoru, dast ba kor”'],
      ['Ziyoratgohi', 'Kogon tumani, Qasri Orifon'],
    ],
    sections: [
      {
        h: 'Hayoti',
        p: [
          '“Naqshband” — matoga naqsh soluvchi degani: alloma va uning otasi kimxob matolarga gul solish hunari bilan shug‘ullangan. U butun umri davomida o‘z mehnati bilan kun kechirgan.',
          'Yoshligida uni shayx Muhammad Boboyi Samosiy tarbiyasiga olgan, keyin Sayyid Amir Kulol qo‘lida tahsilni davom ettirgan. U ikki marta haj safariga borgan. Alloma tug‘ilgan qishloq keyinchalik “Qasri Orifon” — oriflar qasri deb atala boshlangan.',
        ],
      },
      {
        h: 'Ta’limoti',
        p: [
          'Naqshbandiya ta’limotining mag‘zi “Dil ba yoru, dast ba kor” — “Qalbing Alloh bilan, qo‘ling mehnatda bo‘lsin” degan hikmatda ifodalangan. Ya’ni inson jamiyatdan uzilmasdan, halol mehnat qilib, qalbini pok saqlashi kerak.',
          'Alloma Abdulxoliq G‘ijduvoniy belgilagan qoidalarni davom ettirgan: “xilvat dar anjuman” (odamlar orasida turib, ko‘ngilni Haq bilan tutish), “safar dar vatan” (o‘z ichki olamiga safar) kabi tamoyillar shular jumlasidan. U zikrni ovoz chiqarmasdan, qalbda qilishni afzal ko‘rgan.',
        ],
      },
      {
        h: 'Merosi',
        p: [
          'Naqshbandiya keyingi asrlarda Markaziy Osiyo, Hindiston, Onado‘li, Kavkaz va boshqa o‘lkalarga tarqalib, Islom olamidagi eng yirik tariqatlardan biriga aylangan. Alisher Navoiy va Abdurahmon Jomiy ham shu tariqatga mansub bo‘lgan.',
          'Allomaning Qasri Orifondagi qabri ustida XVI asrda majmua barpo etilgan; u bugun mashhur ziyoratgohdir.',
        ],
      },
    ],
    gallery: ['naqshband-dahma', 'naqshband-xonaqoh'],
    lists: [{ h: 'Shu mavzuda', items: ['Bahouddin Naqshband majmuasi', 'Abdulxoliq G‘ijduvoniy', 'Xoja Muhammad Porso'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Bahouddin Naqshband”'],
  },
  {
    slug: 'abu-hafs-kabir',
    title: 'Abu Hafs Kabir Buxoriy',
    kicker: 'Faqih · 767–832',
    photo: 'abu-hafs',
    summary: 'Movarounnahrda hanafiy fiqhining tarqalishiga ulkan hissa qo‘shgan buxorolik olim.',
    lead: 'Abu Hafs Ahmad ibn Hafs al-Kabir al-Buxoriy — Buxoroning ilk yirik faqihi. U hanafiy mazhabi ta’limotini Movarounnahrga olib kelgan va Buxoroni fiqh ilmining markaziga aylantirgan.',
    facts: [
      ['Yashagan davri', '767–832-yillar (hijriy 150–217)'],
      ['Ustozi', 'Imom Muhammad ash-Shayboniy'],
      ['Sohasi', 'Hanafiy fiqhi'],
      ['Laqabi', '“Kabir” — katta, ulug‘'],
      ['Ziyoratgohi', 'Buxoro, Hazrati Imom qabristoni'],
    ],
    sections: [
      {
        h: 'Tahsili',
        p: [
          'Abu Hafs Kabir Buxoroda tug‘ilgan va ilm izlab Bag‘dodga borgan. U yerda Imomi A’zam Abu Hanifaning eng yirik shogirdlaridan biri — Imom Muhammad ash-Shayboniydan ta’lim olgan.',
          'Ustozining ishonchli shogirdlaridan biriga aylangach, u ona shahriga qaytgan va fiqh ilmidan dars bera boshlagan.',
        ],
      },
      {
        h: 'Buxorodagi faoliyati',
        p: [
          'Olimning dars halqasida ko‘plab talabalar tahsil olgan; manbalarda uning shogirdlari juda ko‘p bo‘lgani ta’kidlanadi. Ular orqali hanafiy mazhabi butun Movarounnahrga yoyilgan.',
          'Buxoro “Qubbat ul-Islom” — “Islom gumbazi” degan sharafli nomga sazovor bo‘lishida Abu Hafs Kabir va uning maktabining xizmati katta deb hisoblanadi. Uning o‘g‘li Abu Hafs Sag‘ir ham taniqli olim bo‘lgan.',
        ],
      },
      {
        h: 'Xotirasi',
        p: [
          'Olim Buxoroda vafot etgan va shahar chetidagi qabristonga dafn qilingan. Xalq uni hurmat bilan “Hazrati Imom” deb atagan, qabriston ham shu nom bilan mashhur bo‘lgan. Mustaqillik yillarida uning maqbarasi qayta tiklangan.',
        ],
      },
    ],
    lists: [{ h: 'Shu mavzuda', items: ['Islom nuri davri (VIII asr)', 'Imom al-Buxoriy'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Abu Hafs Kabir”'],
  },
  {
    slug: 'abdulxoliq-gijduvoniy',
    title: 'Abdulxoliq G‘ijduvoniy',
    kicker: 'Xojagon ustozi · 1103–1179',
    photo: 'gijduvon',
    summary: 'G‘ijduvonda tug‘ilgan alloma. Xojagon tariqatining asosiy qoidalarini belgilab bergan.',
    lead: 'Xoja Abdulxoliq G‘ijduvoniy — Markaziy Osiyo tasavvufidagi Xojagon yo‘lining asoschisi. U 1103-yilda Buxoro vohasidagi G‘ijduvonda tug‘ilgan; uning ta’limoti keyinchalik Naqshbandiya tariqatiga asos bo‘lgan.',
    facts: [
      ['Tug‘ilgan', '1103-yil, G‘ijduvon'],
      ['Vafot etgan', '1179-yil (ayrim manbalarda 1220)'],
      ['Ustozi', 'Xoja Yusuf Hamadoniy'],
      ['Yo‘li', 'Xojagon'],
      ['Merosi', 'Sakkiz qoida — “rashha”lar'],
      ['Ziyoratgohi', 'G‘ijduvon shahri'],
    ],
    sections: [
      {
        h: 'Hayoti',
        p: [
          'Abdulxoliq yoshligida Buxoroda tahsil olgan. Yigirma yoshlar atrofida u mashhur shayx Yusuf Hamadoniy bilan uchrashib, uning shogirdi bo‘lgan va keyinchalik ustozining yo‘lini davom ettirgan.',
          'U umrining asosiy qismini G‘ijduvonda o‘tkazgan, shogirdlar tarbiyalagan va halol mehnat bilan yashashni targ‘ib qilgan.',
        ],
      },
      {
        h: 'Sakkiz qoida',
        p: [
          'G‘ijduvoniy Xojagon yo‘lining sakkiz asosiy qoidasini belgilagan: “hush dar dam” (har nafasda hushyor bo‘lish), “nazar bar qadam” (qadamiga qarash, ya’ni kamtarlik), “safar dar vatan” (o‘z ichki olamiga safar), “xilvat dar anjuman” (odamlar orasida turib, ko‘ngilni Haq bilan tutish), shuningdek “yodkard”, “bozgasht”, “nigohdosht” va “yoddosht”.',
          'U zikrni ovoz chiqarmasdan — xufiya qilishni joriy etgan. Bahouddin Naqshband keyinchalik bu qoidalarga yana uchtasini qo‘shgan va o‘zini G‘ijduvoniyning ma’naviy shogirdi deb bilgan.',
        ],
      },
      {
        h: 'Xotirasi',
        p: [
          'Alloma G‘ijduvonda dafn etilgan. 1433-yilda Mirzo Ulug‘bek uning qabri yonida madrasa qurdirgan. 2003-yilda allomaning 900 yilligi munosabati bilan ziyoratgoh obod qilingan. U Buxoro vohasidagi “Yetti pir” ziyoratining birinchi manzilidir.',
        ],
      },
    ],
    gallery: ['pir-gijduvoniy', 'pir-gijduvon-masjid'],
    lists: [{ h: 'Shu mavzuda', items: ['Bahouddin Naqshband', 'Qoraxoniylar davri (XI–XII asrlar)', 'G‘ijduvon kulolchiligi'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Abdulxoliq G‘ijduvoniy”'],
  },
  {
    slug: 'narshaxiy',
    title: 'Abu Bakr Narshaxiy',
    kicker: 'Tarixchi · 899–959',
    photo: 'ark',
    summary: '“Buxoro tarixi” asarining muallifi — shahar o‘tmishi haqidagi eng qadimgi yozma manba.',
    lead: 'Abu Bakr Muhammad ibn Ja’far Narshaxiy — Buxoroning birinchi tarixchisi. Uning “Buxoro tarixi” asari shahar va voha o‘tmishi haqidagi eng qimmatli yozma manba bo‘lib qolmoqda.',
    facts: [
      ['Yashagan davri', '899–959-yillar'],
      ['Tug‘ilgan joyi', 'Narshax qishlog‘i (Buxoro vohasi)'],
      ['Asari', '“Buxoro tarixi”'],
      ['Yozilgan', '943–944-yillar'],
      ['Bag‘ishlangan', 'Somoniy amir Nuh ibn Nasrga'],
    ],
    sections: [
      {
        h: 'Asarning yaratilishi',
        p: [
          'Narshaxiy Buxoro vohasidagi Narshax qishlog‘ida tug‘ilgan. U o‘z asarini 943–944-yillarda arab tilida yozib, Somoniy amir Nuh ibn Nasrga taqdim etgan.',
          'Arabcha asl nusxa bizgacha yetib kelmagan. 1128-yilda Abu Nasr Ahmad Quboviy uni fors tiliga tarjima qilgan va voqealarni o‘z davrigacha davom ettirgan; keyin asar yana qisqartirilgan. Bizga ana shu qayta ishlangan nusxa ma’lum.',
        ],
      },
      {
        h: 'Asar nima haqida',
        p: [
          'Kitobda Buxoroning qadimiy nomlari, Ark va shahar devorlari, voha qishloqlari, bozorlari va hunarlari tasvirlangan. Islomning kirib kelishi, ilk masjidlarning qurilishi va Somoniylar davlati tarixi batafsil yoritilgan.',
          'Narshaxiy xalq rivoyatlarini ham yozib qoldirgan: Siyovush va Ark haqidagi afsona, Kanpirak devori qurilishi shular jumlasidan. Shu tufayli asar nafaqat tarix, balki xalq og‘zaki ijodi manbai sifatida ham qadrlanadi.',
        ],
      },
      {
        h: 'Ahamiyati',
        p: [
          'Buxoroning Islomdan avvalgi va ilk islomiy davri haqidagi ma’lumotlarning katta qismi faqat shu asar orqali ma’lum. Bu saytdagi qadimiy davrga oid ko‘plab ma’lumotlar ham Narshaxiyga tayanadi.',
        ],
      },
    ],
    lists: [{ h: 'Shu mavzuda', items: ['Qadimiy Buxoro', 'Somoniylar davri (819–999)', 'Ark qal’asi'] }],
    manbalar: ['Abu Bakr Narshaxiy. “Buxoro tarixi”', 'O‘zbekiston Milliy ensiklopediyasi: “Narshaxiy”'],
  },
  {
    slug: 'abu-ali-balamiy',
    title: 'Abu Ali Bal’amiy',
    kicker: 'Vazir va tarixchi · X asr',
    photo: 'somoniylar',
    summary: 'Somoniylar vaziri. Tabariy tarixini qayta ishlab, fors tilidagi ilk yirik nasriy asarlardan birini yaratgan.',
    lead: 'Abu Ali Muhammad ibn Muhammad Bal’amiy — Somoniylar davlatining vaziri va tarixchi. U X asrda Buxoroda yashagan va fors tilidagi ilk yirik tarixiy asar muallifi sifatida tanilgan.',
    facts: [
      ['Yashagan davri', 'X asr (taxminan 970-yillarda vafot etgan)'],
      ['Lavozimi', 'Somoniylar vaziri'],
      ['Asari', '“Tarixi Bal’amiy”'],
      ['Ish boshlangan', '963-yil'],
      ['Otasi', 'Abulfazl Bal’amiy — Nasr II vaziri'],
    ],
    sections: [
      {
        h: 'Vazirlar xonadoni',
        p: [
          'Bal’amiylar — Somoniylar saroyidagi nufuzli xonadon. Abu Alining otasi Abulfazl Bal’amiy amir Nasr II davrida vazir bo‘lgan va shoir Rudakiyning homiysi sifatida tanilgan.',
          'Abu Ali ham otasi yo‘lidan borib, amir Abdulmalik va Mansur ibn Nuh davrida vazirlik qilgan.',
        ],
      },
      {
        h: '“Tarixi Bal’amiy”',
        p: [
          '963-yilda amir Mansur ibn Nuh unga mashhur arab tarixchisi Tabariyning ko‘p jildli tarix kitobini fors tiliga o‘girishni topshirgan. Bal’amiy asarni shunchaki tarjima qilmagan: uni qisqartirgan, tartibga solgan va ayrim joylarini boshqa manbalar asosida to‘ldirgan.',
          'Natijada “Tarixi Bal’amiy” nomi bilan mashhur bo‘lgan asar yuzaga kelgan. U fors-tojik tilidagi eng qadimgi yirik nasriy yodgorliklardan biri hisoblanadi.',
        ],
      },
      {
        h: 'Ahamiyati',
        p: [
          'Bu asar Somoniylar davrida Buxoroda ilm-fan arab tili bilan bir qatorda fors tilida ham rivojlana boshlaganini ko‘rsatadi. Keyingi asrlarda u ko‘p marta ko‘chirilgan va turkiy tillarga ham tarjima qilingan.',
        ],
      },
    ],
    lists: [{ h: 'Shu mavzuda', items: ['Somoniylar davri (819–999)', 'Abu Bakr Narshaxiy', 'Abu Ali ibn Sino'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Bal’amiy”'],
  },
  {
    slug: 'xoja-muhammad-porso',
    title: 'Xoja Muhammad Porso',
    kicker: 'Olim va mutasavvif · 1345–1420',
    photo: 'ulugbek',
    summary: 'Bahouddin Naqshbandning yaqin shogirdi, fiqh, hadis va tasavvufga oid asarlar muallifi.',
    lead: 'Xoja Muhammad Porso — Temuriylar davri Buxorosining yirik olimi va Naqshbandiya tariqatining ko‘zga ko‘ringan vakili. U ustozi Bahouddin Naqshband ta’limotini yozma shaklda keyingi avlodlarga yetkazgan.',
    facts: [
      ['Yashagan davri', 'Taxminan 1345–1420-yillar'],
      ['Tug‘ilgan joyi', 'Buxoro'],
      ['Ustozi', 'Bahouddin Naqshband'],
      ['Asarlari', '“Faslul-xitob”, “Risolai qudsiya”'],
      ['Vafot etgan', '1420-yil, Madina'],
    ],
    sections: [
      {
        h: 'Hayoti',
        p: [
          'Muhammad Porso Buxoroda tug‘ilgan va madrasada fiqh, hadis va tafsir ilmlarini chuqur egallagan. “Porso” — taqvodor, parhezkor degan ma’noni anglatadi; bu laqabni unga ustozi bergani rivoyat qilinadi.',
          'U Bahouddin Naqshbandning eng yaqin shogirdlaridan biri bo‘lgan. 1420-yilda haj safari chog‘ida Madinada vafot etgan va o‘sha yerda dafn qilingan.',
        ],
      },
      {
        h: 'Asarlari',
        p: [
          '“Risolai qudsiya” asarida u ustozi Bahouddin Naqshbandning so‘zlari va hikmatlarini to‘plagan. “Faslul-xitob” esa tasavvuf ta’limotini shariat ilmlari bilan bog‘lab tushuntiruvchi yirik asardir.',
          'Uning asarlari tufayli Naqshbandiya ta’limoti og‘zaki an’anadan yozma ilmga aylangan.',
        ],
      },
      {
        h: 'Kutubxonasi',
        p: [
          'Muhammad Porso Buxoroda boy kutubxona to‘plagan. Bu kutubxona undan keyin ham asrlar davomida saqlangan va olimlar foydalangan; undagi qo‘lyozmalarning bir qismi bugun turli mamlakatlar xazinalarida saqlanadi.',
          'Buxoroda uning nomi bilan bog‘liq madrasa va xilxona saqlanib qolgan.',
        ],
      },
    ],
    lists: [{ h: 'Shu mavzuda', items: ['Bahouddin Naqshband', 'Temuriylar davri', 'Ulug‘bek madrasasi'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Muhammad Porso”'],
  },
];
