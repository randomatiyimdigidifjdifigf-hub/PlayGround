export const NPC_DEFS = [
  {
    id: 'veysel', name: 'Veysel Kalfa', role: 'Köy Demircisi', faction: 'village', guard: false, shop: null,
    skin: 0xc0926d, hair: 0x2d2118, beard: true, beardColor: 0x3b2c1e, tunic: 0x6b573b, apron: 0x3d2a1b, bulk: 1.16, weapon: 'hammer', bracer: true,
    home: [-12, -7], work: [-15.5, -3.5], tavern: [13, 14], sleep: [-12, -7],
    lines: ['Demir sabır ister, evlat. Acele eden çekiç kendi parmağını bulur.', 'Bugün ocak sönmesin. Yarın kim bilir ne olur.'],
    dialogue: 'veysel'
  },
  {
    id: 'muhtar', name: 'Muhtar Salih', role: 'Köy Muhtarı', faction: 'village', guard: false,
    skin: 0xb98866, hair: 0x6d6558, beard: true, beardColor: 0x8a8172, tunic: 0x4c4b3d, hat: 'coif', bulk: .95,
    home: [-21, 15], work: [-21, 16], tavern: [14, 15], sleep: [-21, 15],
    lines: ['Borç dağ gibi, sırtımız eğildi artık.', 'Köylü ekmek istiyor. Ben ne vereyim, taş mı?'],
    dialogue: 'muhtar'
  },
  {
    id: 'marta', name: 'Marta', role: 'Meyhaneci', faction: 'village', guard: false, shop: 'tavern', female: true,
    skin: 0xd0a17c, hair: 0x4a2a1b, tunic: 0x6e3d31, apron: 0x8a7a5a, bulk: .9,
    home: [14, 8], work: [13.2, 11.6], tavern: [13.2, 11.6], sleep: [14, 8],
    lines: ['Kupa doluysa dert yarım kalır. Boşsa iki katı olur.', 'Gece gelen adamlar para ödüyor ama adlarını söylemiyor.'],
    dialogue: 'marta'
  },
  {
    id: 'ayse', name: 'Ayşe', role: 'Köylü', faction: 'village', female: true,
    skin: 0xc99d7a, hair: 0x3a2418, tunic: 0x5f6046, bulk: .86,
    home: [8, -14], work: [4, 4], tavern: [15, 16], sleep: [8, -14],
    lines: ['Çamaşır suyu bile bu çamuru çıkarmıyor.', 'Köyde kimse doğru dürüst uyumuyor artık.'],
    dialogue: 'villager'
  },
  {
    id: 'hasan', name: 'Hasan', role: 'Çiftçi', faction: 'village',
    skin: 0xad7c5b, hair: 0x241a12, tunic: 0x6a6247, hat: 'straw', bulk: 1.02,
    home: [24, -7], work: [10, 27], tavern: [12, 15], sleep: [24, -7],
    lines: ['Toprak bize yeterdi. Vergi memuru yetmedi.', 'Atlar dün gece yine kişnedi. Hayvanlar insandan önce anlar.'],
    dialogue: 'villager'
  },
  {
    id: 'emine', name: 'Emine', role: 'Köylü', faction: 'village', female: true,
    skin: 0xc39670, hair: 0x2e1e14, tunic: 0x5b4b3a, bulk: .82,
    home: [-8, 20], work: [-4, 21], tavern: [16, 15], sleep: [-8, 20],
    lines: ['Gece kapıyı iki kez sürgüle. Kaya’nın adamları usul bilmez.', 'Bilal, üstün başın yine is içinde. Yıkan da öyle gel.'],
    dialogue: 'villager'
  },
  {
    id: 'servet', name: 'Kâtip Servet', role: 'Lonca Kâtibi', faction: 'guild', guard: false,
    skin: 0xc7a07d, hair: 0x2a1e16, tunic: 0x37414a, cloak: 0x222b32, hat: 'hood', bulk: .9,
    home: [170, -30], work: [150, -27], tavern: [134, -16], sleep: [170, -30],
    lines: ['Defterler yalan söylemez. İnsanlar söyler.', 'Mürekkep kurur, borç kurumaz.'],
    dialogue: 'servet', pickpocket: ['vaultkey', 'letter', 'key']
  },
  {
    id: 'cemil', name: 'Dilenci Cemil', role: 'Sokak Kulakları', faction: 'shadow', guard: false,
    skin: 0x9e7357, hair: 0x33261c, beard: true, beardColor: 0x4a3a28, tunic: 0x4a4132, hat: 'hood', bulk: .84,
    home: [136, -36], work: [142, -33], tavern: [134, -16], sleep: [136, -36],
    lines: ['Bir kuruş bir sır, iki kuruş iki sır. Üç kuruşta susarım.', 'Kaya’nın adamları gece yarısı loncaya giriyor. Kimse görmedi diyorlar.'],
    dialogue: 'cemil'
  },
  {
    id: 'yorgi', name: 'Usta Yorgi', role: 'Terzi', faction: 'guild', shop: 'tailor',
    skin: 0xc79a78, hair: 0x57483a, beard: true, beardColor: 0x6d5c49, tunic: 0x4a3f4f, apron: 0x5e503c, bulk: .92,
    home: [145, -48], work: [145, -45], tavern: [134, -16], sleep: [145, -48],
    lines: ['Kan lekesi çıkar. Ama kumaşın hafızası vardır.', 'Sessiz kumaş isteyen adam ya avcıdır ya hırsız.'],
    dialogue: 'shop'
  },
  {
    id: 'bahadir', name: 'Usta Bahadır', role: 'Zırh Ustası', faction: 'guild', shop: 'armorer',
    skin: 0xaa7b58, hair: 0x211711, beard: true, beardColor: 0x2b1e15, tunic: 0x514438, apron: 0x3c2b1d, bulk: 1.18,
    home: [163, -52], work: [163, -49], tavern: [134, -16], sleep: [163, -52],
    lines: ['Demir seni korur, ama önce sen demiri taşıyacaksın.', 'Surlarda zırhsız adam, hedef tahtasıdır.'],
    dialogue: 'shop'
  },
  {
    id: 'radomir', name: 'Usta Radomir', role: 'Silah Ustası', faction: 'guild', shop: 'weaponsmith',
    skin: 0xb88a65, hair: 0x2c2018, beard: true, beardColor: 0x3a2b1d, tunic: 0x3f3b33, apron: 0x2f241a, bulk: 1.1,
    home: [180, -14], work: [180, -11], tavern: [134, -16], sleep: [180, -14],
    lines: ['Keskin silah satar. Keskin dil daha çok satar.', 'Topuz zırhı ezer. Kılıç zırhsızı keser. Sen hangisisin?'],
    dialogue: 'shop'
  },
  {
    id: 'duran', name: 'Avcı Duran', role: 'Avcı', faction: 'guild', shop: 'hunter',
    skin: 0x9f7151, hair: 0x3b2a1c, beard: true, beardColor: 0x4a3624, tunic: 0x4a5137, cloak: 0x343a29, hat: 'hood', bulk: 1.05,
    home: [127, -55], work: [127, -52], tavern: [134, -16], sleep: [127, -55],
    lines: ['Rüzgârı dinle. Şehirde unutmuşsundur.', 'İnsan izi, hayvan izinden daha yalan.'],
    dialogue: 'shop'
  },
  {
    id: 'mihail', name: 'Okçu Mihail', role: 'Yaycı', faction: 'guild', shop: 'fletcher',
    skin: 0xc49672, hair: 0x33261b, tunic: 0x4d4233, bulk: .94,
    home: [158, -8], work: [158, -5], tavern: [134, -16], sleep: [158, -8],
    lines: ['Nefesini tut. Bırakınca dünya susar.', 'Okun tüyü yanlışsa, dua etmekten başka çaren yok.'],
    dialogue: 'shop'
  },
  {
    id: 'kosta', name: 'Seyis Kosta', role: 'Seyis', faction: 'guild', shop: 'stable',
    skin: 0xb08562, hair: 0x4a3a2a, beard: true, beardColor: 0x5b4935, tunic: 0x5b4d3c, bulk: 1.0,
    home: [126, -17], work: [125, -18], tavern: [134, -16], sleep: [126, -17],
    lines: ['Atın gözüne bak. Yalan söyleyemez.', 'Yem biterse süt de biter, et de.'],
    dialogue: 'shop'
  },
  {
    id: 'kaya', name: 'Kaya', role: 'Tüccar ve Tefeci', faction: 'shadow', guard: false, boss: true,
    skin: 0xc29a78, hair: 0x1e1712, tunic: 0x2f2b2c, cloak: 0x1b1a1d, bulk: 1.02, weapon: 'sword', bracer: true,
    home: [320, -5], work: [320, -5], tavern: [134, -16], sleep: [320, -5],
    lines: ['Her borcun bir sahibi vardır. Ben sadece vadesini hatırlatırım.', 'Surlar düşse de ben kazanırım. Çünkü ben duvarın içindeyim.'],
    dialogue: 'kaya'
  },
  {
    id: 'orhan', name: 'Lonca Başı Orhan', role: 'Lonca Başı', faction: 'guild', guard: false,
    skin: 0xbf916c, hair: 0x403327, beard: true, beardColor: 0x554534, tunic: 0x3c3d48, cloak: 0x26283a, bulk: 1.06,
    home: [170, -30], work: [170, -28], tavern: [134, -16], sleep: [170, -30],
    lines: ['Şehirde para konuşur. Gerisi sadece gürültüdür.', 'Kaya’nın defteri benim de defterimdir.'],
    dialogue: 'orhan'
  },
  {
    id: 'guard1', name: 'Muhafız Bedir', role: 'Şehir Muhafızı', faction: 'watch', guard: true, weapon: 'spear', shield: true,
    skin: 0xb48763, hair: 0x2a1e15, tunic: 0x3d4650, armor: true, helmet: true, bulk: 1.08,
    home: [124, -46], work: [118, -30], tavern: [134, -16], sleep: [124, -46],
    lines: ['Silahını indir, yabancı.', 'Gece bu saatte sokakta ne işin var?'],
    dialogue: 'guard'
  },
  {
    id: 'guard2', name: 'Muhafız Oruç', role: 'Şehir Muhafızı', faction: 'watch', guard: true, weapon: 'sword', shield: true,
    skin: 0xa87b59, hair: 0x211710, beard: true, beardColor: 0x33251a, tunic: 0x3d4650, armor: true, helmet: true, bulk: 1.06,
    home: [124, -46], work: [130, -30], tavern: [134, -16], sleep: [124, -46],
    lines: ['Kan kokusu üstüne sinmiş.', 'Bir daha kese kesersen ellerini keserim.'],
    dialogue: 'guard'
  },
  {
    id: 'guard3', name: 'Muhafız Hamza', role: 'Kale Muhafızı', faction: 'watch', guard: true, weapon: 'poleaxe', shield: false,
    skin: 0xbd8d68, hair: 0x33241a, tunic: 0x3d4650, armor: true, helmet: true, bulk: 1.12,
    home: [190, -20], work: [190, -18], tavern: [134, -16], sleep: [190, -20],
    lines: ['İç kale kapalı. Lonca mührü olmadan kimse geçmez.', 'Surların üstünde gölge gördüm. Sen de gördün mü?'],
    dialogue: 'guard'
  },
  {
    id: 'aylin', name: 'Aylin', role: 'Pazarcı', faction: 'city', female: true,
    skin: 0xc79a76, hair: 0x38241a, tunic: 0x6a4a3b, bulk: .86,
    home: [141, -62], work: [145, -24], tavern: [134, -16], sleep: [141, -62],
    lines: ['Elma iki akçe. Çürük olanı bir akçe. Ama çürük de tatlıdır.', 'Muhafızlar bugün yine erken kapattı pazarı.'],
    dialogue: 'villager'
  },
  {
    id: 'kerem', name: 'Kerem', role: 'Hamal', faction: 'city',
    skin: 0xa97654, hair: 0x2b1d14, tunic: 0x56493a, bulk: 1.14,
    home: [151, -70], work: [152, -37], tavern: [134, -16], sleep: [151, -70],
    lines: ['Sırtımda un çuvalı, aklımda borç. İkisi de aynı ağırlıkta.', 'Lonca mahzeninden gece sesler geliyor. Fare değil bu.'],
    dialogue: 'villager'
  },
  {
    id: 'selin', name: 'Selin', role: 'Hizmetçi', faction: 'city', female: true,
    skin: 0xd0a27e, hair: 0x2f2017, tunic: 0x5b4c4a, bulk: .8,
    home: [188, -10], work: [170, -26], tavern: [134, -16], sleep: [188, -10],
    lines: ['Lonca salonunda mumlar gece yarısına kadar yanıyor.', 'Kaya’nın pelerini ıslaktı. Ama yağmur yağmamıştı.'],
    dialogue: 'villager'
  }
];

