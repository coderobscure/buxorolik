// Hunarmandchilik turlari. Har biri /hunar/<slug>/ sahifasida ochiladi.
import type { Entry } from './entry';

export const hunarlar: Entry[] = [
  {
    slug: 'zardozlik',
    title: 'Zardo‘zlik',
    kicker: 'Tilla ip bilan kashta tikish',
    photo: 'zardozi',
    summary: 'Baxmal va ipak ustiga tilla iplar bilan tikiladigan Buxoro zardo‘zligi asrlar davomida saroy san’ati bo‘lgan.',
    lead: 'Zardo‘zlik — mato ustiga tilla va kumush iplar bilan naqsh tikish san’ati. Buxoro bu hunarning eng mashhur markazi bo‘lib, “Buxoro zardo‘zisi” nomi butun Sharqda tanilgan.',
    facts: [
      ['Ma’nosi', '“Zar” — tilla, “do‘zi” — tikish'],
      ['Asosiy mato', 'Baxmal, ipak'],
      ['Usullari', 'Zamindo‘zi, guldo‘zi'],
      ['Buyumlari', 'To‘n, do‘ppi, kamar, mahsi, yopinchiq'],
      ['Qayerda ko‘rish mumkin', 'Sitorai Mohi Xosa muzeyi'],
    ],
    sections: [
      {
        h: 'Tarixi',
        p: [
          'Zardo‘zlik Buxoroda qadimdan ma’lum bo‘lsa-da, u XIX asrda amirlar saroyida gullab-yashnagan. Arkning o‘zida saroy uchun ishlaydigan maxsus ustaxona bo‘lgan; zarbof to‘nlar hukmdor va amaldorlarga, shuningdek elchilarga sovg‘a sifatida tikilgan.',
          'O‘sha davrda zardo‘zlik asosan erkaklar hunari bo‘lgan va ustalar o‘z uyushmasiga ega edi. XX asrdan boshlab bu hunar bilan ayollar ham shug‘ullana boshladi.',
        ],
      },
      {
        h: 'Texnikasi',
        p: [
          'Avval naqsh qog‘oz yoki teridan qirqib olinadi va chambarakka tortilgan matoga mahkamlanadi. So‘ng usta tilla ipni andaza ustidan yotqizib, uni ipak ip bilan mayda qilib tikib chiqadi.',
          'Ikki asosiy usul bor: “zamindo‘zi”da matoning butun yuzasi tilla ip bilan qoplanadi, “guldo‘zi”da esa faqat gul va naqshlar tikiladi, mato foni ochiq qoladi. Naqshlar asosan o‘simliksimon: gullar, barglar, bodom va islimiy novdalar.',
        ],
      },
      {
        h: 'Bugun',
        p: [
          'Bugun Buxoroda zardo‘zlik ustaxonalari va korxonalari faoliyat yuritadi. Ustalar an’anaviy to‘n va do‘ppilar bilan birga panno, sumka va esdalik sovg‘alari ham tikadi. Eng yaxshi tarixiy namunalarni Sitorai Mohi Xosa muzeyida ko‘rish mumkin.',
        ],
      },
    ],
    lists: [{ h: 'Shu mavzuda', items: ['Sitorai Mohi Xosa', 'Buxoro amirligi davri', 'Kashtachilik'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Zardo‘zlik”', 'Buxoro davlat muzey-qo‘riqxonasi ma’lumotlari'],
  },
  {
    slug: 'gijduvon-kulolchiligi',
    title: 'G‘ijduvon kulolchiligi',
    kicker: 'Sirlangan sopol buyumlar',
    photo: 'kulolchilik',
    summary: 'Jigarrang, sariq va yashil ranglarda sirlangan laganlar — usta oilalar avloddan avlodga o‘tkazgan an’ana.',
    lead: 'G‘ijduvon — Buxoro vohasidagi qadimiy kulolchilik markazi. Bu yerda yasalgan laganlar va kosalar iliq jigarrang-sariq ranglari hamda dadil gulli naqshlari bilan darhol taniladi.',
    facts: [
      ['Markazi', 'G‘ijduvon shahri (Buxorodan 45 km chamasi)'],
      ['Asosiy ranglari', 'Jigarrang, sariq, yashil'],
      ['Buyumlari', 'Lagan, kosa, ko‘za, xum'],
      ['An’ana', 'Oilaviy, avloddan avlodga'],
      ['Qayerda ko‘rish mumkin', 'G‘ijduvondagi kulolchilik ustaxona-muzeyi'],
    ],
    sections: [
      {
        h: 'Maktab xususiyatlari',
        p: [
          'O‘zbekistonda bir necha kulolchilik maktabi bor: Rishton ko‘k-moviy ranglari bilan mashhur bo‘lsa, G‘ijduvon sopoli iliq, “yerga yaqin” ranglari bilan ajralib turadi. To‘q jigarrang fonga sariq, yashil va ko‘k ranglarda yirik gullar, quyoshsimon doiralar tushiriladi.',
          'Sir ostidagi bo‘yoqlar pishirish paytida biroz oqib, bir-biriga singib ketadi. Shu sababli har bir buyumning rang o‘yini takrorlanmas bo‘ladi.',
        ],
      },
      {
        h: 'Yasalishi',
        p: [
          'Mahalliy loy avval tindiriladi va pishitiladi, so‘ng kulolchilik charxida shakl beriladi. Quritilgan buyum oq angob bilan qoplanadi, ustiga mo‘yqalam bilan naqsh chiziladi va sirlanadi.',
          'Buyumlar an’anaviy xumdonda pishiriladi. Ustalar tabiiy xomashyodan — o‘simlik kuli va ma’danlardan tayyorlangan sir va bo‘yoqlardan foydalanishni davom ettirib kelmoqda.',
        ],
      },
      {
        h: 'Usta sulolalar',
        p: [
          'G‘ijduvon kulolchiligi oilaviy an’ana sifatida saqlangan: hunar otadan o‘g‘ilga, onadan qizga o‘tadi. Shaharda bir necha avloddan beri shu ish bilan shug‘ullanayotgan usta xonadonlar bor; ular o‘z ustaxonalarida muzey va maktab ham tashkil etgan.',
        ],
      },
    ],
    model: {
      uid: '9d719472807a47e9935347a6b7b96c52',
      poster: 'gulobdon',
      title: 'Gulobdon — sirlangan sopol idish',
      author: 'Buxoro muzeyi (Bukhara_museum)',
      license: 'CC BY 4.0',
      note: 'Buxoro muzeyi eksponatining haqiqiy 3D skaneri: arabcha bitikli sirlangan sopol gulobdon.',
    },
    lists: [{ h: 'Shu mavzuda', items: ['Abdulxoliq G‘ijduvoniy', 'G‘ijduvondagi Ulug‘bek madrasasi', 'Misgarlik'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Kulolchilik”'],
  },
  {
    slug: 'misgarlik',
    title: 'Misgarlik va kandakorlik',
    kicker: 'Metallga naqsh o‘yish',
    photo: 'misgarlik',
    summary: 'Mis, jez va kumushdan yasalgan choynak, lagan va ko‘zalar ustidagi nozik o‘ymakor naqshlar.',
    lead: 'Misgarlik — misdan idish yasash, kandakorlik esa metall yuzasiga naqsh o‘yish san’ati. Buxoro ustalarining oftoba, choydish va laganlari nafis islimiy naqshlari bilan butun mintaqada mashhur bo‘lgan.',
    facts: [
      ['Xomashyo', 'Mis, jez, ba’zan kumush'],
      ['Usuli', 'Kandakorlik — zarb qilib va o‘yib naqsh solish'],
      ['Buyumlari', 'Oftoba, dastsho‘y, choydish, lagan, satil'],
      ['Naqshlari', 'Islimiy (o‘simliksimon) va girih (handasaviy)'],
      ['Qayerda ko‘rish mumkin', 'Ark muzeyi, savdo toqlaridagi ustaxonalar'],
    ],
    sections: [
      {
        h: 'Buxoro maktabi',
        p: [
          'Buxoroda misgarlar va zargarlar asrlar davomida alohida mahalla va rastalarda ishlagan. Toqi Zargaron — “zargarlar gumbazi” nomi ham shundan qolgan.',
          'Buxoro kandakorligi chuqur va aniq o‘yilgan naqshlari bilan ajralib turadi. Naqsh foni mayda chiziqchalar bilan to‘ldiriladi, shunda asosiy gul va novdalar bo‘rtib ko‘rinadi.',
        ],
      },
      {
        h: 'Ish jarayoni',
        p: [
          'Avval misgar mis taxtadan bolg‘alab idish shaklini chiqaradi yoki qismlarini quyadi. So‘ng kandakor usta idish yuzasiga qalam bilan naqsh chizib, uni po‘lat qalamcha va bolg‘acha yordamida o‘yadi.',
          'Tayyor buyum sayqallanadi; ovqat solinadigan idishlarning ichi qalaylanadi. Murakkab naqshli bitta oftoba ustida usta haftalab ishlashi mumkin.',
        ],
      },
      {
        h: 'Buyumlar',
        p: [
          'Eng mashhur buyumlar — qo‘l yuvish uchun ishlatiladigan oftoba va dastsho‘y juftligi, choydish, katta laganlar va suv idishlari. Ular nafaqat ro‘zg‘or buyumi, balki uy bezagi va qimmatbaho sovg‘a hisoblangan.',
          'Quyida Buxoro muzeyida saqlanayotgan XIX asrga oid kumush oftobaning 3D skaneri berilgan — unda kandakorlik naqshlarini har tomondan ko‘rish mumkin.',
        ],
      },
    ],
    model: {
      uid: '52a0caa15174485292cd6c1c8225dea7',
      poster: 'oftoba',
      title: 'Oftoba — kumush, kandakorlik (Buxoro, XIX asr)',
      author: 'Buxoro muzeyi (Bukhara_museum)',
      license: 'CC BY 4.0',
      note: 'Buxoro muzeyi eksponatining haqiqiy 3D skaneri.',
    },
    lists: [{ h: 'Shu mavzuda', items: ['Toqi Zargaron', 'Shayboniylar davri', 'Zardo‘zlik'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “Kandakorlik”, “Misgarlik”', 'Buxoro muzeyi eksponat tavsiflari'],
  },
  {
    slug: 'kashtachilik',
    title: 'Kashtachilik va so‘zana',
    kicker: 'Ipak ip bilan tikilgan bezak',
    photo: 'suzani',
    summary: 'So‘zana va boshqa kashtalar — gul va ramziy naqshlar orqali uyni bezash san’ati.',
    lead: 'So‘zana — ipak iplar bilan tikilgan katta bezak kashta. Buxoro so‘zanalari nafis zanjirsimon choki va yirik gulli naqshlari bilan dunyo muzeylarida alohida o‘rin tutadi.',
    facts: [
      ['Ma’nosi', '“So‘zan” — igna'],
      ['Mato', 'Paxta yoki ipak mato'],
      ['Ip', 'Tabiiy bo‘yalgan ipak'],
      ['Buxoroga xos chok', 'Yo‘rma (zanjirsimon)'],
      ['Turlari', 'So‘zana, ro‘yjo, joynamoz, bolinpo‘sh'],
    ],
    sections: [
      {
        h: 'An’ana',
        p: [
          'So‘zana an’anaviy ravishda kelin sepining asosiy qismi bo‘lgan. Qiz bola tug‘ilishi bilan ona unga kashta tikishni boshlagan, keyinchalik bu ishga qarindosh va qo‘shni ayollar ham qo‘shilgan.',
          'Katta so‘zana bir necha bo‘lak matoga alohida-alohida tikilib, so‘ng ulab chiqilgan. Shu sababli eski so‘zanalarda bo‘laklar tutashgan joyda naqsh biroz siljigan bo‘ladi.',
        ],
      },
      {
        h: 'Choklar va naqshlar',
        p: [
          'Buxoro so‘zanalari ko‘pincha “yo‘rma” — ilmoqli igna bilan tikiladigan zanjirsimon chokda bajarilgan. Shuningdek “bosma” choki ham keng qo‘llanilgan.',
          'Naqshlarning har biri ezgu tilak ifodasidir: yirik doira gullar quyosh va oyni, anor serfarzandlik va baraka, bodom baxt, qalampir esa yomon ko‘zdan asrashni anglatadi. Ranglar tabiiy bo‘yoqlardan — ro‘yan, anor po‘sti, nildan olingan.',
        ],
      },
      {
        h: 'Bugun',
        p: [
          'XX asr oxirida so‘zana tikish an’anasi qayta jonlandi. Bugun Buxoro va viloyat tumanlarida ustalar tabiiy bo‘yoq va qo‘l mehnati asosida so‘zana tikadi; ularning ishlarini savdo toqlari va hunarmandchilik markazlarida ko‘rish mumkin.',
        ],
      },
    ],
    lists: [{ h: 'Shu mavzuda', items: ['Zardo‘zlik', 'Sitorai Mohi Xosa', 'Tim Abdullaxon'] }],
    manbalar: ['O‘zbekiston Milliy ensiklopediyasi: “So‘zana”, “Kashtachilik”'],
  },
];
