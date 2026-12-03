// Me’moriy yodgorliklar. Har biri /yodgorliklar/<slug>/ sahifasida ochiladi.
// O‘lcham va sanalar manbalarda biroz farqlanadi — shuning uchun "taxminan" deb berilgan.
import type { Entry } from './entry';

export const yodgorliklar: Entry[] = [
  {
    slug: 'minorai-kalon',
    title: 'Minorai Kalon',
    kicker: '1127',
    photo: 'minorai-kalon',
    summary: 'Taxminan 46 metrlik “Buyuk minora” — Buxoroning ramzi. To‘qqiz asrdan beri shahar ustida qad rostlab turibdi.',
    lead: 'Minorai Kalon — “Buyuk minora” 1127-yilda Qoraxoniy hukmdor Arslonxon buyrug‘i bilan qurilgan. U to‘qqiz asrdan beri Buxoroning eng baland va eng taniqli inshooti bo‘lib kelmoqda.',
    facts: [
      ['Qurilgan yili', '1127'],
      ['Buyurtmachi', 'Arslonxon Muhammad (Qoraxoniylar)'],
      ['Usta', 'Baqo'],
      ['Balandligi', 'Taxminan 46,5 metr'],
      ['Diametri', 'Pastda 9 metrga yaqin, tepada 6 metr atrofida'],
      ['Joylashuvi', 'Poi Kalon ansambli, eski shahar markazi'],
    ],
    sections: [
      {
        h: 'Qurilish tarixi',
        p: [
          'Manbalarga ko‘ra, Arslonxon jome masjidi yonida avval bir minora qurdirgan, biroq u qulab tushgan. Shundan so‘ng hukmdor yangi, ancha mustahkam minora bunyod etishni buyurgan. Qurilish 1127-yilda yakunlangan.',
          'Minora tanasidagi kufiy bitiklarda qurilish sanasi va ustaning ismi — Baqo yozib qoldirilgan. Rivoyatlarga ko‘ra, usta poydevorni qurgach, qorishma yaxshi qotishi uchun ishni uzoq muddatga to‘xtatib qo‘ygan.',
        ],
      },
      {
        h: 'Tuzilishi va bezaklari',
        p: [
          'Minora pishiq g‘ishtdan terilgan bo‘lib, yuqoriga torayib boradi. Tanasi bir-birini takrorlamaydigan naqshli g‘isht belbog‘lar bilan o‘ralgan — ularning har biri alohida terish usulida ishlangan.',
          'Tepasidagi mezana o‘n olti ravoqli bo‘lib, ostida muqarnas kamari joylashgan. Mezana ostidagi firuza sirli belbog‘ Markaziy Osiyo me’morchiligida sirlangan koshin qo‘llanilishining ilk namunalaridan biri hisoblanadi.',
          'Ichkarida tor aylanma zina bor. Minoraga Kalon masjidi tomidan o‘tadigan ko‘prikcha orqali kiriladi.',
        ],
      },
      {
        h: 'Vazifasi va taqdiri',
        p: [
          'Minoradan kuniga besh mahal azon aytilgan. Shu bilan birga u kuzatuv minorasi bo‘lib xizmat qilgan, kechalari esa sahrodan kelayotgan karvonlar uchun mo‘ljal vazifasini o‘tagan.',
          '1220-yilgi mo‘g‘ullar bosqinida shahar vayron bo‘lganida minora omon qolgan. 1920-yilda shahar o‘qqa tutilganida uning yuqori qismi shikastlangan, keyinchalik buxorolik ustalar uni asl ko‘rinishida tiklagan.',
        ],
      },
    ],
    gallery: ['minora-tepasi', 'minora-kocha', 'minora-naqsh'],
    geo: { lat: 39.77568, lon: 64.41501, address: 'Xoja Nurobod ko‘chasi, Poi Kalon maydoni, Buxoro' },
    lists: [{ h: 'Yaqin atrofda', items: ['Kalon masjidi', 'Mir Arab madrasasi', 'Toqi Zargaron'] }],
    manbalar: ['Minoradagi kufiy bitiklar', 'O‘zbekiston Milliy ensiklopediyasi: “Minorai Kalon”', 'YUNESKO: Buxoro tarixiy markazi'],
  },
  {
    slug: 'kalon-masjidi',
    title: 'Kalon masjidi',
    kicker: '1514',
    photo: 'kalon-masjidi',
    summary: 'Markaziy Osiyodagi eng katta jome masjidlaridan biri: 288 gumbaz, 208 ustun va o‘n mingdan ortiq namozxon sig‘adigan hovli.',
    lead: 'Kalon masjidi — Buxoroning bosh jome masjidi. Hozirgi binosi 1514-yilda Shayboniylar davrida qurib bitkazilgan va Markaziy Osiyodagi eng yirik masjidlardan biri hisoblanadi.',
    facts: [
      ['Qurib bitkazilgan', '1514-yil'],
      ['O‘lchami', 'Taxminan 127 × 78 metr'],
      ['Gumbazlar', '288 ta'],
      ['Ustunlar', '208 ta'],
      ['Sig‘imi', '10–12 ming namozxon'],
      ['Holati', 'Faoliyat yuritayotgan masjid'],
    ],
    sections: [
      {
        h: 'Tarixi',
        p: [
          'Bu o‘rinda juma masjidi ancha oldindan bo‘lgan: XII asrda Arslonxon jome masjidini shu yerga ko‘chirib qurdirgan, Minorai Kalon ham o‘sha masjid yonida qad ko‘targan. Mo‘g‘ullar bosqinida eski masjid vayron bo‘lgan.',
          'Hozirgi bino XV asrda boshlangan qurilishlar asosida 1514-yilda, Ubaydullaxon davrida qurib bitkazilgan. Bu haqda peshtoqdagi bitik xabar beradi.',
        ],
      },
      {
        h: 'Me’moriy tuzilishi',
        p: [
          'Masjid to‘rt ayvonli an’anaviy tarhda qurilgan: keng to‘rtburchak hovlini 208 ustunga tayangan 288 gumbazli ayvonlar o‘rab turadi. Hovlining to‘rt tomonida baland peshtoqlar joylashgan.',
          'G‘arbiy tomonda, mehrob ustida moviy koshin bilan qoplangan katta gumbaz — “Ko‘k gumbaz” ko‘tarilgan. Mehrob nafis koshin mozaikasi bilan bezatilgan.',
        ],
      },
      {
        h: 'Bugungi kunda',
        p: [
          'Sovet davrida masjid yopilgan va boshqa maqsadlarda ishlatilgan. Mustaqillikdan so‘ng u yana ibodat uchun ochildi. Bugun bu yerda juma va hayit namozlari o‘qiladi, boshqa paytlarda ziyoratchi va sayyohlar uchun ochiq.',
        ],
      },
    ],
    gallery: ['masjid-hovli', 'masjid-ravoqlar'],
    geo: { lat: 39.77589, lon: 64.41414, address: 'Xoja Nurobod ko‘chasi, Poi Kalon maydoni, Buxoro' },
    lists: [{ h: 'Yaqin atrofda', items: ['Minorai Kalon', 'Mir Arab madrasasi', 'Ark qal’asi'] }],
    manbalar: ['Masjid peshtoqidagi bitiklar', 'O‘zbekiston Milliy ensiklopediyasi: “Kalon masjidi”'],
  },
  {
    slug: 'mir-arab-madrasasi',
    title: 'Mir Arab madrasasi',
    kicker: '1535–1536',
    photo: 'mir-arab',
    summary: 'Poi Kalon maydonidagi ikki moviy gumbazli madrasa. Deyarli besh asrdan beri islomiy ilm dargohi.',
    lead: 'Mir Arab madrasasi 1535–1536-yillarda Kalon masjidi qarshisida qurilgan. U bugun ham faoliyat yuritayotgan, O‘zbekistondagi eng nufuzli islomiy bilim yurtlaridan biridir.',
    facts: [
      ['Qurilgan', '1535–1536-yillar'],
      ['Homiy', 'Ubaydullaxon'],
      ['Tashabbuskor', 'Shayx Abdulloh Yamaniy (Mir Arab)'],
      ['Tuzilishi', 'Ikki qavatli, yuzdan ortiq hujra'],
      ['Qayta ochilgan', '1946-yil'],
      ['Holati', 'Faoliyat yuritayotgan madrasa'],
    ],
    sections: [
      {
        h: 'Asoschisi',
        p: [
          'Madrasa Naqshbandiya tariqati shayxi, asli yamanlik Sayyid Abdulloh Yamaniy nomi bilan bog‘liq. Xalq uni hurmat bilan “Mir Arab” deb atagan. U Ubaydullaxonning piri bo‘lgan va madrasa qurilishiga bosh-qosh bo‘lgan.',
          'Qurilish xarajatlarini Ubaydullaxon ko‘targan. Madrasa 1535–1536-yillarda bitkazilgan.',
        ],
      },
      {
        h: 'Tuzilishi',
        p: [
          'Bino to‘rtburchak hovli atrofida ikki qavat qilib qurilgan hujralardan iborat. Bosh peshtoqi Kalon masjidiga qaragan bo‘lib, rang-barang koshin mozaikasi va xattotlik bitiklari bilan bezatilgan.',
          'Peshtoqning ikki yonida ikkita moviy gumbaz ko‘tarilgan. Ulardan biri ostida darsxona, ikkinchisi ostida maqbara joylashgan — bu yerda Ubaydullaxon va Mir Arabning o‘zi dafn etilgan.',
        ],
      },
      {
        h: 'XX asrda va bugun',
        p: [
          'Madrasa 1920-yillarda yopilgan. 1946-yilda u qayta ochildi va uzoq yillar davomida butun mamlakatdagi sanoqli islomiy bilim yurtlaridan biri bo‘lib qoldi. Markaziy Osiyo va boshqa o‘lkalarning ko‘plab ulamolari shu yerda tahsil olgan.',
          'Bugun madrasa talabalar o‘qiydigan dargoh bo‘lgani uchun sayyohlar asosan kirish qismi va tashqi ko‘rinishini tomosha qiladi.',
        ],
      },
    ],
    gallery: ['mirarab-peshtoq', 'mirarab-tepadan'],
    geo: { lat: 39.77604, lon: 64.41577, address: 'Xoja Nurobod ko‘chasi, Poi Kalon maydoni, Buxoro' },
    lists: [{ h: 'Yaqin atrofda', items: ['Minorai Kalon', 'Kalon masjidi', 'Toqi Zargaron'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Mir Arab madrasasi”', 'O‘zbekiston islom sivilizatsiyasi markazi: Mir Arab madrasasi haqida'],
  },
  {
    slug: 'ark-qalasi',
    title: 'Ark qal’asi',
    kicker: 'Qadimiy davr',
    photo: 'ark',
    summary: 'Shaharning eng qadimgi qal’asi va hukmdorlar qarorgohi. Bugun — muzey-qo‘riqxona.',
    lead: 'Ark — Buxoroning eng qadimgi qismi, sun’iy tepalik ustidagi qal’a. Bir yarim ming yildan ortiq vaqt davomida u shahar hukmdorlarining qarorgohi bo‘lib kelgan.',
    facts: [
      ['Maydoni', 'Taxminan 4 gektar'],
      ['Devor balandligi', '16–20 metr'],
      ['Eng qadimgi qatlamlar', 'Mil. avv. I ming yillik'],
      ['Darvozasi', 'XVIII asr, g‘arbiy tomonda'],
      ['Zarar ko‘rgan', '1920-yil'],
      ['Holati', 'Buxoro davlat muzey-qo‘riqxonasi'],
    ],
    sections: [
      {
        h: 'Qadimiy qal’a',
        p: [
          'Ark turgan tepalik tabiiy emas: u asrlar davomida buzilib, qayta qurilgan binolar qoldiqlaridan hosil bo‘lgan. Arxeologlar bu yerda qalinligi taxminan 20 metrga yetadigan madaniy qatlamlarni aniqlagan.',
          'Narshaxiy Arkning bunyod etilishini afsonaviy qahramon Siyovush nomi bilan bog‘laydigan rivoyatni keltiradi. Tarixiy davrda qal’a ko‘p marta vayron bo‘lib, yana tiklangan.',
        ],
      },
      {
        h: 'Qal’a ichida',
        p: [
          'Qal’aga g‘arbiy tomondagi, ikki minora bilan mustahkamlangan darvoza orqali kiriladi. Unga ko‘tariluvchi yo‘lak — pandus Registon maydonidan boshlanadi.',
          'Ichkarida hukmdor saroyi, qabulxona, taxt ayvoni, juma masjidi, devonxona, zarbxona va xazina joylashgan. Aslida Ark shahar ichidagi alohida shaharcha bo‘lgan.',
        ],
      },
      {
        h: '1920-yil va muzey',
        p: [
          '1920-yilda shahar o‘qqa tutilganida Ark ichidagi binolarning katta qismi vayron bo‘ldi. Saqlanib qolgan qismida keyinchalik muzey tashkil etildi.',
          'Bugun bu yerda Buxoro tarixi, tabiati va hunarmandchiligiga oid ko‘rgazmalar joylashgan. Devor ustidan eski shaharning keng manzarasi ko‘rinadi.',
        ],
      },
    ],
    gallery: ['ark-darvozasi', 'ark-maydon', 'ark-ichki'],
    geo: { lat: 39.77778, lon: 64.41088, address: 'Registon maydoni, Afrosiyob ko‘chasi, Buxoro' },
    lists: [{ h: 'Yaqin atrofda', items: ['Bolo hovuz masjidi', 'Kalon masjidi', 'Zindon'] }],
    manbalar: ['Abu Bakr Narshaxiy. “Buxoro tarixi”', 'Buxoro davlat muzey-qo‘riqxonasi ma’lumotlari'],
  },
  {
    slug: 'ismoil-somoniy-maqbarasi',
    title: 'Ismoil Somoniy maqbarasi',
    kicker: 'IX–X asr',
    photo: 'somoniylar',
    summary: 'Pishiq g‘ishtdan to‘qilgandek ishlangan durdona — Markaziy Osiyodagi eng qadimgi islomiy obidalardan biri.',
    lead: 'Somoniylar maqbarasi IX asr oxiri — X asr boshida qurilgan. U Markaziy Osiyoda saqlanib qolgan eng qadimgi islomiy me’moriy yodgorliklardan biri va jahon me’morchiligining durdonasi sanaladi.',
    facts: [
      ['Qurilgan', 'IX asr oxiri — X asr boshi'],
      ['Sulola', 'Somoniylar'],
      ['Shakli', 'Kub ustiga gumbaz'],
      ['Tomonlari', 'Har biri taxminan 10–11 metr'],
      ['Ochilgan', '1930-yillarda qazib ochilgan'],
      ['Joylashuvi', 'Somoniylar bog‘i'],
    ],
    sections: [
      {
        h: 'Tarixi',
        p: [
          'Maqbara Somoniylar sulolasi xilxonasi sifatida qurilgan. Uni Ismoil Somoniy otasi uchun bunyod ettirgan degan fikr keng tarqalgan; ichkaridan topilgan bitikda uning nabirasi Nasr ibn Ahmad nomi ham qayd etilgan.',
          'Asrlar davomida maqbara atrofi qabristonga aylangan va bino deyarli gumbazigacha tuproq ostida qolgan. Aynan shu hol uni bosqinlardan asragan. 1930-yillarda arxeologlar uni qazib ochgan va ta’mirlagan.',
        ],
      },
      {
        h: 'Me’moriy yechimi',
        p: [
          'Bino deyarli kub shaklida bo‘lib, to‘rt tomoni bir xil ishlangan — shuning uchun uning “old” va “orqa” tomoni yo‘q. Ustiga yarim shar gumbaz, to‘rt burchagiga kichik gumbazchalar o‘rnatilgan.',
          'Devorlari qalin bo‘lib, pishiq g‘isht turli usulda — yotqizib, tikka va qiyshaytirib terilgan. Natijada devor savat yoki mato to‘qimasini eslatadi, kun davomida yorug‘lik o‘zgarishi bilan naqshlar ham o‘zgarib ko‘rinadi.',
        ],
      },
      {
        h: 'Ahamiyati',
        p: [
          'Maqbarada qadimgi so‘g‘d me’morchiligi an’analari va yangi islomiy uslub uyg‘unlashgan. Kub va gumbaz uyg‘unligi keyingi asrlarda butun mintaqa maqbaralari uchun namuna bo‘lgan.',
        ],
      },
    ],
    gallery: ['somoniy-old', 'somoniy-naqsh'],
    geo: { lat: 39.777, lon: 64.40059, address: 'Somoniylar bog‘i, Buxoro' },
    lists: [{ h: 'Yaqin atrofda', items: ['Chashmai Ayub', 'Bolo hovuz masjidi', 'Ark qal’asi'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Somoniylar maqbarasi”', 'YUNESKO: Buxoro tarixiy markazi'],
  },
  {
    slug: 'labi-hovuz',
    title: 'Labi hovuz ansambli',
    kicker: '1620-yillar',
    photo: 'labi-hovuz',
    summary: 'Hovuz atrofidagi uch obida va qadimiy tutlar — eski shaharning yuragi.',
    lead: 'Labi hovuz — “hovuz bo‘yi” degani. XVII asrda shakllangan bu ansambl katta hovuz va uning atrofidagi uchta yirik binodan iborat bo‘lib, bugun ham eski shaharning eng gavjum joyi.',
    facts: [
      ['Hovuz qazilgan', 'Taxminan 1620-yil'],
      ['Hovuz o‘lchami', 'Taxminan 42 × 36 metr'],
      ['Bunyodkor', 'Nodir devonbegi'],
      ['Xonaqoh', '1619–1620'],
      ['Madrasa', '1622–1623'],
      ['Ko‘kaldosh madrasasi', '1568–1569'],
    ],
    sections: [
      {
        h: 'Hovuzning paydo bo‘lishi',
        p: [
          'Eski Buxoroda suv shahar ichidan o‘tgan Shohrud arig‘i orqali o‘nlab hovuzlarga taqsimlangan. Ularning eng kattasi Imomqulixonning vaziri Nodir devonbegi tomonidan taxminan 1620-yilda qazdirilgan.',
          'Hovuz chetlari tosh zinalar bilan mustahkamlangan. XX asrda shahardagi hovuzlarning aksariyati ko‘mib tashlangan, Labi hovuz esa saqlanib qolgan.',
        ],
      },
      {
        h: 'Uch obida',
        p: [
          'Hovuzning shimolida undan yarim asr oldin qurilgan Ko‘kaldosh madrasasi joylashgan. G‘arbida Nodir devonbegi xonaqohi — so‘fiylar to‘planadigan va musofirlar tunaydigan bino qad ko‘targan.',
          'Sharqiy tomondagi bino dastlab karvonsaroy sifatida qurilgan, keyin madrasaga aylantirilgan deb rivoyat qilinadi. Uning peshtoqi rang-barang koshin bezaklari bilan mashhur.',
        ],
      },
      {
        h: 'Bugun',
        p: [
          'Hovuz atrofida asrlar ko‘rgan tut daraxtlari o‘sadi. Ularning soyasida choyxonalar joylashgan, kechqurunlari bu yer shahar ahli va mehmonlarning sevimli sayilgohiga aylanadi.',
        ],
      },
    ],
    gallery: ['labi-suv', 'labi-tun', 'nodir-devonbegi'],
    geo: { lat: 39.77312, lon: 64.42025, address: 'Bahouddin Naqshband ko‘chasi, eski shahar, Buxoro' },
    lists: [{ h: 'Yaqin atrofda', items: ['Ko‘kaldosh madrasasi', 'Magoki Attori masjidi', 'Toqi Sarrofon'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Labi hovuz”'],
  },
  {
    slug: 'chor-minor',
    title: 'Chor Minor',
    kicker: '1807',
    photo: 'chor-minor',
    summary: 'To‘rt moviy gumbazli minorasi bilan Buxoroning eng o‘ziga xos obidasi.',
    lead: 'Chor Minor — “to‘rt minora” — 1807-yilda badavlat savdogar Xalifa Niyozqul qurdirgan madrasaning darvozaxonasi. Madrasaning o‘zi saqlanmagan, darvozaxona esa shaharning ramzlaridan biriga aylangan.',
    facts: [
      ['Qurilgan yili', '1807'],
      ['Bunyodkor', 'Xalifa Niyozqul'],
      ['Minoralar', '4 ta, moviy gumbazli'],
      ['Vazifasi', 'Madrasa darvozaxonasi'],
      ['Joylashuvi', 'Eski shaharning sharqiy qismi, mahalla ichida'],
    ],
    sections: [
      {
        h: 'Tarixi',
        p: [
          'XIX asr boshida turkman savdogari Xalifa Niyozqul shaharning sharqiy mahallalaridan birida madrasa qurdirgan. Madrasa hujralar, yozgi masjid va hovuzdan iborat bo‘lgan.',
          'Vaqt o‘tishi bilan madrasa binolari buzilib ketgan, faqat kiraverishdagi to‘rt minorali bino qolgan.',
        ],
      },
      {
        h: 'Me’moriy xususiyatlari',
        p: [
          'Kub shaklidagi binoning to‘rt burchagida gumbazli to‘rtta minora ko‘tarilgan. Ular azon aytish uchun emas, bezak va yordamchi xona sifatida qurilgan. Minoralardan faqat bittasida ikkinchi qavatdagi gumbazli xonaga chiqadigan zina bor.',
          'Har bir minoraning bezagi boshqacha. Ayrim tadqiqotchilar buni to‘rt tomon yoki turli o‘lkalar ramzi deb talqin qiladi, ammo bu haqda aniq yozma ma’lumot yo‘q.',
        ],
      },
      {
        h: 'Bugun',
        p: [
          'XX asr oxirida minoralardan biri shikastlangan va keyin qayta tiklangan. Bugun Chor Minor tinch mahalla ichida joylashgan bo‘lib, unga tor ko‘chalar orqali boriladi.',
        ],
      },
    ],
    gallery: ['chor-gumbaz'],
    geo: { lat: 39.77484, lon: 64.42738, address: 'Eski shaharning sharqiy qismi (Mehtar Anbar ko‘chasi tomonda), Buxoro' },
    lists: [{ h: 'Yaqin atrofda', items: ['Labi hovuz', 'Ko‘kaldosh madrasasi'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Chor Minor”'],
  },
  {
    slug: 'bolo-hovuz-masjidi',
    title: 'Bolo hovuz masjidi',
    kicker: '1712',
    photo: 'bolo-hovuz',
    summary: 'Ark qarshisidagi juma masjidi. Baland yog‘och ustunli ayvoni hovuz suvida aks etadi.',
    lead: 'Bolo hovuz masjidi 1712-yilda Ark qal’asi qarshisida, Registon maydoni chetida qurilgan. Baland yog‘och ustunlari va naqshinkor shiftlari uni Buxoroning eng nafis masjidlaridan biriga aylantirgan.',
    facts: [
      ['Qurilgan yili', '1712'],
      ['Ayvon qo‘shilgan', '1917-yil'],
      ['Ayvon ustunlari', '20 ta yog‘och ustun'],
      ['Joylashuvi', 'Ark qarshisi, Registon maydoni'],
      ['Holati', 'Faoliyat yuritayotgan masjid'],
    ],
    sections: [
      {
        h: 'Tarixi',
        p: [
          '“Bolo hovuz” — “hovuz tepasi” degani: masjid shu nomli hovuz bo‘yida qurilgan. XVIII asr boshida bunyod etilgan bino dastlab gumbazli qishki xonadan iborat bo‘lgan.',
          'Amirlar Arkdan chiqib, juma namozini shu masjidda o‘qigani aytiladi. 1917-yilda binoning old tomoniga baland ayvon qo‘shilgan, yonida kichik minora qurilgan.',
        ],
      },
      {
        h: 'Ayvon va bezaklari',
        p: [
          'Ayvonni ikki qator bo‘lib turgan yigirmata ingichka yog‘och ustun ko‘tarib turadi. Ustunlarning tepa qismi muqarnas — o‘yma “stalaktit”lar bilan bezatilgan.',
          'Ustunlar hovuz suvida aks etganda qirqta bo‘lib ko‘ringani uchun masjidni xalq orasida “qirq ustunli masjid” deb ham atashadi. Ayvon shifti rang-barang naqshlar bilan qoplangan.',
        ],
      },
      {
        h: 'Bugun',
        p: [
          'Masjidda bugun ham namoz o‘qiladi. Hovuz, masjid va qarshisidagi Ark devorlari birgalikda Buxoroning eng chiroyli manzaralaridan birini hosil qiladi.',
        ],
      },
    ],
    gallery: ['bolo-ustunlar', 'bolo-shift'],
    geo: { lat: 39.77775, lon: 64.40737, address: 'Afrosiyob ko‘chasi, Ark qarshisi, Buxoro' },
    lists: [{ h: 'Yaqin atrofda', items: ['Ark qal’asi', 'Ismoil Somoniy maqbarasi', 'Chashmai Ayub'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Bolo hovuz masjidi”'],
  },
  {
    slug: 'magoki-attori-masjidi',
    title: 'Magoki Attori masjidi',
    kicker: 'XII asr',
    photo: 'magoki-attori',
    summary: 'Yer sathidan pastda qolgan qadimiy masjid. Ostida IX–X asr qatlamlari topilgan.',
    lead: 'Magoki Attori — Buxorodagi eng qadimgi masjidlardan biri. Asrlar davomida shahar sathi ko‘tarilgani sababli u bugun atrofidagi ko‘chalardan bir necha metr pastda joylashgan.',
    facts: [
      ['Janubiy peshtoq', 'XII asr'],
      ['Sharqiy peshtoq', 'XVI asr'],
      ['Eng qadimgi qatlamlar', 'IX–X asr va undan oldingi davr'],
      ['Qazib ochilgan', '1930-yillar'],
      ['Joylashuvi', 'Labi hovuz va Toqi Sarrofon oralig‘i'],
    ],
    sections: [
      {
        h: 'Nomi va qadimiy o‘rni',
        p: [
          '“Mag‘oki” — “chuqurdagi”, “attor” esa atir va dorivor giyoh sotuvchi degani: masjid attorlar bozori yonida joylashgan. Narshaxiyning yozishicha, bu o‘rinda Islomdan avval Moh bozori va ibodatxona bo‘lgan.',
          'Arxeologik qazishmalar masjid ostida bir necha davrga oid qurilish qoldiqlarini ochgan. Bu o‘rin kamida ming yildan ortiq vaqt davomida ibodat joyi bo‘lib kelgan.',
        ],
      },
      {
        h: 'Me’moriy bezaklari',
        p: [
          'Masjidning eng qimmatli qismi — XII asrga oid janubiy peshtoqi. U o‘yma g‘isht, ganch va sirlangan koshin bo‘laklari bilan bezatilgan bo‘lib, Qoraxoniylar davri me’moriy bezagining noyob namunasi hisoblanadi.',
          'XVI asrda bino ta’mirlangan va sharqiy tomoniga yangi, yuqoriroq sathdagi peshtoq qurilgan — chunki bu vaqtga kelib eski kirish joyi yer ostida qola boshlagan.',
        ],
      },
      {
        h: 'Qazib ochilishi',
        p: [
          'XX asr boshiga kelib janubiy peshtoq butunlay tuproq ostida qolgan edi. 1930-yillarda arxeologlar uni qazib ochgan. Bugun binoda gilamdo‘zlik tarixiga bag‘ishlangan ko‘rgazma joylashgan.',
        ],
      },
    ],
    gallery: ['magoki-peshtoq', 'magoki-naqsh'],
    geo: { lat: 39.7732, lon: 64.41836, address: 'Eski shahar, Toqi Sarrofon yaqinida, Buxoro' },
    lists: [{ h: 'Yaqin atrofda', items: ['Labi hovuz', 'Toqi Sarrofon', 'Toqi Telpakfurushon'] }],
    manbalar: ['Abu Bakr Narshaxiy. “Buxoro tarixi”', 'O‘zbekiston Milliy ensiklopediyasi: “Mag‘oki Attori masjidi”'],
  },
  {
    slug: 'kokaldosh-madrasasi',
    title: 'Ko‘kaldosh madrasasi',
    kicker: '1568–1569',
    photo: 'kokaldosh',
    summary: 'Buxorodagi eng katta madrasa — 160 ga yaqin hujrali ikki qavatli bino.',
    lead: 'Ko‘kaldosh madrasasi 1568–1569-yillarda Abdullaxon II ning yaqin amiri Qulbobo Ko‘kaldosh tomonidan qurdirilgan. U Buxorodagi eng yirik madrasa bo‘lib, keyinchalik Labi hovuz ansamblining bir qismiga aylangan.',
    facts: [
      ['Qurilgan', '1568–1569-yillar'],
      ['Bunyodkor', 'Qulbobo Ko‘kaldosh'],
      ['O‘lchami', 'Taxminan 80 × 60 metr'],
      ['Hujralar', '160 ga yaqin'],
      ['Joylashuvi', 'Labi hovuzning shimoliy tomoni'],
    ],
    sections: [
      {
        h: 'Bunyodkori',
        p: [
          '“Ko‘kaldosh” — hukmdor bilan bir onani emgan, ya’ni emikdosh degani. Qulbobo Ko‘kaldosh Abdullaxon II ning eng ishonchli amirlaridan biri bo‘lib, davlat ishlarida katta nufuzga ega edi. U ko‘plab xayriya inshootlari qurdirgan.',
        ],
      },
      {
        h: 'Tuzilishi',
        p: [
          'Madrasa keng hovli atrofida ikki qavat qilib qurilgan hujralardan iborat. Hujralar soni 160 ga yaqin bo‘lib, har birida bir-ikki talaba yashab tahsil olgan.',
          'Kirish qismida darsxona va masjid joylashgan. Ularning gumbaz ichki qismi murakkab ganch to‘rlari bilan bezatilgan, yog‘och eshiklari esa nafis o‘ymakorlik namunasi hisoblanadi.',
        ],
      },
      {
        h: 'Keyingi taqdiri',
        p: [
          'Asrlar davomida madrasa turli maqsadlarda ishlatilgan. XVII asrda uning yonida hovuz qazilib, xonaqoh va yana bir madrasa qurilgach, bino Labi hovuz ansamblining shimoliy qanotini tashkil eta boshladi.',
        ],
      },
    ],
    gallery: ['kokaldosh-old', 'kokaldosh-ganch'],
    geo: { lat: 39.77386, lon: 64.42101, address: 'Mehtar Anbar ko‘chasi, Labi hovuz, Buxoro' },
    lists: [{ h: 'Yaqin atrofda', items: ['Labi hovuz', 'Nodir devonbegi madrasasi', 'Chor Minor'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Ko‘kaldosh madrasasi”'],
  },
  {
    slug: 'ulugbek-madrasasi',
    title: 'Ulug‘bek madrasasi',
    kicker: '1417',
    photo: 'ulugbek',
    summary: 'Mirzo Ulug‘bek qurdirgan uch madrasaning eng qadimgisi. Eshigida ilm haqidagi hadis bitilgan.',
    lead: 'Buxorodagi Ulug‘bek madrasasi 1417-yilda qurilgan. U olim va hukmdor Mirzo Ulug‘bek bunyod ettirgan uch madrasaning birinchisi hamda Markaziy Osiyoda saqlanib qolgan eng qadimgi madrasalardan biridir.',
    facts: [
      ['Qurilgan yili', '1417'],
      ['Bunyodkor', 'Mirzo Ulug‘bek'],
      ['Me’mor', 'Ismoil ibn Tohir Isfahoniy'],
      ['Ta’mirlangan', 'XVI asr oxiri'],
      ['Qarshisida', 'Abdulazizxon madrasasi (1652)'],
    ],
    sections: [
      {
        h: 'Tarixi',
        p: [
          'Amir Temurning nabirasi Mirzo Ulug‘bek Movarounnahrni boshqargan yillarida ilm-fanga alohida e’tibor qaratgan. U avval Buxoroda, keyin Samarqandda va G‘ijduvonda madrasalar qurdirgan.',
          'Buxorodagi madrasani me’mor Ismoil ibn Tohir Isfahoniy bunyod etgan — uning ismi binodagi bitikda saqlangan.',
        ],
      },
      {
        h: 'Ilm haqidagi bitik',
        p: [
          'Madrasa eshigiga “Ilm olish har bir muslim va muslima uchun farzdir” mazmunidagi hadis o‘yib yozilgan. Bu so‘zlar Ulug‘bek davri ma’rifatparvarligining ramziga aylangan.',
          'Peshtoq bezaklarida yulduzsimon naqshlar ko‘p uchraydi. Buni tadqiqotchilar Ulug‘bekning falakiyot ilmiga bo‘lgan qiziqishi bilan bog‘laydi.',
        ],
      },
      {
        h: 'Me’moriy xususiyati',
        p: [
          'Bino hajm jihatidan keyingi asr madrasalaridan kichikroq, ammo mutanosibligi va bezaklarining vazminligi bilan ajralib turadi. Qarshisida 235 yildan so‘ng qurilgan Abdulazizxon madrasasi bilan birga u “qo‘sh madrasa” juftligini hosil qiladi.',
        ],
      },
    ],
    gallery: ['ulugbek-hovli', 'ulugbek-koshin'],
    geo: { lat: 39.77674, lon: 64.41749, address: 'Xoja Nurobod ko‘chasi, Toqi Zargaron yonida, Buxoro' },
    lists: [{ h: 'Yaqin atrofda', items: ['Abdulazizxon madrasasi', 'Toqi Zargaron', 'Minorai Kalon'] }],
    manbalar: ['Madrasadagi bitiklar', 'O‘zbekiston Milliy ensiklopediyasi: “Ulug‘bek madrasasi”'],
  },
  {
    slug: 'abdulazizxon-madrasasi',
    title: 'Abdulazizxon madrasasi',
    kicker: '1652',
    photo: 'abdulazizxon',
    summary: 'Ulug‘bek madrasasi qarshisidagi rang-barang koshinli va muqarnasli madrasa.',
    lead: 'Abdulazizxon madrasasi 1652-yilda Ashtarxoniy hukmdor Abdulazizxon tomonidan Ulug‘bek madrasasi qarshisida qurdirilgan. U Buxoro me’morchiligidagi eng serhasham bezakli binolardan biridir.',
    facts: [
      ['Qurilgan yili', '1652'],
      ['Bunyodkor', 'Abdulazizxon (1645–1681)'],
      ['Joylashuvi', 'Ulug‘bek madrasasi qarshisida'],
      ['Mashhur jihati', 'Muqarnaslar va rang-barang koshin'],
    ],
    sections: [
      {
        h: 'Tarixi',
        p: [
          'Abdulazizxon kitobsevar va san’at homiysi bo‘lgan hukmdor edi. U o‘z madrasasini ataylab Ulug‘bek madrasasi ro‘parasida qurdirgan — ikki bino yuzma-yuz turib, ikki davr me’morchiligini solishtirish imkonini beradi.',
          'Madrasa bezaklarining bir qismi tugallanmay qolgan. Buni tadqiqotchilar hukmdorning taxtdan ketishi bilan bog‘laydi.',
        ],
      },
      {
        h: 'Bezaklari',
        p: [
          'Peshtoq baland va chuqur ravoqli bo‘lib, uning ichki qismi muqarnas — qator-qator osilib turgan “stalaktit”lar bilan to‘ldirilgan. Koshinlarda an’anaviy ko‘k va moviy ranglar bilan birga sariq va yashil ranglar ham ko‘p ishlatilgan.',
          'Darsxona va masjid xonalarining shiftlari ganch o‘ymakorligi va rangli naqshlar bilan qoplangan. Bu bezaklar XVII asr Buxoro ustalarining mahoratini ko‘rsatadi.',
        ],
      },
    ],
    model: {
      uid: '48e9814f0c9e48ad8355135712becda9',
      poster: 'abdulazizxon-muqarnas',
      title: 'Abdulazizxon madrasasi: peshtoq muqarnasi',
      author: 'WIBEHOUSE',
      license: 'CC BY 4.0',
      note: 'Haqiqiy binoning foto-skaneri (fotogrammetriya).',
    },
    gallery: ['abdulaziz-old', 'abdulaziz-muqarnas'],
    geo: { lat: 39.77599, lon: 64.41762, address: 'Xoja Nurobod ko‘chasi, Toqi Zargaron yonida, Buxoro' },
    lists: [{ h: 'Yaqin atrofda', items: ['Ulug‘bek madrasasi', 'Toqi Zargaron', 'Tim Abdullaxon'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Abdulazizxon madrasasi”'],
  },
  {
    slug: 'chashmai-ayub',
    title: 'Chashmai Ayub',
    kicker: 'XII–XIV asr',
    photo: 'chashmai-ayub',
    summary: 'Konussimon gumbazli maqbara va uning ichidagi buloq. Hozir suv ta’minoti tarixi muzeyi.',
    lead: 'Chashmai Ayub — “Ayyub bulog‘i”. Bu maqbara ichidagi quduq va konussimon gumbazi bilan mashhur. Uning hozirgi ko‘rinishi asosan 1379–1380-yillarda, Amir Temur davrida shakllangan.',
    facts: [
      ['Asosi', 'XII asr'],
      ['Qayta qurilgan', '1379–1380-yillar'],
      ['Gumbazi', 'Konussimon, Xorazm uslubida'],
      ['Ichida', 'Buloq (quduq)'],
      ['Holati', 'Suv ta’minoti tarixi muzeyi'],
    ],
    sections: [
      {
        h: 'Rivoyat',
        p: [
          'Xalq rivoyatiga ko‘ra, qadimda bu yerlarda qurg‘oqchilik bo‘lganida Ayyub alayhissalom hassasi bilan yerga urgan va shu joydan buloq chiqqan. Buloq suvi shifobaxsh hisoblangan.',
          'Bu — rivoyat. Tarixiy jihatdan bino qadimiy qabriston hududida joylashgan ziyoratgoh bo‘lgan.',
        ],
      },
      {
        h: 'Me’morchiligi',
        p: [
          'Bino bir necha davrda qurilgan, ketma-ket joylashgan to‘rtta xonadan iborat. Eng eski qismi ustida baland silindr asosga o‘rnatilgan konussimon — chodirsimon gumbaz ko‘tarilgan.',
          'Bunday gumbaz Buxoro uchun g‘ayrioddiy bo‘lib, Xorazm me’morchiligiga xosdir. Buni tadqiqotchilar qurilishda Xorazmdan keltirilgan ustalar ishtirok etgani bilan izohlaydi.',
        ],
      },
      {
        h: 'Bugun',
        p: [
          'Bino ichida Buxoro vohasining suv ta’minoti tarixiga bag‘ishlangan muzey joylashgan: qadimiy sopol quvurlar, meshlar va hovuzlar xaritasi namoyish etiladi.',
        ],
      },
    ],
    gallery: ['chashma-gumbaz'],
    geo: { lat: 39.7783, lon: 64.4023, address: 'Somoniylar bog‘i yonida, Buxoro' },
    lists: [{ h: 'Yaqin atrofda', items: ['Ismoil Somoniy maqbarasi', 'Bolo hovuz masjidi'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Chashmai Ayub”'],
  },
  {
    slug: 'sitorai-mohi-xosa',
    title: 'Sitorai Mohi Xosa',
    kicker: 'XIX asr oxiri — XX asr boshi',
    photo: 'sitorai-mohi-xosa',
    summary: 'Buxoro amirlarining shahar tashqarisidagi yozgi saroyi. Bugun — amaliy san’at muzeyi.',
    lead: 'Sitorai Mohi Xosa — Buxoroning so‘nggi amirlari yozgi saroyi. U shahardan bir necha kilometr shimolda joylashgan bo‘lib, mahalliy va yevropacha me’moriy uslublar uyg‘unligi bilan ajralib turadi.',
    facts: [
      ['Eski saroy', 'XIX asr oxiri'],
      ['Yangi saroy', '1912–1918-yillar'],
      ['Mashhur xonasi', 'Oq zal'],
      ['Ganchkor usta', 'Usta Shirin Murodov'],
      ['Holati', 'Amaliy san’at muzeyi'],
    ],
    sections: [
      {
        h: 'Tarixi',
        p: [
          'Saroy majmuasi bir necha bosqichda qurilgan. Eski qismi XIX asr oxirida, Amir Abdulahad davrida bunyod etilgan. Yangi saroy 1912–1918-yillarda so‘nggi amir Olimxon davrida qurilgan.',
          'Qurilishda Buxoroning eng mohir ustalari ishtirok etgan; ularning ba’zilari Rossiya shaharlariga yuborilib, yevropacha qurilish usullari bilan tanishgan.',
        ],
      },
      {
        h: 'Oq zal va bezaklar',
        p: [
          'Saroyning eng mashhur xonasi — Oq zal. Uning devorlari ko‘zgu ustiga ishlangan oppoq ganch o‘ymakorligi bilan qoplangan. Bu ishni usta Shirin Murodov boshchiligidagi ganchkorlar bajargan.',
          'Boshqa xonalarda rang-barang naqshlar, yog‘och o‘ymakorligi va rangli oynalar ishlatilgan. Tashqi ko‘rinishda esa yevropacha derazalar va ayvonlar ko‘zga tashlanadi.',
        ],
      },
      {
        h: 'Muzey',
        p: [
          'XX asrda saroy muzeyga aylantirilgan. Bugun bu yerda Buxoro amaliy san’ati: zardo‘zi liboslar, so‘zanalar, zargarlik buyumlari va saroy jihozlari namoyish etiladi.',
        ],
      },
    ],
    gallery: ['sitorai-saroy', 'sitorai-ayvon'],
    geo: { lat: 39.81054, lon: 64.43922, address: 'Buxoro shahrining shimoliy chekkasi (markazdan taxminan 4 km)' },
    lists: [{ h: 'Shu mavzuda', items: ['Zardo‘zlik', 'Kashtachilik', 'Buxoro amirligi davri'] }],
    manbalar: ['Buxoro davlat muzey-qo‘riqxonasi ma’lumotlari', 'O‘zbekiston Milliy ensiklopediyasi: “Sitorai Mohi Xosa”'],
  },
  {
    slug: 'bahouddin-naqshband-majmuasi',
    title: 'Bahouddin Naqshband majmuasi',
    kicker: 'XVI asr',
    photo: 'naqshband',
    summary: 'Buxoro yaqinidagi Qasri Orifonda joylashgan ziyoratgoh — Naqshbandiya tariqati asoschisining qabri.',
    lead: 'Bahouddin Naqshband majmuasi Buxorodan taxminan 12 kilometr sharqda, Kogon tumanidagi Qasri Orifon qishlog‘ida joylashgan. Bu yer Islom olamining mashhur ziyoratgohlaridan biridir.',
    facts: [
      ['Joylashuvi', 'Qasri Orifon, Kogon tumani'],
      ['Shahardan masofa', 'Taxminan 12 km'],
      ['Dahma (sag‘ana)', '1544-yil'],
      ['Xonaqoh', 'XVI asr o‘rtasi'],
      ['Obod qilingan', '1993 va 2003-yillar'],
    ],
    sections: [
      {
        h: 'Tarixi',
        p: [
          'Bahouddin Naqshband 1389-yilda o‘zi tug‘ilib o‘sgan qishloqda vafot etgan va shu yerda dafn qilingan. Uning qabri tez orada ziyoratgohga aylangan.',
          '1544-yilda Shayboniy hukmdor Abdulazizxon qabr ustiga marmar panjarali dahma qurdirgan, yonida katta xonaqoh bunyod ettirgan. Keyingi asrlarda majmuaga masjidlar, minora va madrasa qo‘shilgan.',
        ],
      },
      {
        h: 'Majmua tarkibi',
        p: [
          'Majmua markazida hovuz va uning atrofidagi yog‘och ustunli ayvonli masjidlar joylashgan. Ayvon shiftlari rang-barang naqshlar bilan bezatilgan.',
          'Yonida gumbazli katta xonaqoh, kichik minora va qadimiy qabriston — Dahmai Shohon bor: bu yerda Buxoro hukmdorlarining ayrimlari dafn etilgan.',
        ],
      },
      {
        h: 'Bugun',
        p: [
          'Sovet davrida ziyoratgoh qarovsiz qolgan. 1993-yilda allomaning 675 yilligi munosabati bilan majmua qayta tiklangan, 2003-yilda yanada obod qilingan. Bugun bu yerga butun dunyodan ziyoratchilar keladi.',
        ],
      },
    ],
    gallery: ['naqshband-dahma', 'naqshband-xonaqoh'],
    geo: { lat: 39.80238, lon: 64.53659, address: 'Qasri Orifon qishlog‘i, Kogon tumani, Buxoro viloyati' },
    lists: [{ h: 'Shu mavzuda', items: ['Bahouddin Naqshband', 'Xoja Muhammad Porso', 'Temuriylar davri'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Bahouddin Naqshband majmuasi”'],
  },
];