export const GOSSIP = {
  village: [
    ['Buğday yine çürük çıktı. Vergi memuru aynı teraziyle tartıyor.', 'Terazi değil, adam çürük.'],
    ['Dün gece atlılar geçti. Kimse durdurmaya cesaret edemedi.', 'Kaya’nın adamlarıdır. Başka kim bu saatte yol alır?'],
    ['Demirci çırağı yine gözü kara bakıyor.', 'Babası da böyleydi. Sonu hayır olmadı.'],
    ['Muhtar sabaha kadar uyumamış. Işığı hiç sönmedi.', 'Borç dağ gibi, uyku mu kalır?'],
    ['Pazardaki et fiyatı yine arttı. Bir hafta sonra ekmek de artar.', 'Artarsa artar. Biz yine yeriz, çünkü başka çare yok.']
  ],
  city: [
    ['Lonca mahzenine bu hafta üç kez girdiler. Kâtip elinde fenerle.', 'Kâtip mi? O adam karanlıktan korkar.'],
    ['Sur kapısında yeni bir yüz var. Genç, gözleri yorgun.', 'Gençler hep yorgun. Bu şehir uyutmaz.'],
    ['Kaya yine loncaya geldi. Kapıyı içerden kilitlediler.', 'Kilit, duvardan daha çok şey saklar.'],
    ['Surlarda gece nöbeti iki katına çıktı. Sebep söylemiyorlar.', 'Sebep söylenmeyen şey en korkutucudur.'],
    ['Zırh ustası bu ay iki kat fazla perçin aldı. Savaş kokusu var.', 'Koku değil, hazırlık. Farkı sonra anlarsın.'],
    ['Meyhanede bir yabancı sorular soruyordu. Adı Bilal’miş.', 'Bilal mi? O adı daha önce duymadım. Ama duyacağız.']
  ],
  tavern: [
    ['Bir kupa daha. Dünya batsa da kupa dolu olsun.', 'Dünya zaten batıyor. Sen kupanı boşalt.'],
    ['Kaya’nın defterinde benim adım da var mıdır?', 'Herkesin adı var. Sadece borcun miktarı değişir.'],
    ['Gece yarısı kapıyı çalan oldu mu?', 'Kapıyı çalan değil, açan suçludur.'],
    ['Surlarda fener iki kez söndü. Nöbetçi bir şey görmedi.', 'Nöbetçi görmüyorsa, feneri söndüren içerdedir.']
  ]
};

