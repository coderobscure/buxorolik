// Buxoro tarixining davrlari. Har biri /tarix/<slug>/ sahifasida ochiladi.
// Sanalar manbalarda farqlanadigan joylarda "taxminan" yoki asr ko‘rsatilgan.

import type { Entry } from './entry';
import { xronologiya } from './xronologiya.ts'; // kengaytma bilan: scripts/check-i18n.ts ham shu faylni to‘g‘ridan-to‘g‘ri o‘qiydi

// Xronologiya alohida faylda (xronologiya.ts) — pastda `tarix` ichiga qo‘shiladi
const davrlar: Omit<Entry, 'timeline'>[] = [
  {
    slug: 'qadimiy-buxoro',
    photo: 'ark',
    kicker: 'Mil. avv. I ming yillik',
    title: 'Vohadagi qadimiy shahar',
    summary: 'Zarafshon vohasida shahar hayoti shakllanadi. Ark turgan tepalik Buxoroning eng qadimgi qatlamlarini saqlaydi.',
    lead: 'Buxoro Zarafshon daryosining quyi oqimidagi serhosil vohada, Qizilqum chegarasida paydo bo‘lgan. Arxeologik qatlamlar shahar yoshini kamida 2500 yil deb belgilashga asos bergan.',
    facts: [
      ['Joylashuvi', 'Zarafshon quyi oqimi, Buxoro vohasi'],
      ['Eng qadimgi qatlamlar', 'Mil. avv. I ming yillik o‘rtalari'],
      ['Madaniy qatlam', 'Ark hududida taxminan 20 metr'],
      ['Qadimiy qo‘shnilari', 'Poykent, Varaxsha, Romitan'],
      ['Yubiley', '1997-yilda 2500 yilligi nishonlangan'],
    ],
    sections: [
      {
        h: 'Voha va shaharning paydo bo‘lishi',
        p: [
          'Zarafshon daryosi Qizilqum etagiga yetganda tarmoqlarga bo‘linib, keng voha hosil qiladi. Qadimgi dehqonlar bu yerda ariqlar qazib, sug‘orma dehqonchilikni yo‘lga qo‘ygan. Shahar ichidan o‘tgan Shohrud arig‘i asrlar davomida Buxoroni suv bilan ta’minlab kelgan.',
          'Arxeologlar Ark qal’asi va eski shahriston hududida olib borgan qazishmalar davomida qalinligi taxminan 20 metrga yetadigan madaniy qatlamlarni o‘rgangan. Eng quyi qatlamlar miloddan avvalgi I ming yillik o‘rtalariga oid deb baholangan. Shu tadqiqotlar asosida 1997-yilda YUNESKO ishtirokida Buxoroning 2500 yilligi nishonlangan.',
        ],
      },
      {
        h: 'Shahar nomi haqida',
        p: [
          'Buxoro nomining kelib chiqishi haqida ikki asosiy taxmin bor. Birinchisiga ko‘ra, u sug‘d tilidagi “baxtli, obod joy” ma’nosidagi so‘zdan olingan. Ikkinchisiga ko‘ra, sanskrit tilidagi “vihara” — ibodatxona so‘zi bilan bog‘liq.',
          'X asr tarixchisi Narshaxiy shaharning boshqa nomlarini ham keltiradi: Numijkat, “Madinat us-sufriya” (mis shahar), “Madinat ut-tujjor” (savdogarlar shahri) va Foxira. Bu nomlar Buxoroning qadimdan hunarmandchilik va savdo markazi bo‘lganidan dalolat beradi.',
        ],
      },
      {
        h: 'Shahar tuzilishi va voha shaharlari',
        p: [
          'Qadimgi Buxoro uch qismdan iborat bo‘lgan: hukmdor qarorgohi joylashgan ark (ko‘handiz), devor bilan o‘ralgan shahriston va savdo-hunarmandchilik mahallalari joylashgan rabod. Islomdan avvalgi davrda shaharni buxorxudotlar sulolasi boshqargan va o‘z tangalarini zarb qilgan.',
          'Voha faqat bitta shahardan iborat bo‘lmagan. G‘arbda buxorxudotlar qarorgohi Varaxsha, janubi-g‘arbda “savdogarlar shahri” deb atalgan Poykent joylashgan. Narshaxiyning yozishicha, Romitan Buxorodan ham qadimiyroq hisoblangan. Bu shaharlar Buyuk Ipak yo‘lidagi savdoda muhim o‘rin tutgan.',
        ],
      },
      {
        h: 'Kanpirak devori',
        p: [
          'Buxoro vohasi ko‘chmanchilar hujumidan himoyalanish uchun uzun mudofaa devori bilan o‘rab olingan. “Kanpirak devori” nomi bilan mashhur bu tizimning umumiy uzunligi tadqiqotchilar tomonidan 400 kilometrdan ortiq deb baholanadi. Unda o‘nlab qo‘rg‘on, istehkom va darvozalar bo‘lgan.',
          'Yozma manbalarga ko‘ra, devor VIII–IX asrlarda qurilgan va ta’mirlab turilgan. Somoniylar davrida davlat mustahkamlangach, unga ehtiyoj kamaygan. Devor qoldiqlari bugun ham vohaning ayrim joylarida saqlangan.',
        ],
      },
    ],
    lists: [{ h: 'Shu davr yodgorliklari', items: ['Ark qal’asi', 'Poykent shahar xarobasi (Qorako‘l tumani)', 'Varaxsha xarobasi (Jondor tumani)'] }],
    manbalar: ['Abu Bakr Narshaxiy. “Buxoro tarixi”', 'YUNESKO Butunjahon merosi markazi: Buxoro tarixiy markazi', 'Buxoro vohasi mudofaa devori bo‘yicha arxeologik tadqiqotlar (ISAW, Nyu-York universiteti)'],
  },
  {
    slug: 'islom-nuri',
    photo: 'magoki-attori',
    kicker: 'VIII asr',
    title: 'Islom nuri',
    summary: 'Buxoro Islom olami tarkibiga kiradi. 712–713-yillarda Ark ichida shaharning ilk jome masjidi bunyod etiladi.',
    lead: 'VIII asr boshida Buxoro Islom olami tarkibiga kirdi va bir-ikki asr ichida uning eng nufuzli ilm markazlaridan biriga aylandi. “Qubbat ul-Islom” — “Islom gumbazi” degan sharafli nom shu davrdan meros.',
    facts: [
      ['706-yil', 'Poykent xalifalik tarkibiga kiradi'],
      ['709-yil', 'Buxoro xalifalik tarkibiga kiradi'],
      ['712–713 (hijriy 94)', 'Ark ichida ilk jome masjidi'],
      ['Sarkarda', 'Qutayba ibn Muslim'],
      ['810-yil', 'Imom al-Buxoriy tavalludi'],
    ],
    sections: [
      {
        h: 'Xalifalik tarkibiga kirishi',
        p: [
          'Umaviylar xalifaligi davrida Xuroson noibi Qutayba ibn Muslim 706–709-yillarda Buxoro vohasiga bir necha bor yurish qilgan. 706-yilda Poykent, 709-yilda esa Buxoroning o‘zi xalifalik tarkibiga kirgan.',
          'O‘sha paytda shaharni buxorxudotlar sulolasi boshqargan. Narshaxiyning yozishicha, Qutayba buxorxudot Tug‘shodani taxtda qoldirgan, ya’ni mahalliy boshqaruv bir muddat saqlanib qolgan.',
        ],
      },
      {
        h: 'Ilk masjidlar',
        p: [
          'Narshaxiy “Buxoro tarixi” asarida hijriy 94-yilda (milodiy 712–713) Ark ichida shaharning birinchi jome masjidi qurilganini qayd etadi. Aholi orasida musulmonlar ko‘paygach, Ark bilan shahriston oralig‘ida kattaroq jome masjidi, shahar tashqarisida esa hayit namozlari uchun namozgoh barpo etilgan.',
          'Bugungi Magoki Attori masjidi o‘rnida ham qadimda Moh bozori va ibodatxona bo‘lgani, keyinchalik u yerda masjid qurilgani manbalarda aytiladi. Shu tariqa shaharning eski muqaddas joylari yangi mazmun kasb etgan.',
        ],
      },
      {
        h: 'Ilm markaziga aylanishi',
        p: [
          'VIII asr oxiri — IX asr boshida Buxoroda Abu Hafs Kabir Buxoriy (767–832) faoliyat yuritgan. U hanafiy fiqhini Movarounnahrda keng yoygan, uning dars halqasidan ko‘plab olimlar yetishib chiqqan.',
          '810-yilda Buxoroda Muhammad ibn Ismoil al-Buxoriy dunyoga keldi. U yoshligidan hadis ilmini o‘rganib, ilm yo‘lida ko‘plab shaharlarni kezgan. Uning “Al-Jome’ as-sahih” asari Islom olamida Qur’oni karimdan keyingi eng ishonchli manba sifatida e’tirof etiladi. Imom al-Buxoriy 870-yilda Samarqand yaqinidagi Xartang qishlog‘ida vafot etgan.',
        ],
      },
      {
        h: 'Davrning merosi',
        p: [
          'Olimlarining ko‘pligi va ilm dargohlarining shuhrati sababli Buxoro “Qubbat ul-Islom”, keyinchalik esa “Buxoroi sharif” deb ulug‘langan. Bu davrda qo‘yilgan ilmiy poydevor Somoniylar zamonidagi yuksalishga zamin yaratdi.',
        ],
      },
    ],
    lists: [{ h: 'Shu davr yodgorliklari', items: ['Ark qal’asi (ilk masjid o‘rni)', 'Magoki Attori masjidi', 'Abu Hafs Kabir ziyoratgohi'] }],
    manbalar: ['Abu Bakr Narshaxiy. “Buxoro tarixi”', 'O‘zbekiston Milliy ensiklopediyasi: “Buxoro”, “Buxoriy” maqolalari'],
  },
  {
    slug: 'somoniylar',
    photo: 'somoniylar',
    kicker: '819–999',
    title: 'Somoniylar — oltin davr',
    summary: 'Ismoil Somoniy davrida Buxoro poytaxtga aylanadi va Islom olamining ilm markazlaridan biri bo‘ladi.',
    lead: 'Somoniylar davrida Buxoro Movarounnahr va Xurosonni birlashtirgan yirik davlatning poytaxti bo‘ldi. Rudakiy she’rlari, Ibn Sino tahsil olgan kutubxona va Somoniylar maqbarasi shu davr mahsuli.',
    facts: [
      ['Sulola davri', '819–999-yillar'],
      ['Ismoil Somoniy', '892–907-yillarda hukmronlik qilgan'],
      ['900-yil', 'Balx yaqinidagi g‘alaba, Xuroson qo‘shiladi'],
      ['943–944', 'Narshaxiy “Buxoro tarixi”ni yozadi'],
      ['980-yil', 'Afshonada Ibn Sino tug‘iladi'],
      ['999-yil', 'Buxoroni Qoraxoniylar egallaydi'],
    ],
    sections: [
      {
        h: 'Sulolaning yuksalishi',
        p: [
          'Sulola asoschisi Somonxudot avlodlari 819-yilda Movarounnahrning turli viloyatlariga noib etib tayinlangan: Nuh — Samarqandga, Ahmad — Farg‘onaga, Yahyo — Shoshga, Ilyos — Hirotga. 874-yilda Ismoil ibn Ahmad Buxoroga hokim bo‘lib keldi.',
          '892-yildan Ismoil Somoniy butun Movarounnahr hukmdoriga aylandi. 900-yilda Balx yaqinida Safforiylar hukmdori Amr ibn Lays ustidan g‘alaba qozonib, Xurosonni ham o‘z davlatiga qo‘shdi. Poytaxt Buxoro bo‘lib qoldi.',
        ],
      },
      {
        h: 'Davlat boshqaruvi va savdo',
        p: [
          'Somoniylar markazlashgan boshqaruv tizimini yaratgan. Narshaxiy Registon maydoni atrofida joylashgan o‘nta devonni — moliya, pochta, qozilik, vaqf va boshqa idoralarni sanab o‘tadi. Ismoil Somoniy xalq xotirasida adolatli hukmdor sifatida qolgan.',
          'Savdo yo‘llari xavfsiz bo‘lgani uchun Buxoro bozorlari gavjumlashgan. Somoniylar zarb qilgan kumush dirhamlar Sharqiy Yevropa va Skandinaviyagacha bo‘lgan hududlarda topilgan — bu o‘sha davr savdosining ko‘lamini ko‘rsatadi.',
        ],
      },
      {
        h: 'Ilm va adabiyot',
        p: [
          'Nasr II (914–943) davri madaniy yuksalish cho‘qqisi hisoblanadi. Saroyda vazirlar Jayhoniy va Bal’amiy faoliyat yuritgan, shoir Abu Abdulloh Rudakiy ijod qilgan. 943–944-yillarda Abu Bakr Narshaxiy “Buxoro tarixi” asarini yozgan.',
          'Somoniylar saroyi kutubxonasi o‘z davrining eng boy kitob xazinalaridan biri bo‘lgan. 980-yilda Buxoro yaqinidagi Afshona qishlog‘ida tug‘ilgan Abu Ali ibn Sino yoshligida amir Nuh ibn Mansurni davolagan va mukofot sifatida shu kutubxonadan foydalanishga ruxsat olgan. U o‘z tarjimai holida bu yerda boshqa hech qayerda uchramagan kitoblarni ko‘rganini yozadi.',
        ],
      },
      {
        h: 'Somoniylar maqbarasi',
        p: [
          'IX asr oxiri — X asr boshiga oid bu maqbara Markaziy Osiyoda saqlanib qolgan eng qadimgi islomiy me’moriy obidalardan biridir. Kub shaklidagi bino ustiga gumbaz qo‘yilgan, devorlari esa pishiq g‘ishtdan to‘qilgandek naqshlar bilan terilgan.',
          'Asrlar davomida maqbara qabriston tuprog‘i ostida qolib ketgani uchun bosqinlar va tabiiy ofatlardan omon qolgan. 1930-yillarda arxeologlar uni qazib ochgan va ta’mirlagan.',
        ],
      },
      {
        h: 'Davr yakuni',
        p: [
          'X asr oxirida ichki nizolar davlatni zaiflashtirdi. 999-yilda Buxoroni Qoraxoniylar egalladi, Xuroson esa G‘aznaviylar qo‘liga o‘tdi. Shunga qaramay, Somoniylar davrida shakllangan ilmiy va adabiy an’analar keyingi asrlarda ham davom etdi.',
        ],
      },
    ],
    lists: [{ h: 'Shu davr yodgorliklari', items: ['Ismoil Somoniy maqbarasi', 'Afshona — Ibn Sino muzeyi (Peshku tumani)'] }],
    manbalar: ['Abu Bakr Narshaxiy. “Buxoro tarixi”', 'Abu Ali ibn Sino. Tarjimai hol', 'O‘zbekiston Milliy ensiklopediyasi: “Somoniylar” maqolasi'],
  },
  {
    slug: 'qoraxoniylar',
    photo: 'minora-tepasi',
    kicker: 'XI–XII asrlar',
    title: 'Qoraxoniylar me’morchiligi',
    summary: '1127-yilda Arslonxon buyrug‘i bilan Minorai Kalon qad ko‘taradi. Namozgoh va Magoki Attori masjidlari shu davrga oid.',
    lead: 'Qoraxoniylar davrida Buxoro me’morchiligida pishiq g‘isht san’ati yuksak darajaga chiqdi. Shaharning ramzi — Minorai Kalon aynan shu davrda bunyod etilgan.',
    facts: [
      ['999-yil', 'Buxoro Qoraxoniylar davlati tarkibida'],
      ['Arslonxon Muhammad', '1102–1130-yillarda hukmronlik qilgan'],
      ['1119–1120', 'Namozgoh masjidi'],
      ['1127-yil', 'Minorai Kalon'],
      ['Minora balandligi', 'Taxminan 46,5 metr'],
      ['Usta', 'Baqo'],
    ],
    sections: [
      {
        h: 'Yangi sulola davrida',
        p: [
          '999-yildan Movarounnahr turkiy Qoraxoniylar sulolasi qo‘l ostiga o‘tdi. Davlat poytaxti Samarqand bo‘lsa-da, Buxoro diniy va savdo markazi sifatidagi mavqeini saqlab qoldi.',
          'XII asrda shaharning diniy va ma’muriy hayotida “sadrlar” — Oli Burhon xonadoni vakillari katta o‘rin tutgan. Ular hanafiy fiqhining yirik olimlari bo‘lib, madrasalar va vaqf mulklariga rahbarlik qilgan.',
        ],
      },
      {
        h: 'Arslonxon qurilishlari',
        p: [
          'Arslonxon Muhammad davrida Buxoroda keng ko‘lamli qurilishlar olib borilgan. Shahar devorlari tiklangan, jome masjidi qayta qurilgan, 1119–1120-yillarda shahar tashqarisida hayit namozlari uchun Namozgoh masjidi barpo etilgan.',
          'Manbalarga ko‘ra, jome masjidi yonidagi avvalgi minora qulab tushgan. Shundan so‘ng Arslonxon yangi, yanada mustahkam minora qurishni buyurgan.',
        ],
      },
      {
        h: 'Minorai Kalon',
        p: [
          '1127-yilda qurilgan minoraning balandligi taxminan 46,5 metr, poydevor qismidagi diametri 9 metrga yaqin. Tanasi yuqoriga torayib boradi va har biri boshqacha naqsh bilan terilgan g‘isht belbog‘lar bilan bezatilgan. Tepasidagi o‘n olti ravoqli mezana ostida muqarnas kamari joylashgan.',
          'Minoradagi kufiy yozuvlarda qurilish sanasi va ustaning nomi — Baqo qayd etilgan. Yuqori qismidagi firuza sirli belbog‘ Markaziy Osiyo me’morchiligida sirlangan koshin ishlatilishining ilk namunalaridan sanaladi.',
          'Minoradan kuniga besh mahal azon aytilgan, u kuzatuv minorasi va sahrodan kelayotgan karvonlar uchun mayoq vazifasini ham bajargan. To‘qqiz asr davomida u zilzilalar va urushlardan omon chiqqan.',
        ],
      },
      {
        h: 'Davrning boshqa obidalari',
        p: [
          'Magoki Attori masjidining naqshinkor janubiy peshtoqi XII asrga oid. Masjid asrlar davomida yer sathidan pastda qolib ketgan va 1930-yillarda arxeologlar tomonidan qazib ochilgan.',
          'Buxoro yaqinidagi Vobkent minorasi 1196–1198-yillarda qurilgan bo‘lib, Minorai Kalonning kichikroq va nafisroq ko‘rinishini eslatadi. Shu davrda G‘ijduvonda Xojagon tariqatining asoschilaridan Abdulxoliq G‘ijduvoniy (1103–1179) yashagan.',
          'XIII asr boshida Buxoro Xorazmshohlar davlati tarkibiga o‘tdi. Ko‘p o‘tmay shahar og‘ir sinovga duch keldi.',
        ],
      },
    ],
    lists: [{ h: 'Shu davr yodgorliklari', items: ['Minorai Kalon', 'Namozgoh masjidi', 'Magoki Attori masjidi', 'Vobkent minorasi'] }],
    manbalar: ['Abu Bakr Narshaxiy. “Buxoro tarixi” (keyingi davr qo‘shimchalari bilan)', 'Minorai Kalondagi kufiy bitiklar', 'O‘zbekiston Milliy ensiklopediyasi: “Minorai Kalon” maqolasi'],
  },
  {
    slug: 'mogullar-bosqini',
    photo: 'boxarziy',
    kicker: '1220-yil va XIII–XIV asrlar',
    title: 'Mo‘g‘ullar bosqini',
    summary: '1220-yilda shahar og‘ir vayronagarchilikni boshdan kechiradi, biroq asta-sekin qayta tiklanadi.',
    lead: '1220-yil fevralida Chingizxon qo‘shini Buxoroni qamal qildi. Shahar yondirildi va vayron bo‘ldi, ammo bir necha o‘n yil ichida ilm va ma’naviyat markazi sifatida qayta tiklana boshladi.',
    facts: [
      ['1220-yil fevral', 'Chingizxon qo‘shini Buxoroni qamal qiladi'],
      ['Ark mudofaasi', 'Taxminan 12 kun davom etgan'],
      ['1238-yil', 'Mahmud Torobiy qo‘zg‘oloni'],
      ['1261-yil', 'Shayx Sayfiddin Boxarziy vafoti'],
      ['1318-yil', 'Bahouddin Naqshband tavalludi'],
    ],
    sections: [
      {
        h: 'Shahar qamali',
        p: [
          'Chingizxon qo‘shini Qizilqum orqali kutilmagan tomondan kelib, 1220-yil fevral oyida Buxoro ostonasida paydo bo‘ldi. Bir necha kunlik qamaldan so‘ng shahar darvozalari ochildi, biroq Ark himoyachilari taxminan o‘n ikki kun davomida qarshilik ko‘rsatdi.',
          'Jang paytida chiqqan yong‘in asosan yog‘ochdan qurilgan mahallalarni kulga aylantirdi. Aholining bir qismi shahardan haydab chiqarilgan, hunarmandlar esa olib ketilgan. Bu voqealarni tarixchilar Juvayniy va Ibn al-Asir batafsil yozib qoldirgan.',
        ],
      },
      {
        h: 'Minora haqidagi rivoyat',
        p: [
          'Xalq orasida shunday rivoyat saqlangan: Chingizxon Minorai Kalonning tepasiga qaraganida bosh kiyimi tushib ketgan va uni olish uchun egilgan. Shunda u “meni egilishga majbur qilgan minora” deb, uni buzmaslikni buyurgan emish.',
          'Bu — tarixiy hujjat emas, rivoyat. Ammo minoraning 1220-yilgi vayronagarchilikdan omon qolgani haqiqat.',
        ],
      },
      {
        h: 'Tiklanish yillari',
        p: [
          'Bosqindan keyin Movarounnahrni boshqargan Mahmud Yalavoch va uning o‘g‘li Mas’udbek davrida shahar asta-sekin tiklana boshladi. XIII asr o‘rtalarida Buxoroda Mas’udiya va Xoniya madrasalari qurilgan; Juvayniyning yozishicha, ularning har birida mingga yaqin talaba tahsil olgan.',
          '1238-yilda Torob qishlog‘ilik hunarmand Mahmud Torobiy boshchiligida bosqinchilar va zulmga qarshi xalq qo‘zg‘oloni ko‘tarildi. Qo‘zg‘olon bostirilgan bo‘lsa-da, xalq xotirasida ozodlik uchun kurash ramzi bo‘lib qoldi.',
          '1273 va 1316-yillarda shahar yana harbiy hujumlardan zarar ko‘rdi. 1333-yil atrofida Buxoroga kelgan sayyoh Ibn Battuta masjid va madrasalarning ko‘pi hali vayrona holda ekanini yozgan.',
        ],
      },
      {
        h: 'Ma’naviy uyg‘onish',
        p: [
          'Og‘ir davrda xalqning ma’naviy tayanchi ulamolar va mutasavviflar bo‘ldi. Kubraviya tariqati shayxi Sayfiddin Boxarziy (1190–1261) Buxoroda xonaqoh ochib, ko‘plab shogirdlar tarbiyalagan. Rivoyatlarga ko‘ra, Oltin O‘rda xoni Berkaxon uning huzurida Islomni qabul qilgan. Shayx maqbarasi yonida 1358-yilda Bayonqulixon maqbarasi qurilgan.',
          '1318-yilda Buxoro yaqinidagi Qasri Hinduvon qishlog‘ida Bahouddin Naqshband tug‘ildi. Keyinchalik bu qishloq “Qasri Orifon” — oriflar qasri deb atala boshlandi.',
        ],
      },
    ],
    lists: [{ h: 'Shu davr yodgorliklari', items: ['Minorai Kalon', 'Sayfiddin Boxarziy maqbarasi', 'Bayonqulixon maqbarasi', 'Bahouddin Naqshband majmuasi'] }],
    manbalar: ['Atomalik Juvayniy. “Tarixi jahongusho”', 'Ibn al-Asir. “Al-Komil fit-tarix”', 'Ibn Battuta. “Sayohatnoma”'],
  },
  {
    slug: 'temuriylar',
    photo: 'ulugbek',
    kicker: 'XIV asr oxiri — XV asr',
    title: 'Temuriylar davri',
    summary: '1417-yilda Mirzo Ulug‘bek Buxoroda madrasa qurdiradi. Naqshbandiya tariqati keng yoyiladi.',
    lead: 'Amir Temur va Temuriylar davrida Buxoro ilm va ziyorat markazi sifatida qayta yuksaldi. Mirzo Ulug‘bek madrasasi peshtoqidagi ilm haqidagi hadis o‘sha davr ruhini ifodalaydi.',
    facts: [
      ['1370-yil', 'Buxoro Amir Temur davlati tarkibida'],
      ['1379–1380', 'Chashmai Ayub qayta quriladi'],
      ['1389-yil', 'Bahouddin Naqshband vafoti'],
      ['1417-yil', 'Ulug‘bek madrasasi'],
      ['Me’mor', 'Ismoil ibn Tohir Isfahoniy'],
    ],
    sections: [
      {
        h: 'Amir Temur davlati tarkibida',
        p: [
          '1370-yilda Amir Temur Movarounnahrda markazlashgan davlat tuzdi. Poytaxt Samarqand bo‘ldi, Buxoro esa ilm-ma’rifat va ziyorat shahri sifatida ravnaq topdi.',
          '1379–1380-yillarda Chashmai Ayub maqbarasi qayta qurilgan. Uning konussimon gumbazi Buxoro uchun g‘ayrioddiy bo‘lib, Xorazm me’morchiligi an’analarini eslatadi — bu qurilishda xorazmlik ustalar ishtirok etgani bilan izohlanadi.',
        ],
      },
      {
        h: 'Ulug‘bek madrasasi',
        p: [
          'Mirzo Ulug‘bek qurdirgan uch madrasaning birinchisi 1417-yilda Buxoroda bunyod etilgan; keyin Samarqand va G‘ijduvonda ham madrasalar qurilgan. Buxorodagi madrasa me’mori Ismoil ibn Tohir Isfahoniydir.',
          'Madrasa eshigiga “Ilm olish har bir muslim va muslima uchun farzdir” mazmunidagi hadis bitilgan. Peshtoq bezaklaridagi yulduzsimon naqshlar Ulug‘bekning falakiyot ilmiga qiziqishini eslatadi. XVI asr oxirida madrasa ta’mirlangan.',
        ],
      },
      {
        h: 'Naqshbandiya tariqati',
        p: [
          'Bahouddin Naqshband (1318–1389) ta’limotining asosiy shiori — “Dil ba yoru, dast ba kor”, ya’ni “Qalbing Alloh bilan, qo‘ling mehnatda bo‘lsin”. Bu ta’limot halol mehnat, kamtarlik va odamlarga foyda keltirishni targ‘ib qilgan.',
          'Uning shogirdlari Alouddin Attor va Xoja Muhammad Porso (1345–1420) tariqatni keng yoygan. Xoja Muhammad Porso yirik olim bo‘lib, uning Buxorodagi kutubxonasi o‘z davrida mashhur edi. Keyingi asrlarda Naqshbandiya Hindiston, Onado‘li va boshqa o‘lkalarga tarqaldi.',
        ],
      },
    ],
    lists: [{ h: 'Shu davr yodgorliklari', items: ['Ulug‘bek madrasasi', 'Chashmai Ayub', 'Bahouddin Naqshband majmuasi', 'G‘ijduvondagi Ulug‘bek madrasasi'] }],
    manbalar: ['Ulug‘bek madrasasidagi bitiklar', 'O‘zbekiston Milliy ensiklopediyasi: “Bahouddin Naqshband”, “Ulug‘bek madrasasi” maqolalari'],
  },
  {
    slug: 'shayboniylar',
    photo: 'mir-arab',
    kicker: 'XVI asr',
    title: 'Shayboniylar poytaxti',
    summary: 'Poi Kalon ansambli shakllanadi. Abdullaxon II davrida savdo toqlari, madrasalar va karvonsaroylar quriladi.',
    lead: 'XVI asrda Buxoro yirik davlatning poytaxtiga aylandi va bugun biz ko‘rib turgan qiyofasining katta qismini oldi: Poi Kalon ansambli, savdo toqlari, Ko‘kaldosh madrasasi shu asrda bunyod etilgan.',
    facts: [
      ['1500-yil', 'Shayboniyxon Buxoroni egallaydi'],
      ['1512-yil', 'G‘ijduvon yonidagi jang'],
      ['1514-yil', 'Kalon masjidi qurib bitkaziladi'],
      ['1535–1536', 'Mir Arab madrasasi'],
      ['1557–1598', 'Abdullaxon II davri'],
      ['1558-yil', 'Ingliz elchisi Jenkinson tashrifi'],
    ],
    sections: [
      {
        h: 'Poytaxtga aylanish',
        p: [
          '1500-yilda Muhammad Shayboniyxon Buxoroni egalladi. U halok bo‘lgach, 1511–1512-yillarda Zahiriddin Muhammad Bobur Movarounnahrni qaytarib olishga uringan, ammo 1512-yilda G‘ijduvon yonidagi jangda Ubaydullaxon qo‘shini g‘alaba qozondi.',
          'Ubaydullaxon xonlik qilgan 1530-yillarda davlat markazi Samarqanddan Buxoroga ko‘chdi. Shu davrdan davlat “Buxoro xonligi” deb atala boshlandi.',
        ],
      },
      {
        h: 'Poi Kalon ansambli',
        p: [
          '1514-yilda qurib bitkazilgan Kalon masjidi Markaziy Osiyodagi eng katta jome masjidlaridan biridir. Uning hovlisini 208 ustunga tayangan 288 gumbazli ayvonlar o‘rab turadi, bayram kunlari bu yerga o‘n mingdan ortiq namozxon sig‘adi.',
          'Masjid qarshisidagi Mir Arab madrasasi 1535–1536-yillarda Ubaydullaxon mablag‘i hisobiga, Naqshbandiya shayxi Abdulloh Yamaniy — Mir Arab tashabbusi bilan qurilgan. Ikki moviy gumbazning biri ostida darsxona, ikkinchisi ostida maqbara joylashgan.',
          'Minorai Kalon, masjid va madrasa birgalikda “Poi Kalon” — “Buyuk minora poyi” ansamblini tashkil etadi.',
        ],
      },
      {
        h: 'Abdullaxon II davri',
        p: [
          'Abdullaxon II davlatni birlashtirib, savdo va qurilishga katta e’tibor qaratdi. Chorrahalarda gumbazli savdo toqlari qurildi: Toqi Zargaron (1569–1570), Toqi Telpakfurushon (1570–1571), Toqi Sarrofon, shuningdek, yopiq savdo rastasi — Tim Abdullaxon (1577).',
          'Shu davrda Ko‘kaldosh madrasasi (1568–1569), Modarixon (1566–1567) va Abdullaxon (1588–1590) madrasalaridan iborat Qo‘sh madrasa, shahar tashqarisida esa Chor Bakr majmuasi (1560–1563) bunyod etildi. Butun mamlakatda karvonsaroylar, sardobalar va ko‘priklar qurilgan.',
        ],
      },
      {
        h: 'Savdo va elchilik',
        p: [
          'Buxoro bozorlarida Hindiston, Eron, Xitoy va Rossiyadan kelgan savdogarlar uchrashgan. 1558-yilda shaharga ingliz savdogari va elchisi Entoni Jenkinson kelib, Buxoro savdosi haqida ma’lumot yozib qoldirgan.',
          'Buxoroda to‘qilgan matolar, qog‘oz va hunarmandchilik buyumlari uzoq o‘lkalarga eksport qilingan. Savdo toqlarining har biri ma’lum bir hunar yoki savdo turiga ixtisoslashgan edi.',
        ],
      },
    ],
    lists: [{ h: 'Shu davr yodgorliklari', items: ['Kalon masjidi', 'Mir Arab madrasasi', 'Toqi Zargaron', 'Ko‘kaldosh madrasasi', 'Chor Bakr majmuasi'] }],
    manbalar: ['Hofiz Tanish Buxoriy. “Abdullanoma”', 'O‘zbekiston Milliy ensiklopediyasi: “Shayboniylar”, “Buxoro xonligi” maqolalari'],
  },
  {
    slug: 'ashtarxoniylar',
    photo: 'nodir-devonbegi',
    kicker: 'XVII asr — XVIII asr o‘rtasi',
    title: 'Ashtarxoniylar davri',
    summary: 'Labi hovuz ansambli va Abdulazizxon madrasasi bunyod etiladi. Buxoro Ipak yo‘lining yirik savdo bekati bo‘lib qoladi.',
    lead: 'XVII asrda Buxoro yuragida Labi hovuz ansambli paydo bo‘ldi. Ashtarxoniylar davri nafis koshinkorlik, kitobat san’ati va tibbiyot ilmi rivoji bilan yodda qolgan.',
    facts: [
      ['Sulola davri', 'XVII asr boshi — XVIII asr o‘rtasi'],
      ['Imomqulixon', '1611–1642-yillarda hukmronlik qilgan'],
      ['1619–1623', 'Labi hovuz ansambli'],
      ['1652-yil', 'Abdulazizxon madrasasi'],
      ['1712-yil', 'Bolo hovuz masjidi'],
      ['1740-yil', 'Nodirshoh yurishi'],
    ],
    sections: [
      {
        h: 'Yangi sulola',
        p: [
          'Abdullaxon II vafotidan so‘ng hokimiyat Ashtarxoniylar (Joniylar) sulolasiga o‘tdi. Imomqulixon (1611–1642) davrida mamlakatda nisbatan tinchlik va farovonlik hukm surgan, savdo va hunarmandchilik rivojlangan.',
        ],
      },
      {
        h: 'Labi hovuz ansambli',
        p: [
          'Imomqulixonning vaziri Nodir devonbegi shahar markazida katta hovuz qazdirib, atrofini obod qildirgan. Taxminan 1620-yilda qazilgan hovuzga suv Shohrud arig‘idan kelgan. Uning g‘arbida xonaqoh (1619–1620), sharqida madrasa (1622–1623) qurilgan.',
          'Shimol tomondagi Ko‘kaldosh madrasasi bilan birga bu binolar yaxlit ansambl hosil qiladi. Hovuz bo‘yidagi qadimiy tut daraxtlari soyasi asrlar davomida shahar ahlining sevimli dam olish maskani bo‘lib kelgan.',
        ],
      },
      {
        h: 'Abdulazizxon va ilm homiyligi',
        p: [
          'Abdulazizxon (1645–1681) kitobsevar hukmdor bo‘lib, saroyida xattotlar va musavvirlar ishlagan boy kutubxona tashkil etgan. 1652-yilda u Ulug‘bek madrasasi qarshisida o‘z madrasasini qurdirgan. Ikki madrasa yuzma-yuz — “qo‘sh” usulida joylashgan bo‘lib, ikki davr me’morchiligini solishtirish imkonini beradi.',
          'Abdulazizxon madrasasi rang-barang koshinlari, muqarnaslari va naqshlari bilan ajralib turadi. Uning ukasi Subhonqulixon (1681–1702) tibbiyotga oid asar yozgan va Buxoroda “Dor ush-shifo” — shifoxona-madrasa qurdirgan.',
        ],
      },
      {
        h: 'Davr yakuni',
        p: [
          '1712-yilda Ark qarshisida Bolo hovuz masjidi barpo etildi. XVIII asrning birinchi yarmida markaziy hokimiyat zaiflashdi. 1740-yilda Eron hukmdori Nodirshoh Buxoroga yurish qildi. 1747-yildan amaldagi hokimiyat mang‘it urug‘i yetakchilari qo‘liga o‘tdi.',
        ],
      },
    ],
    lists: [{ h: 'Shu davr yodgorliklari', items: ['Labi hovuz', 'Nodir devonbegi madrasasi va xonaqohi', 'Abdulazizxon madrasasi', 'Bolo hovuz masjidi'] }],
    manbalar: ['Mahmud ibn Vali. “Bahr ul-asror”', 'O‘zbekiston Milliy ensiklopediyasi: “Ashtarxoniylar”, “Labi hovuz” maqolalari'],
  },
  {
    slug: 'buxoro-amirligi',
    photo: 'sitorai-mohi-xosa',
    kicker: '1756–1920',
    title: 'Buxoro amirligi',
    summary: 'Mang‘itlar sulolasi davrida Chor Minor va Sitorai Mohi Xosa quriladi. XX asr boshida jadidlar harakati shakllanadi.',
    lead: 'Mang‘itlar sulolasi davrida Buxoro amirlik poytaxti bo‘ldi. Bu davr Chor Minor kabi o‘ziga xos obidalar, temir yo‘lning kirib kelishi va jadid ma’rifatparvarlarining faoliyati bilan tarixda qoldi.',
    facts: [
      ['1756-yil', 'Muhammad Rahimxon taxtga chiqadi'],
      ['1785–1800', 'Amir Shohmurod davri'],
      ['1807-yil', 'Chor Minor'],
      ['1868-yil', 'Amirlik Rossiya protektoratiga aylanadi'],
      ['1888-yil', 'Temir yo‘l Kogonga yetib keladi'],
      ['1910–1920', 'Amir Olimxon — so‘nggi amir'],
    ],
    sections: [
      {
        h: 'Mang‘itlar sulolasi',
        p: [
          '1756-yilda mang‘it urug‘idan bo‘lgan Muhammad Rahim xon deb e’lon qilindi. Uning vorislaridan Shohmurod (1785–1800) “amir” unvonini qabul qilgan, shundan davlat “Buxoro amirligi” deb yuritilgan.',
          'Amir Shohmurod taqvodorligi va sodda hayot tarzi tufayli xalq orasida “Amiri Ma’sum” nomini olgan. U pul islohoti o‘tkazgan, sug‘orish tarmoqlarini tiklagan, madrasalarga vaqf mulklarini qaytargan. Uning o‘g‘li Amir Haydar (1800–1826) o‘zi ham madrasada dars bergan.',
        ],
      },
      {
        h: 'Davr me’morchiligi',
        p: [
          '1807-yilda badavlat savdogar Xalifa Niyozqul qurdirgan madrasaning darvozaxonasi — Chor Minor Buxoroning eng o‘ziga xos obidalaridan biridir. To‘rt minorasining har biri boshqacha bezatilgan.',
          'Shahar shimolida amirlarning yozgi qarorgohi — Sitorai Mohi Xosa saroyi bunyod etilgan. Uning yangi qismi 1912–1918-yillarda qurilgan; mashhur “Oq zal”ning ganch bezaklarini usta Shirin Murodov boshchiligidagi buxorolik ustalar ishlagan. 1917-yilda Bolo hovuz masjidiga baland yog‘och ustunli ayvon qo‘shilgan.',
        ],
      },
      {
        h: 'Rossiya imperiyasi bilan munosabatlar',
        p: [
          '1868-yilda Zirabuloq yonidagi jangdan so‘ng amir Muzaffar Rossiya imperiyasi bilan shartnoma imzoladi. Amirlik ichki boshqaruvini saqlab qolgan holda Rossiya protektoratiga aylandi.',
          '1888-yilda Kaspiyorti temir yo‘li Buxoro yaqiniga yetib keldi va stansiya atrofida Yangi Buxoro — hozirgi Kogon shahri paydo bo‘ldi. Paxta savdosi kengaydi, banklar va zavodlar ochildi.',
        ],
      },
      {
        h: 'Jadidlar va ma’rifat',
        p: [
          'XIX asrda olim va yozuvchi Ahmad Donish (1827–1897) jamiyatni isloh qilish, ilm-fanni rivojlantirish g‘oyalarini ilgari surgan. XX asr boshida uning izdoshlari — jadidlar yangi usul maktablari ochib, gazeta va darsliklar chop eta boshladi.',
          'Abdurauf Fitrat, Sadriddin Ayniy, Fayzulla Xo‘jayev kabi ma’rifatparvarlar “Yosh buxoroliklar” harakatida birlashgan. Ularning maqsadi ta’limni yangilash va jamiyatni taraqqiyot sari yetaklash edi. Bugun jadidlar merosi O‘zbekistonda yuksak qadrlanadi.',
        ],
      },
    ],
    lists: [{ h: 'Shu davr yodgorliklari', items: ['Chor Minor', 'Sitorai Mohi Xosa saroyi', 'Bolo hovuz masjidi ayvoni', 'Kogondagi amir saroyi'] }],
    manbalar: ['Ahmad Donish. “Navodir ul-vaqoe’”', 'Sadriddin Ayniy. “Buxoro inqilobi tarixi uchun materiallar”', 'O‘zbekiston Milliy ensiklopediyasi: “Buxoro amirligi” maqolasi'],
  },
  {
    slug: 'yigirmanchi-asr',
    photo: 'ark-darvozasi',
    kicker: '1920–1991',
    title: 'XX asr sinovlari',
    summary: '1920-yilda amirlik tugatiladi, 1924-yildan Buxoro O‘zbekiston tarkibida rivojlanadi.',
    lead: 'XX asr Buxoro uchun keskin o‘zgarishlar davri bo‘ldi: amirlik tugatildi, obidalar zarar ko‘rdi, ziyolilar qatag‘onga uchradi. Shu bilan birga, shahar o‘z merosini saqlab qoldi va sanoat markaziga aylandi.',
    facts: [
      ['1920-yil 29-avgust — 2-sentabr', 'Buxoro operatsiyasi, amirlik tugatiladi'],
      ['1920-yil 8-oktabr', 'Buxoro Xalq Sovet Respublikasi e’lon qilinadi'],
      ['1924-yil', 'Milliy-hududiy chegaralanish'],
      ['1938-yil', 'Buxoro viloyati tashkil etiladi'],
      ['1946-yil', 'Mir Arab madrasasi qayta ochiladi'],
      ['1976 va 1984', 'Gazli zilzilalari'],
    ],
    sections: [
      {
        h: 'Amirlikning tugatilishi',
        p: [
          '1920-yil avgust oxiri — sentabr boshida Qizil armiya qismlari Buxoroga hujum qildi. Shahar to‘plardan va havodan o‘qqa tutilgan; Ark qal’asi va bir qancha obidalar jiddiy zarar ko‘rgan, Minorai Kalon ham shikastlangan.',
          'Amir Olimxon mamlakatni tark etib, Afg‘onistonga ketgan va 1944-yilda Kobulda vafot etgan. 1920-yil 8-oktabrda Buxoro Xalq Sovet Respublikasi e’lon qilindi, hukumatga Fayzulla Xo‘jayev rahbarlik qildi.',
        ],
      },
      {
        h: 'O‘zbekiston tarkibida',
        p: [
          '1924-yilgi milliy-hududiy chegaralanish natijasida respublika tugatilib, uning hududi asosan O‘zbekiston tarkibiga kirdi. 1938-yilda Buxoro viloyati tashkil etildi.',
          '1930-yillar qatag‘oni Buxoro ziyolilarini ham chetlab o‘tmadi: Fayzulla Xo‘jayev va Abdurauf Fitrat 1938-yilda qatl etilgan. Keyinchalik ularning nomlari oqlandi, xotiralari tiklandi.',
        ],
      },
      {
        h: 'Diniy hayot va obidalar taqdiri',
        p: [
          'Sovet davrida masjid va madrasalarning aksariyati yopilgan, ayrimlari ombor yoki ustaxona sifatida ishlatilgan. 1946-yilda Mir Arab madrasasi qayta ochildi va uzoq yillar davomida butun mamlakatdagi sanoqli islomiy bilim yurtlaridan biri bo‘lib qoldi. Markaziy Osiyoning ko‘plab ulamolari shu yerda tahsil olgan.',
          '1930-yillarda arxeologlar Somoniylar maqbarasi va Magoki Attori masjidini qazib ochgan va ta’mirlagan. Buxoro ganchkorlik maktabining mashhur vakili usta Shirin Murodov (1880–1957) obidalarni ta’mirlashda qatnashgan va ko‘plab shogirdlar tayyorlagan.',
        ],
      },
      {
        h: 'Sanoat va shahar rivoji',
        p: [
          '1950-yillarda Buxoro viloyatida Gazli tabiiy gaz koni ochildi, 1960-yillarda undan Uralga gaz quvuri tortildi. Shaharda to‘qimachilik va boshqa sanoat korxonalari, oliy o‘quv yurtlari faoliyat yuritdi.',
          '1976 va 1984-yillardagi Gazli zilzilalari tarixiy obidalarga ham zarar yetkazdi, shundan so‘ng keng ko‘lamli ta’mirlash ishlari olib borildi.',
        ],
      },
    ],
    lists: [{ h: 'Shu davr yodgorliklari', items: ['Ark qal’asi', 'Mir Arab madrasasi', 'Fayzulla Xo‘jayev uy-muzeyi'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Buxoro Xalq Sovet Respublikasi” maqolasi', 'O‘zbekiston musulmonlari idorasi: Mir Arab madrasasi tarixi'],
  },
  {
    slug: 'mustaqillik',
    photo: 'labi-hovuz',
    kicker: '1991 — bugun',
    title: 'Mustaqillik davri',
    summary: 'Tarixiy markaz YUNESKO merosiga kiritiladi, 2500 yillik nishonlanadi, Buxoro Islom madaniyati poytaxti deb e’lon qilinadi.',
    lead: 'Mustaqillik yillarida Buxoroning tarixiy merosi jahon miqyosida e’tirof etildi, ziyoratgohlar obod qilindi, shahar zamonaviy transport va turizm infratuzilmasiga ega bo‘ldi.',
    facts: [
      ['1991-yil', 'O‘zbekiston mustaqilligi'],
      ['1993-yil', 'Tarixiy markaz YUNESKO ro‘yxatida'],
      ['1997-yil', 'Buxoroning 2500 yilligi'],
      ['2016-yil', '“Afrosiyob” tezyurar poyezdi Buxoroga qatnay boshlaydi'],
      ['2020-yil', 'Islom madaniyati poytaxti (ICESCO)'],
      ['2026-yil', '2043-yilgacha mo‘ljallangan bosh reja'],
    ],
    sections: [
      {
        h: 'Merosning jahon miqyosida tan olinishi',
        p: [
          '1993-yilda Buxoroning tarixiy markazi YUNESKOning Butunjahon merosi ro‘yxatiga kiritildi. Tashkilot Buxoroni o‘rta asr Markaziy Osiyo shahrining eng to‘liq saqlangan namunasi sifatida baholagan.',
          '1997-yilda YUNESKO qarori bilan Buxoroning 2500 yilligi xalqaro miqyosda nishonlandi. Yubiley munosabati bilan ko‘plab obidalar ta’mirlandi.',
        ],
      },
      {
        h: 'Ziyoratgohlarning obod qilinishi',
        p: [
          '1993-yilda Bahouddin Naqshband tavalludining 675 yilligi nishonlanib, uning Kogon tumanidagi majmuasi qayta obod etildi. 2003-yilda Abdulxoliq G‘ijduvoniy tavalludining 900 yilligi munosabati bilan G‘ijduvondagi ziyoratgoh yangilandi.',
          'Bugun Buxoro vohasidagi yetti buyuk mutasavvif qadamjolarini birlashtirgan “Yetti pir” ziyorati butun dunyodan ziyoratchilarni jalb etadi. Mir Arab madrasasi islomiy ta’lim dargohi sifatida faoliyatini davom ettirmoqda.',
        ],
      },
      {
        h: 'Transport va turizm',
        p: [
          '2016-yil avgust oyida “Afrosiyob” tezyurar poyezdi Toshkent — Buxoro yo‘nalishida ilk bor qatnadi, sentabrdan esa muntazam qatnov boshlandi. Yo‘l taxminan to‘rt soatga qisqardi.',
          'Shaharda xalqaro aeroport ishlaydi, eski shahardagi ko‘plab hovlilar mehmon uylari va hunarmandchilik ustaxonalariga aylantirilgan. Har yili o‘tkaziladigan “Ipak va ziravorlar” festivali hunarmandlarni bir joyga to‘playdi.',
        ],
      },
      {
        h: 'Bugungi kun va rejalar',
        p: [
          '2020-yilda Islom dunyosi ta’lim, fan va madaniyat tashkiloti (ICESCO) Buxoroni Osiyo mintaqasi bo‘yicha Islom madaniyati poytaxti deb e’lon qildi.',
          '2026-yilda tasdiqlangan bosh rejaga ko‘ra, shahar aholisi 2043-yilgacha taxminan 289 mingdan 385 ming kishiga yetishi kutilmoqda. Viloyatda yirik turizm loyihalari boshlangan, tarixiy markaz uchun YUNESKO talablariga mos alohida boshqaruv tizimi joriy etilmoqda. Bu raqamlar e’lon qilingan rejalar bo‘lib, amalga oshish jarayonida.',
        ],
      },
    ],
    lists: [{ h: 'Shu davr yodgorliklari', items: ['Buxoro tarixiy markazi (YUNESKO)', 'Bahouddin Naqshband majmuasi', 'Abdulxoliq G‘ijduvoniy majmuasi'] }],
    manbalar: ['YUNESKO Butunjahon merosi markazi: Buxoro tarixiy markazi', 'ICESCO: Buxoro — Islom madaniyati poytaxti, 2020', 'O‘zbekiston rasmiy axborot manbalari (2026)'],
  },
];

export const tarix: Entry[] = davrlar.map((d) => ({ ...d, timeline: xronologiya[d.slug] }));