export const NPC_REACTIONS = {
  blood: ['Üstün başın kan içinde! Kimin kanı bu?', 'Yaralanmışsın. Önce kanı durdur, sonra konuş.', 'Bu kan taze. Kimseye anlatma, ama benden kaçamazsın.'],
  mud: ['Üstün başın çamur içinde. Ne oldu, domuzla mı güreştin?', 'Ayakların çamur. Bu akşam kimse seni temiz sanmaz.', 'Çamuru sil. Şehirde pis adam, suçlu adamdan önce aranır.'],
  weapon: ['Silahını indir. Burada herkes tetikte.', 'O silahı çektiysen arkasında dur.', 'Sokakta silahla dolaşmak akıllıca değil, yabancı.'],
  night: ['Gecenin bu vaktinde dışarıda ne işin var?', 'Uyumayan adam ya delidir ya borçludur.'],
  crime: ['Keseme el uzattığını sandım. Bir daha olursa elini keserim.', 'Hırsız kokusu üstüne sinmiş.', 'Muhafıza söyleyeceğim. Kaçacak yerin yok.'],
  clean: ['Yüzün yıkanmış. İnsan gibi görünüyorsun.', 'Bugün düzgün giyinmişsin. Bir iş mi arıyorsun?']
};

export const CUTSCENES = {
  act1End: [
    { who: 'Anlatıcı', text: 'Tozlu yolun ucunda üç atlı belirir. Atların nalları ıslak toprağa ağır ağır vurur.' },
    { who: 'Veysel Kalfa', text: 'Başını kaldır evlat. Bu gelenler vergi memuru değil.' },
    { who: 'Bilal', text: 'Kaya’nın adamları mı?' },
    { who: 'Veysel Kalfa', text: 'Kaya’nın gölgesi. Gözlerini onlardan ayırma, ama elini de belli etme.' },
    { who: 'Anlatıcı', text: 'Atlılar köyün ortasında durur. Biri muhtarın evine doğru başını çevirir. Gece, köyün üstüne çöker.' }
  ],
  act2Start: [
    { who: 'Anlatıcı', text: 'Yağmur, meyhanenin arka sokağında birikmiş suya vuruyor. Fenerin ışığı her esintide titriyor.' },
    { who: 'Bilal', text: 'Kaya burada olacak. Muhtar da. Ve ben duyacak kadar yakın olacağım.' }
  ],
  act2Eavesdrop: [
    { who: 'Kaya', text: 'Söz verdin muhtar. Toprak senin adına kalacaktı, karşılığında sessiz kalacaktın. Şimdi borç büyüdü.' },
    { who: 'Muhtar Salih', text: 'Köylü aç Kaya, ne verecek?' },
    { who: 'Kaya', text: 'Beni ilgilendirmez. Ya defter kapanır ya da sabah güneşini gören az olur.' },
    { who: 'Muhtar Salih', text: 'Bunu yapamazsın. Burası bizim köyümüz.' },
    { who: 'Kaya', text: 'Burası artık bir borç. Sen de borcun bekçisisin.' },
    { who: 'Anlatıcı', text: 'Kaya döner. Arkasındaki iki haydut, Bilal’in saklandığı gölgeye bakar. Bir taş yerinden oynar.' },
    { who: 'Haydut', text: 'Orospu çocuğu! Kim var orada?' }
  ],
  act2End: [
    { who: 'Bilal', text: 'Kese elimde. Kaya’nın mührü de. Şimdi bu köyde kalmak intihar olur.' },
    { who: 'Anlatıcı', text: 'Bilal karanlığa karışır. Arkasında çamur, kan ve yeni bir düşman bırakır.' }
  ],
  act3Start: [
    { who: 'Anlatıcı', text: 'Demirhan’ın surları sabah ışığında gri bir duvar gibi yükselir. Kapıda mızraklı muhafızlar bekler.' },
    { who: 'Bilal', text: 'Burada kimse bağırmıyor. En tehlikeliler en sessiz oturanlar.' }
  ],
  act3Meeting: [
    { who: 'Kaya', text: 'Mahzen hazır mı?' },
    { who: 'Lonca Başı Orhan', text: 'Hazır. Gece yarısı kuzey burcundaki fener iki kez sönecek. Kapı içerden açılacak.' },
    { who: 'Kaya', text: 'Ve şehir düştüğünde borç defterleri yeni bir sahip bulacak.' },
    { who: 'Lonca Başı Orhan', text: 'Kralın askerleri ne olacak?' },
    { who: 'Kaya', text: 'Ölen asker borç ödemez. Kalanlar yeni deftere yazılır.' },
    { who: 'Anlatıcı', text: 'Bilal, kirişin arkasından nefesini tutar. Elindeki defterde aynı isimler, aynı borçlar vardır.' }
  ],
  act4Start: [
    { who: 'Anlatıcı', text: 'Gece yarısı. Gökyüzü yırtılır. Mancınık taşları surlara çarpar, çanlar çalar.' },
    { who: 'Veysel Kalfa', text: 'Gözün kulede olsun Bilal! Kapı dayanır ama içerdeki hain kapıyı açarsa iş biter!' },
    { who: 'Bilal', text: 'Kalfa, o tarafta kimse yok... ama burçtaki fener iki kez söndü!' }
  ],
  act4Lantern: [
    { who: 'Bilal', text: 'İki kez. Tam da loncanın dediği gibi. Kaya içeride.' },
    { who: 'Veysel Kalfa', text: 'O zaman koş evlat! Surları kurtarmak yetmez, kalbi de temizle!' }
  ],
  act5Start: [
    { who: 'Anlatıcı', text: 'Mahzenin havası ağır, taşları nemli. Meşalelerin ışığı altın ve kan renginde titrer.' },
    { who: 'Kaya', text: 'Geldin demek. Köy çırağı, şehir avcısı... ve hâlâ borcunu ödememiş bir adam.' }
  ],
  act5Mid: [
    { who: 'Kaya', text: 'Surlar düşse de kalmasa da ben zaten kazandım Bilal. Şehir yanarken kimin elinde ne kaldığına bakılır.' },
    { who: 'Bilal', text: 'Sen sadece kendi korkunu büyüttün Kaya. Kuşatma bittiğinde geriye kim kalacak, onu göreceğiz.' }
  ],
  act5End: [
    { who: 'Anlatıcı', text: 'Kaya’nın mührü Bilal’in avucunda soğur. Yukarıda çanlar susar. Şafak, dumanın arasından sızar.' },
    { who: 'Bilal', text: 'Bu defter kapandı. Ama yeni bir sayfa açılacak. Kendi elimle.' }
  ]
};

export const DIALOGUES = {
  veysel: {
    start: {
      text: () => 'Gücünle vuruyorsun, o yüzden demir seni yoruyor. Çekiç düşerken işini yapsın, sen sadece yön ver.',
      choices: [
        { label: 'Köydeki herkes neden bu kadar acele ediyor?', next: 'worry' },
        { label: 'Örsün başında çalışmam gerekiyor.', action: 'anvil' },
        { label: 'Bana savaşmayı öğretir misin?', next: 'teach' },
        { label: 'Gece atlıları gördüm.', next: 'riders' },
        { label: 'Şimdilik gideyim.', action: 'close' }
      ]
    },
    worry: { text: () => 'Çünkü dışarıda rüzgâr ters esmeye başladı evlat. Görmüyor musun, atlar bile huzursuz. Tarla yetişmiyor, vergi yetişmiyor... Sanki yarın hiç gelmeyecek gibi.', choices: [{ label: 'Peki biz ne yapacağız?', next: 'whatdo' }, { label: 'Örsün başına döneyim.', action: 'anvil' }, { label: 'Geri.', next: 'start' }] },
    whatdo: { text: () => 'Nefesini tut, gözünü açık tut, borcunu bil. Ve kimseye sırtını dönme. Gerisi demirin iradesi.', choices: [{ label: 'Anladım kalfa.', action: 'close' }, { label: 'Örs başına.', action: 'anvil' }] },
    teach: { text: () => 'Savaş öğretilmez evlat, hayatta kalma öğretilir. Ağır vuruş nefesini alır. Bloğun düşerse geri çekil. Ölüler kahraman olur, biz yaşayanlarla iş yaparız.', choices: [{ label: 'Çekici alayım.', action: 'anvil' }, { label: 'Geri.', next: 'start' }] },
    riders: { text: () => 'Onlar Kaya’nın gölgesi. Vergi memuru gibi giyinirler, kurt gibi kokarlar. Muhtarın evine gidiyorlar. Gece dışarı çıkacaksan gözün açık olsun.', choices: [{ label: 'Kaya kim?', next: 'kaya' }, { label: 'Anladım.', action: 'close' }] },
    kaya: { text: () => 'Toprak, borç ve mürekkep sahibi bir adam. Köyün yarısı ona borçlu, diğer yarısı korkuyor. Ama unutma: borç veren, borçludan daha korkak olur.', choices: [{ label: 'Örs başına döneyim.', action: 'anvil' }, { label: 'Geri.', next: 'start' }] }
  },
  muhtar: {
    start: {
      text: () => 'Bilal... Gece vakti dışarıda ne işin var? Köyde herkes uyumalı. Bazı şeyler duyulmamalı.',
      choices: [
        { label: 'Kaya’nın adamları sizi tehdit mi ediyor?', next: 'threat' },
        { label: 'Köyün borcu ne kadar?', next: 'debt' },
        { label: 'Gece meyhanede kiminle buluşuyorsunuz?', next: 'meet' },
        { label: 'Gideyim.', action: 'close' }
      ]
    },
    threat: { text: () => 'Tehdit demeyelim. Anlaşma diyelim. Ama anlaşmanın bir tarafı hep bıçak taşır.', choices: [{ label: 'Kaya’nın defterini gördünüz mü?', next: 'ledger' }, { label: 'Yardım edebilirim.', next: 'help' }, { label: 'Geri.', next: 'start' }] },
    debt: { text: () => 'Yetmiş akçe. Bir köy için yetmiş akçe, bir ölüm gibi. Toprak ipotekli, tarla borçlu, insanlar yorgun.', choices: [{ label: 'Toprak kimin adına?', next: 'land' }, { label: 'Geri.', next: 'start' }] },
    land: { text: () => 'Kâğıt üstünde benim. Kaya’nın defterinde ise onun. Aradaki fark, mürekkep ve korku.', choices: [{ label: 'Anladım.', action: 'close' }, { label: 'Geri.', next: 'start' }] },
    meet: { text: () => 'Kimseyle buluşmuyorum! Sen de gördüğünü unut. Bu köyde unutmak, yaşamaktır.', choices: [{ label: 'Peki.', action: 'close' }, { label: 'Korkunuz gözünüzden okunuyor.', next: 'fear' }] },
    fear: { text: () => 'Elbette korkuyorum. Sen korkmuyor musun? Korkmayan adam ya aptaldır ya da çoktan ölmüştür.', choices: [{ label: 'Geri.', next: 'start' }, { label: 'Gideyim.', action: 'close' }] },
    ledger: { text: () => 'Defteri gördüysen çok yaşamazsın. Kaya defterini kimseye göstermez. Sen nereden biliyorsun?', choices: [{ label: 'Sadece tahmin.', action: 'close' }, { label: 'Geri.', next: 'start' }] },
    help: { text: () => 'Yardım mı? Kaya’nın mührünü bulursan belki. Ama önce kendi canını kurtar.', choices: [{ label: 'Bulacağım.', action: 'close' }, { label: 'Geri.', next: 'start' }] }
  },
  marta: {
    start: {
      text: () => 'Otur, karnını doyur. Ama borcunu unutma. Burada herkesin bir borcu vardır, en azından bana.',
      choices: [
        { label: 'Bir şeyler satın al.', action: 'shop' },
        { label: 'Kaya hakkında ne biliyorsun?', next: 'kaya' },
        { label: 'Gece buraya kimler geliyor?', next: 'night' },
        { label: 'Bir kupa şarap.', action: 'wine' },
        { label: 'Gideyim.', action: 'close' }
      ]
    },
    kaya: { text: () => 'Kaya parayı kokusundan tanır. Buraya geldiğinde masayı kapatır, gülümser, sonra herkesin borcunu hatırlatır. Gülümsemesi bıçaktan keskindir.', choices: [{ label: 'Defterini gördün mü?', next: 'ledger' }, { label: 'Geri.', next: 'start' }] },
    ledger: { text: () => 'Defteri yok. Ama mührü var. Kırmızı mum, pirinç yüzük. O mühürle istediği kapıyı açar.', choices: [{ label: 'Anladım.', action: 'close' }, { label: 'Geri.', next: 'start' }] },
    night: { text: () => 'Gece gelenler adlarını söylemez. Sadece kese bırakır, köşede oturur, fısıldar. Ben de duymamış gibi yaparım. Bu işin kuralı.', choices: [{ label: 'Kaya’nın adamları mı?', next: 'kaya' }, { label: 'Geri.', next: 'start' }] }
  },
  servet: {
    start: {
      text: () => 'Ne istiyorsun? Lonca defterleri halka açık değil. Özellikle kirli ayaklı köylülere.',
      choices: [
        { label: 'Kaya’nın defterini arıyorum.', next: 'ledger' },
        { label: 'Sadece geçmek istiyorum.', next: 'pass' },
        { label: 'Kesen iyi görünüyor.', action: 'pickpocket' },
        { label: 'Gideyim.', action: 'close' }
      ]
    },
    ledger: { text: () => 'Kaya’nın defteri mi? O defter burada yok. Mahzende. Ve mahzenin anahtarı bende. Ama sana vermem.', choices: [{ label: 'Anahtarı nasıl alabilirim?', next: 'key' }, { label: 'Geri.', next: 'start' }] },
    key: { text: () => 'Para ile. Ya da başka bir yolla. Ama o yolu seçersen, benim de bir yol bulacağımı bil.', choices: [{ label: 'Anladım.', action: 'close' }, { label: 'Geri.', next: 'start' }] },
    pass: { text: () => 'Geç o zaman. Ama lonca salonuna girme. Duvarların kulakları vardır.', choices: [{ label: 'Geri.', next: 'start' }, { label: 'Gideyim.', action: 'close' }] }
  },
  cemil: {
    start: {
      text: () => 'Bir kuruş bir sır, iki kuruş iki sır. Üç kuruşta susarım. Beş kuruşta senin için yalan söylerim.',
      choices: [
        { label: 'Kaya’nın mahzeni hakkında ne biliyorsun?', next: 'vault' },
        { label: 'Kâtip Servet’in anahtarı nerede?', next: 'key' },
        { label: 'Kaya’nın adamları nerede?', next: 'men' },
        { label: 'Gideyim.', action: 'close' }
      ]
    },
    vault: { text: () => 'Mahzen loncanın altında. Gece yarısı iki fener söner, kapı açılır. Kaya içeri girer. Kimse çıkmaz. Şimdilik.', choices: [{ label: 'Fener işareti mi?', next: 'signal' }, { label: 'Geri.', next: 'start' }] },
    signal: { text: () => 'Kuzey burcundaki fener. İki kez sönerse, hain içerdedir. Bunu bilen az kişi var. Şimdi bir kişi daha oldu. Ödemeyi unutma.', choices: [{ label: 'Sağ ol.', action: 'close' }, { label: 'Geri.', next: 'start' }] },
    key: { text: () => 'Servet’in kemerinde. Sol tarafta, deri kesenin yanında. Ama dikkat et, kâtip korkak olduğu kadar da kindardır.', choices: [{ label: 'Anladım.', action: 'close' }, { label: 'Geri.', next: 'start' }] },
    men: { text: () => 'Meyhanede iki, loncada iki, surlarda bir. Ama asıl tehlike sayıda değil, kimin kapıyı açtığında.', choices: [{ label: 'Geri.', next: 'start' }, { label: 'Gideyim.', action: 'close' }] }
  },
  guard: {
    start: {
      text: () => 'Dur. Silahın varsa indir. Bu şehirde herkes kendi işine bakar, anladın mı?',
      choices: [
        { label: 'Sadece geçmek istiyorum.', next: 'pass' },
        { label: 'Kaya’yı tanıyor musun?', next: 'kaya' },
        { label: 'İşte biraz akçe.', action: 'bribe' },
        { label: 'Geri çekil.', action: 'close' }
      ]
    },
    pass: { text: () => 'Geç. Ama gece yarısı sokakta görürsem, bu sefer sadece uyarı olmaz.', choices: [{ label: 'Anladım.', action: 'close' }, { label: 'Geri.', next: 'start' }] },
    kaya: { text: () => 'Kaya mı? Loncanın adamı. Bize maaş veren de o, emir veren de. Sen karışma.', choices: [{ label: 'Anladım.', action: 'close' }, { label: 'Geri.', next: 'start' }] }
  },
  kaya: {
    start: {
      text: () => 'Demek sonunda karşıma çıktın. Köyde bıraktığın izler, şehirde de kokuyor.',
      choices: [
        { label: 'Defterini aldım. Borçların bitti.', next: 'ledger' },
        { label: 'Muhtarı tehdit ettin.', next: 'muhtar' },
        { label: 'Bu gece şehir düşmeyecek.', next: 'siege' },
        { label: 'Konuşacak bir şey yok.', action: 'bossfight' }
      ]
    },
    ledger: { text: () => 'Defter bir kâğıt parçası. Mühür ise bir yüzük. Asıl güç, insanların korkusunda. Sen kâğıtla korku mu satacaksın?', choices: [{ label: 'Korku satmıyorum. Adalet getiriyorum.', action: 'bossfight' }, { label: 'Geri.', next: 'start' }] },
    muhtar: { text: () => 'Muhtar zayıf bir adamdı. Zayıf adamlar borç alır. Ben sadece vadesini hatırlattım.', choices: [{ label: 'Artık hatırlatamayacaksın.', action: 'bossfight' }, { label: 'Geri.', next: 'start' }] },
    siege: { text: () => 'Surlar düşse de kalmasa da ben zaten kazandım Bilal. Şehir yanarken kimin elinde ne kaldığına bakılır.', choices: [{ label: 'Sen sadece kendi korkunu büyüttün Kaya.', action: 'bossfight' }, { label: 'Geri.', next: 'start' }] }
  },
  orhan: {
    start: {
      text: () => 'Lonca salonuna izinsiz girmek cesaret ister. Ya da aptallık. Hangisi sende var?',
      choices: [
        { label: 'Kaya ile yaptığınız anlaşmayı biliyorum.', next: 'deal' },
        { label: 'Şehri kurtarmak istiyorum.', next: 'save' },
        { label: 'Gideyim.', action: 'close' }
      ]
    },
    deal: { text: () => 'Anlaşma mı? Lonca her zaman şehrin bekçisidir. Kaya ise sadece bir tüccar. Ama defterler bazen yanlış kişilerin eline geçer.', choices: [{ label: 'Fener işaretini biliyorum.', next: 'signal' }, { label: 'Geri.', next: 'start' }] },
    signal: { text: () => 'Öyleyse çok şey biliyorsun. Bu bilgi seni öldürebilir. Ama belki de şehri kurtarır. Kaya mahzende. Onu durdur.', choices: [{ label: 'Durdururum.', action: 'close' }, { label: 'Geri.', next: 'start' }] },
    save: { text: () => 'Şehri kurtarmak isteyen adamlar genelde şehirden önce ölür. Ama elinde defter varsa, belki bir şansın olur.', choices: [{ label: 'Defter bende.', action: 'close' }, { label: 'Geri.', next: 'start' }] }
  },
  shop: {
    start: {
      text: (npc) => npc.id === 'marta' ? 'Ne alacaksın? Karnını mı doyuracaksın, yoksa derdini mi?' : 'Bakalım. Kesende ne kadar var?',
      choices: [
        { label: 'Mal satın al.', action: 'shop' },
        { label: 'Biraz sohbet edelim.', next: 'talk' },
        { label: 'Gideyim.', action: 'close' }
      ]
    },
    talk: { text: () => 'Sohbet bedava değil. Ama ilk cümle benden olsun: bu şehirde kimseye tam güvenme. Özellikle gülümseyenlere.', choices: [{ label: 'Geri.', next: 'start' }, { label: 'Sağ ol.', action: 'close' }] }
  },
  villager: {
    start: {
      text: () => 'Ne yapıyorsun? Burada ne arıyorsun? Gecenin bu vaktinde dışarıda ne işin var?',
      choices: [
        { label: 'Sadece geçiyordum.', action: 'close' },
        { label: 'Buralarda ne var, ne yok?', next: 'talk' },
        { label: 'Kaya’yı tanıyor musun?', next: 'kaya' },
        { label: 'Gideyim.', action: 'close' }
      ]
    },
    talk: { text: () => 'Ekmek pahalı, söz ucuz. Kaya’nın adamları her yerde. Gece sokağa çıkma, çıkarsan da gölgede kal.', choices: [{ label: 'Anladım.', action: 'close' }, { label: 'Geri.', next: 'start' }] },
    kaya: { text: () => 'Kaya’yı tanımayan mı var? Borcunu ödemeyenin adı deftere yazılır. Sonra bir sabah kapını çalar.', choices: [{ label: 'Geri.', next: 'start' }, { label: 'Gideyim.', action: 'close' }] }
  }
};

export const PROFANITY = {
  hit: ['Al sana!', 'Siktir git!', 'Bok herif!', 'Bir daha dokun da gör!', 'Kahpe dölü!', 'Göt herif!', 'Anladın mı şimdi?'],
  hurt: ['Ah, siktir!', 'Bok!', 'Lanet olsun!', 'Götümü kestin!', 'Orospu çocuğu!'],
  death: ['Bu... bitmedi...', 'Siktir...', 'Karanlık... soğuk...', 'Ananı...'],
  taunt: ['Korkak köpek!', 'Kaç bakalım!', 'Sen daha çok gençsin!', 'Kanını görelim!']
};

export const ITEM_LORE = {
  pouch: 'Kese açıldığında içinden katlanmış bir borç senedi ve Kaya’nın pirinç mührünün mum izi çıkar. Muhtarın adı iki kez yazılmış.',
  ledger: 'Defteri karıştırınca aynı isimler tekrar eder: Muhtar Salih, Lonca Başı Orhan, Kuzey Burcu. Son sayfada “fener iki kez” notu vardır.',
  plans: 'Kuşatma gecesi için çizilmiş bir plan. Kuzey burcundaki fenerin söndürülmesi, iç kapının açılması ve mahzene giden yol işaretlenmiş.',
  seal: 'Pirinç yüzük. İçinde Kaya’nın adı değil, bir borç numarası kazılı. İhanetin en sessiz kanıtı.'
};
