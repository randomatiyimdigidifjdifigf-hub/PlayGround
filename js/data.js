// Oyun verileri — eşyalar, görevler, NPC'ler

export const ITEMS = {
  fists: { name: 'Yumruklar', kind: 'weapon', icon: '✊', weight: 0, value: 0, atk: 4, dur: 999, desc: 'Kalın deri ve kemik. Başka bir şey yoksa bu da iş görür.' },
  rusty_sword: { name: 'Paslı Kılıç', kind: 'weapon', icon: '🗡', weight: 2.6, value: 24, atk: 9, dur: 45, maxDur: 100, desc: 'Dedesinden kalmış, ağzı çentikli bir demir parçası.' },
  sword: { name: 'Demir Kılıç', kind: 'weapon', icon: '⚔', weight: 2.9, value: 95, atk: 16, dur: 100, maxDur: 100, desc: 'Bahri’nin ocağından çıkmış dengeli bir kılıç. Ucuz değil, ama işini bilir.' },
  dagger: { name: 'Hançer', kind: 'weapon', icon: '🗡', weight: 0.8, value: 38, atk: 8, dur: 100, maxDur: 100, desc: 'Yakın işler için. Sırtına sokulunca soru sormaz.' },
  axe: { name: 'Savaş Baltası', kind: 'weapon', icon: '🪓', weight: 3.1, value: 55, atk: 14, dur: 80, maxDur: 100, desc: 'Odun da yarar, zırh da. Ağırlığı omzunda hissettirir.' },
  mace: { name: 'Topuz', kind: 'weapon', icon: '🔨', weight: 3.6, value: 70, atk: 19, dur: 90, maxDur: 100, desc: 'Zırhı delmek için yapılmış demir başlı bir sopa.' },
  bow: { name: 'Avcı Yayı', kind: 'weapon', icon: '🏹', weight: 1.2, value: 80, atk: 13, dur: 100, maxDur: 100, ranged: true, desc: 'Kuru akasya. Uzaktan konuşmayı tercih edenler için.' },
  arrow: { name: 'Ok', kind: 'ammo', icon: '➶', weight: 0.06, value: 2, stack: 40, desc: 'Tüylü, sivri, tek kullanımlık.' },
  shield: { name: 'Ahşap Kalkan', kind: 'shield', icon: '🛡', weight: 3.2, value: 40, def: 8, dur: 90, maxDur: 100, desc: 'Meşe kalas, demir kuşak. Bir darbe yer, sen yemezsin.' },
  leather_armor: { name: 'Deri Yelek', kind: 'armor', icon: '🧥', weight: 4.2, value: 45, def: 6, dur: 90, maxDur: 100, desc: 'Kaynatılmış deri. Çizikleri kendinden.' },
  mail: { name: 'Zincir Zırh', kind: 'armor', icon: '⛓', weight: 9.5, value: 180, def: 14, dur: 100, maxDur: 100, desc: 'Binlerce halka, binlerce saat emek. Ağır ama hayat kurtarır.' },
  helmet: { name: 'Miğfer', kind: 'helmet', icon: '⛑', weight: 1.8, value: 50, def: 4, dur: 100, maxDur: 100, desc: 'Burnu koruyan demir başlık. Kafanı kıymetli tutar.' },
  boots: { name: 'Deri Çizme', kind: 'boots', icon: '🥾', weight: 1.4, value: 18, def: 2, dur: 100, maxDur: 100, desc: 'Çamur ve taş için yapılmış kalın taban.' },
  bread: { name: 'Ekmek', kind: 'food', icon: '🍞', weight: 0.4, value: 2, heal: 8, stamina: 10, desc: 'Bir günlük, taş gibi ama sıcak.' },
  cheese: { name: 'Peynir', kind: 'food', icon: '🧀', weight: 0.3, value: 4, heal: 6, stamina: 14, desc: 'Tuzlu, sert, yolda gider.' },
  apple: { name: 'Elma', kind: 'food', icon: '🍎', weight: 0.2, value: 1, heal: 4, stamina: 8, desc: 'Bir ısırık, biraz tatlılık.' },
  ale: { name: 'Arpa Birası', kind: 'food', icon: '🍺', weight: 0.6, value: 3, heal: 2, stamina: 18, drunk: 0.3, desc: 'Bulanık kafa, geçici cesaret.' },
  wine: { name: 'Şarap', kind: 'food', icon: '🍷', weight: 0.7, value: 6, heal: 3, stamina: 22, drunk: 0.45, desc: 'Papazın kutsadığı, hanın sattığı.' },
  deer_meat: { name: 'Geyik Eti', kind: 'food', icon: '🥩', weight: 1.2, value: 8, heal: 14, stamina: 20, desc: 'Taze av eti. Ateşte pişirilirse daha iyi olur.' },
  herb: { name: 'Şifalı Ot', kind: 'food', icon: '🌿', weight: 0.1, value: 5, heal: 18, stamina: 6, desc: 'Yaraya basılır, çiğnenir. Acıdır ama işe yarar.' },
  mushroom: { name: 'Orman Mantarı', kind: 'food', icon: '🍄', weight: 0.1, value: 3, heal: 7, stamina: 3, desc: 'Kimi besler, kimi öldürür. Bu galiba besleyenlerden.' },
  bandage: { name: 'Bez Sargı', kind: 'food', icon: '🩹', weight: 0.2, value: 8, heal: 26, stamina: 4, desc: 'Temiz bez. Kanı durdurur, gururu değil.' },
  lockpick: { name: 'Maymuncuk', kind: 'tool', icon: '🗝', weight: 0.1, value: 15, desc: 'Bükülür, kırılır. Kilitlerin sessiz anahtarı.' },
  torch: { name: 'Meşale', kind: 'tool', icon: '🔥', weight: 0.7, value: 3, desc: 'Gece için. Dumanı gözünü yakar.' },
  iron_ore: { name: 'Demir Cevheri', kind: 'material', icon: '⛏', weight: 1.5, value: 8, desc: 'Ağır, paslı, ocakta işe yarar.' },
  hammer: { name: 'Çekiç', kind: 'tool', icon: '🔨', weight: 1.1, value: 10, desc: 'Demircinin ekmeği.' },
  flour: { name: 'Un Torbası', kind: 'material', icon: '🌾', weight: 2.0, value: 4, desc: 'Değirmenin beyaz tozu.' },
  leather: { name: 'Ham Deri', kind: 'material', icon: '🟫', weight: 1.0, value: 6, desc: 'Tabaklanmayı bekleyen post.' },
  pelt: { name: 'Kürk', kind: 'material', icon: '🦌', weight: 1.3, value: 12, desc: 'Avcının gururu, tüccarın kârı.' },
  silver_ring: { name: 'Gümüş Yüzük', kind: 'valuable', icon: '💍', weight: 0.1, value: 40, desc: 'Üzerinde silinmiş bir arma var.' },
  gold_cup: { name: 'Altın Kupa', kind: 'valuable', icon: '🏆', weight: 0.5, value: 65, desc: 'Lord sofrasından çalınmış olmalı.' },
  relic: { name: 'Aziz Yorgi Emaneti', kind: 'quest', icon: '✝', weight: 0.8, value: 120, desc: 'Altın kaplama küçük bir ikona. Kilisenin gözü üstünde.' },
  ledger: { name: 'Vergi Defteri', kind: 'quest', icon: '📜', weight: 0.5, value: 0, desc: 'Katip Selim’in el yazısı. Kimden ne alındığı, kime ne verildiği.' },
  wax_seal: { name: 'Mühür Mumu', kind: 'material', icon: '🕯', weight: 0.05, value: 5, desc: 'Resmî evrakı mühürlemek için.' },
  coin: { name: 'Akçe', kind: 'currency', icon: '🪙', weight: 0, value: 1, desc: 'Gümüş akçe. Herkesin dili.' }
};

export const QUESTS = {
  kul_ve_demir: {
    title: 'Kül ve Demir', main: true, giver: 'Bahri',
    summary: 'Akçam’ın ocağı söndü. Bahri, Türkbel’in vergi defterinin peşinde. Defter, kimin kimi soyduğunu yazıyor.',
    stages: [
      { text: 'Demirci Bahri ile konuş.', marker: 'smithy' },
      { text: 'Türkbel’e git; Katip Selim’in evindeki vergi defterini ele geçir.', marker: 'scribe' },
      { text: 'Defteri ormandaki Kuzgun’a götür.', marker: 'rebel' },
      { text: 'Kuzgun ile konuş ve kimin tarafında olduğuna karar ver.', marker: 'rebel' },
      { text: 'Türkbel kapısına git; kuşatma başlıyor.', marker: 'siege' },
      { text: 'Türkbel’in kaderini belirle.', marker: 'siege' },
      { text: 'Türkbel’in kaderi yazıldı.', marker: null }
    ]
  },
  yazicinin_defteri: {
    title: 'Yazıcının Defteri', main: true, giver: 'Bahri',
    summary: 'Katip Selim’in sandığında Türkbel’in gerçek vergi kayıtları var. Gece de olur, gündüz de — yeter ki kimse görmezsin.',
    stages: [
      { text: 'Katip Selim’in evine gir.', marker: 'scribe' },
      { text: 'Kilitli sandığı aç ve vergi defterini al.', marker: 'scribe' },
      { text: 'Defteri Kuzgun’a götür.', marker: 'rebel' }
    ]
  },
  kuzgunun_teklifi: {
    title: 'Kuzgun’un Teklifi', main: true, giver: 'Kuzgun',
    summary: 'Kuzgun, Türkbel’i kanla almak istiyor. Yüzbaşı Arslan ise kanunla. İkisi de senden bir şey istiyor.',
    stages: [
      { text: 'Kuzgun ile konuş.', marker: 'rebel' },
      { text: 'Yüzbaşı Arslan ile görüş ya da doğrudan kuşatmaya katıl.', marker: 'keep' },
      { text: 'Türkbel kapısına git.', marker: 'siege' }
    ]
  },
  turkbel_kusatmasi: {
    title: 'Türkbel Kuşatması', main: true, giver: 'Kuzgun',
    summary: 'Asiler surlara dayandı. Şehirde açlık, dışarıda öfke var. Bu gece kılıç konuşacak.',
    stages: [
      { text: 'Kapıda asi kuvvetleriyle buluş.', marker: 'siege' },
      { text: 'Kuşatmayı kazan.', marker: 'siege' },
      { text: 'Türkbel düştü / kurtuldu.', marker: null }
    ]
  },
  kayip_koyun: {
    title: 'Kayıp Koyun', giver: 'Yunus',
    summary: 'Çoban Yunus’un en iyi koyunu dün gece kaçmış. Tepede bir yerde meliyor olmalı.',
    stages: [
      { text: 'Çoban Yunus ile konuş.', marker: 'field' },
      { text: 'Kayıp koyunu bul (kuzeydoğu tepesi).', marker: 'sheep' },
      { text: 'Koyunu Yunus’a geri götür.', marker: 'field' }
    ],
    reward: { coins: 35, rep: { akcam: 8 }, items: [{ id: 'cheese', qty: 2 }] }
  },
  avcinin_borcu: {
    title: 'Avcının Borcu', giver: 'Ferhat',
    summary: 'Ferhat’ın han sahibine borcu var. Borcunu etle ödemek istiyor: iki geyik eti.',
    stages: [
      { text: 'Avcı Ferhat ile konuş.', marker: 'hunter' },
      { text: 'İki geyik eti getir.', marker: 'hunter' }
    ],
    reward: { coins: 45, rep: { akcam: 6 }, items: [{ id: 'bow', qty: 1 }, { id: 'arrow', qty: 12 }] }
  },
  meyhanede_hesap: {
    title: 'Meyhanede Hesap', giver: 'Gülbahar',
    summary: 'Şövalye Dragan üç gecedir içiyor, ödemiyor. Gülbahar’ın sabrı ve kesesi aynı hızda tükeniyor.',
    stages: [
      { text: 'Gülbahar ile konuş.', marker: 'tavern' },
      { text: 'Sarhoş şövalye Dragan’dan 30 akçe tahsil et.', marker: 'tavern' }
    ],
    reward: { coins: 25, rep: { akcam: 10 }, items: [{ id: 'ale', qty: 2 }] }
  },
  kutsal_emanet: {
    title: 'Kutsal Emanet', giver: 'Yorgos',
    summary: 'Şapelin altın ikonası çalındı. Rahip Yorgos, haydutların nehir kıyısındaki kampında olduğunu düşünüyor.',
    stages: [
      { text: 'Rahip Yorgos ile konuş.', marker: 'church' },
      { text: 'Haydut kampındaki sandıktan emaneti al.', marker: 'bandit' },
      { text: 'Emaneti Yorgos’a geri götür.', marker: 'church' }
    ],
    reward: { coins: 70, rep: { akcam: 14, turkbel: 6 }, items: [{ id: 'bandage', qty: 3 }] }
  },
  cevher: {
    title: 'Ocağın Ateşi', giver: 'Bahri',
    summary: 'Bahri’nin ocağı için demir cevheri lazım. İki parça yeter; fazlası da olur.',
    stages: [
      { text: 'Bahri’ye 2 demir cevheri getir.', marker: 'smithy' }
    ],
    reward: { coins: 30, rep: { akcam: 6 }, items: [{ id: 'lockpick', qty: 2 }] }
  }
};

const male = { female: false };
const female = { female: true };

export const NPCS = [
  {
    id: 'bahri', name: 'Bahri', title: 'Demirci', role: 'blacksmith', faction: 'akcam', sex: 'm',
    home: [16, 10.4], work: [13.2, 7.2], evening: [-16, 2], sleepAt: [16, 10.4], schedule: 'smith',
    outfit: { ...male, skin: 0xa97652, hair: 0x2a1c12, beard: true, tunic: 0x5a3d28, trousers: 0x37302a, apron: 0x4a3020, boots: 0x2e2016, weapon: 'hammer', scale: 1.05 },
    greet: ['Ocak sabahtan beri sıcak. Elini çabuk tut, demir bekletmez.', 'Bahri benim. Kılıç mı lazım, balta mı? Yoksa derdini mi dökeceksin?'],
    rumor: ['Türkbel’deki katip, vergi defterini kimseye göstermiyormuş. Ama sandığı gece boş kalır.', 'Lord Vuk’un adamları bu yıl iki kez geldi. İkisinde de fazla vergi yazdılar.']
  },
  {
    id: 'gulbahar', name: 'Gülbahar', title: 'Han Sahibi', role: 'innkeeper', faction: 'akcam', sex: 'f', static: true,
    home: [-16, -2], work: [-17.6, -7.2], evening: [-17.6, -7.2], sleepAt: [-19, -6.5], schedule: 'tavern',
    outfit: { ...female, skin: 0xc08f6a, hair: 0x4a2a1c, hairStyle: 'long', tunic: 0x6a3a3a, trousers: 0x3a3030, apron: 0xd0c6ad, boots: 0x2e2016, scale: 0.95 },
    greet: ['Hoş geldin. Çorba sıcak, yatak temiz sayılır, hesap peşin.', 'Yüzünde yorgunluk var. Otur, bir şeyler iç. Para varsa.'],
    rumor: ['Şu köşedeki şövalye üç gecedir içiyor, bir akçe ödemedi. Kılıcı var diye ses çıkaramıyorum.', 'Kuzgun denen adam ormanda. Deli mi, kurtarıcı mı, bilmem. Ama askerler ondan korkuyor.'],
    shop: ['ale', 'bread', 'cheese', 'wine']
  },
  {
    id: 'yunus', name: 'Yunus', title: 'Çoban', role: 'shepherd', faction: 'akcam', sex: 'm',
    home: [-13, 27], work: [-8, 36], evening: [-16, 2], sleepAt: [-13, 27], schedule: 'farmer',
    outfit: { ...male, skin: 0xa87a58, hair: 0x3a2a1a, beard: true, hairStyle: 'messy', tunic: 0x6a5a3a, trousers: 0x4a4030, boots: 0x3a2a1a, hat: 'straw', scale: 0.98 },
    greet: ['Koyunlar bugün huysuz. Ya kurt var ya da yağmur.', 'Tepede bir meleme var, benim kız olabilir. Bu yaşlı bacaklar koşamıyor artık.'],
    rumor: ['Kuzeydoğu tepesinde eski bir koyun ağılı var. Oraya bak.', 'Askerler tarladan geçerken vergi diye koyun alıyor. Sonra da “kaçtı” diyorlar.']
  },
  {
    id: 'yorgos', name: 'Yorgos', title: 'Rahip', role: 'priest', faction: 'akcam', sex: 'm',
    home: [-7, -36], work: [-7, -24], evening: [-7, -24], sleepAt: [-7, -36], schedule: 'priest',
    outfit: { ...male, skin: 0xb08a66, hair: 0x8f8b82, beard: true, hairStyle: 'long', tunic: 0x2e2a26, trousers: 0x2a2622, cloak: 0x3a3530, boots: 0x2a2018, scale: 0.97 },
    greet: ['Tanrı seni korusun. Yorgos benim; şapelin kapısı herkese açık.', 'Barış içinde gel, barış içinde git. Kılıcını kapıda bırakma, burada kimse sana saldırmaz.'],
    rumor: ['Altın ikonamız çalındı. Haydutlar nehir kıyısında. Kilise fakir, ama inanç ağır.', 'Vergi defterleri kilisenin defterinden daha kalın. Bu topraklarda günah çok.']
  },
  {
    id: 'kasim', name: 'Kasım', title: 'Tüccar', role: 'merchant', faction: 'akcam', sex: 'm',
    home: [-31, 24], work: [10, 4], evening: [-16, 2], sleepAt: [-31, 24], schedule: 'merchant',
    outfit: { ...male, skin: 0xb08260, hair: 0x2e2118, beard: true, tunic: 0x4a5a3a, trousers: 0x3a3428, cloak: 0x6a4a2a, boots: 0x3a2a1a, scale: 0.99 },
    greet: ['Mal var, mal var! Ama bedava yok. Türkbel’den bu sabah geldim, yollar kalabalık.', 'Akçen varsa konuşuruz. Yoksa bak, dokunma, kokla.'],
    rumor: ['Şehirde buğday fiyatı iki katına çıktı. Savaş kokusu var.', 'Katip Selim’in evi iki katlı, kapısı gece kilitlenir. Ama penceresi... eh, pencere işte.'],
    shop: ['bread', 'cheese', 'apple', 'ale', 'torch', 'lockpick', 'arrow', 'bandage']
  },
  {
    id: 'emre', name: 'Emre', title: 'Çırak', role: 'apprentice', faction: 'akcam', sex: 'm',
    home: [30, 17], work: [12.6, 8.8], evening: [-16, 2], sleepAt: [30, 17], schedule: 'smith',
    outfit: { ...male, skin: 0xb98a68, hair: 0x3a2414, tunic: 0x5a4a3a, trousers: 0x3a3428, apron: 0x3a2a1a, boots: 0x2e2016, scale: 0.9 },
    greet: ['Usta içeride. Ben körüğü çekiyorum, kılıç dövmüyorum daha.', 'Bu sabah iki kez elimi yaktım. Demircilik böyle bir şey.'],
    rumor: ['Usta geceleri deftere bakıp küfrediyor. Vergi meselesi herhalde.', 'Şehirdeki demirci Dimitri, ustama “köylü” diyor. Bir gün yüzüne söylerim, belki.']
  },
  {
    id: 'ayse', name: 'Ayşe', title: 'Köylü', role: 'villager', faction: 'akcam', sex: 'f',
    home: [-31, 6], work: [0, 11], evening: [-16, 2], sleepAt: [-31, 6], schedule: 'villager',
    outfit: { ...female, skin: 0xc08f6a, hair: 0x4a2a1c, hairStyle: 'long', tunic: 0x5a4a6a, trousers: 0x3a3030, apron: 0xd0c6ad, boots: 0x2e2016, scale: 0.94 },
    greet: ['Günaydın. Kuyu başında dedikodu bedava, ekmek değil.', 'Bu köyde herkes birbirini tanır. Yabancıysan ya tüccarsın ya asker. Hangisi?'],
    rumor: ['Gülbahar’ın hanında bir şövalye var, üç gündür kalkmıyor. Parası bitmiş ama gururu bitmemiş.', 'Kuzgun’un adamları ormanda. Kimse resmî konuşmuyor ama herkes biliyor.']
  },
  {
    id: 'hasan', name: 'Hasan', title: 'Çiftçi', role: 'farmer', faction: 'akcam', sex: 'm',
    home: [-25, -20], work: [-9, 39], evening: [-16, 2], sleepAt: [-25, -20], schedule: 'farmer',
    outfit: { ...male, skin: 0xa87a58, hair: 0x3a2a1a, beard: true, hairStyle: 'messy', tunic: 0x6a5a3a, trousers: 0x4a4030, boots: 0x3a2a1a, hat: 'straw', scale: 1.0 },
    greet: ['Buğday sararmaya başladı. Ama vergi memuru da sarardı, ikisi de aynı hafta gelir.', 'Tarlada çalışıyorum. Kılıç tutan eller, orak da tutmalı.'],
    rumor: ['Vergi defteri diyorlar. Ben okuma bilmem, ama sayıları bilirim. Bu yıl fazla yazdılar.', 'Haydutlar nehir kıyısında. Gece oraya gitme, gündüz de gitme.']
  },
  {
    id: 'bekir', name: 'Bekir', title: 'Köy Muhafızı', role: 'guard', faction: 'akcam', sex: 'm', patrol: [[0, 14], [0, 2], [11, 2], [-11, 2], [0, 14]], schedule: 'guard',
    home: [27, -8], work: [0, 10], evening: [0, 10], sleepAt: [27, -8],
    outfit: { ...male, skin: 0xa97652, hair: 0x2a1c12, beard: true, tunic: 0x3a4a5a, trousers: 0x2e2a24, armor: 'leather', helmet: 'kettle', boots: 0x2e2016, weapon: 'spear', shield: true, shieldColor: 0x2e3f5a, scale: 1.02 },
    greet: ['Köyde kavga çıkarma, kan dökme, vergi kaçırma. Gerisi senin bileceğin iş.', 'Yabancıysan dikkatli ol. Burada göz çok, dil daha çok.'],
    rumor: ['Şehirden gelen askerler bu hafta iki kez geçti. İkisinde de yüzleri asıktı.', 'Kuzgun’a katılanların çoğu aç köylüler. Kahraman değil, aç.']
  },
  {
    id: 'ferhat', name: 'Ferhat', title: 'Avcı', role: 'hunter', faction: 'akcam', sex: 'm', static: true,
    home: [-58, 16], work: [-54, 20], evening: [-58, 16], sleepAt: [-58, 16], schedule: 'hunter',
    outfit: { ...male, skin: 0xa87a58, hair: 0x2a1c12, beard: true, hairStyle: 'messy', tunic: 0x3a4a2a, trousers: 0x3a3024, cloak: 0x4a3a2a, boots: 0x2e2016, weapon: 'bow', scale: 0.99 },
    greet: ['Rüzgârı dinle. Hayvan senden önce duyar, sen kokusunu alırsın.', 'Geyik avı sabır ister. Kılıç gibi değil; kılıç acele eder, yay beklemez.'],
    rumor: ['Nehir kıyısındaki haydutlar geyik bile bırakmadı. Üç gündür boş döndüm.', 'Kuzgun’un kampı batı ormanında. Dumanı görürsen, yolunu bil.']
  },
  {
    id: 'kuzgun', name: 'Kuzgun', title: 'Asi Lideri', role: 'rebel', faction: 'rebel', sex: 'm', static: true,
    home: [-77, -30], work: [-77, -28], evening: [-77, -30], sleepAt: [-77, -30], schedule: 'rebel',
    outfit: { ...male, skin: 0xa97652, hair: 0x1e1610, beard: true, hairStyle: 'messy', tunic: 0x2e2a24, trousers: 0x2a2622, cloak: 0x3a2a24, armor: 'leather', hood: true, hoodColor: 0x2e2a24, boots: 0x241c14, weapon: 'sword', scale: 1.04 },
    greet: ['Kuzgun benim. Kanun beni “haydut” diye yazar; açlar “umut” der. Sen hangi deftere bakıyorsun?', 'Buraya kadar geldiysen ya cesursun ya aptalsın. İkisi de işime yarar.'],
    rumor: ['Türkbel’in surları yüksek, ama içindeki insanlar aç. Aç adam kapıyı içeriden açar.', 'Lord Vuk vergiyi kendi kesesine yazıyor. Defter bunu kanıtlar. Kanıt, kılıçtan keskindir.']
  },
  {
    id: 'dragan', name: 'Dragan', title: 'Sarhoş Şövalye', role: 'drunk', faction: 'akcam', sex: 'm', static: true, sitting: true,
    home: [-19, -1.5], work: [-19, -1.5], evening: [-19, -1.5], sleepAt: [-19, -1.5], schedule: 'drunk',
    outfit: { ...male, skin: 0xb08260, hair: 0x6a5a4a, beard: true, tunic: 0x5a4a3a, trousers: 0x3a3028, armor: 'leather', cloak: 0x6a2a2a, boots: 0x2e2016, weapon: 'sword', scale: 1.03 },
    greet: ['Şövalye... Dragan. Ha? Sen kimsin? Bana bir şey mi getirdin?', 'Bu hanın şarabı... Tanrı’nın kanı gibi. Ya da benim kanım. Karıştırdım.'],
    rumor: ['Kılıcım var ama atım yok. Atımı... bir piçe sattım. Şimdi kılıç da ağır geliyor.', 'Vuk’un askerleri buraya geldi. “Vergi” dediler, şarabımı aldılar. Şerefsizler.']
  },
  {
    id: 'milos', name: 'Milos', title: 'Değirmenci', role: 'miller', faction: 'akcam', sex: 'm', static: true,
    home: [60, 34], work: [60, 34], evening: [60, 34], sleepAt: [60, 34], schedule: 'miller',
    outfit: { ...male, skin: 0xb08260, hair: 0x4a3a2a, beard: true, tunic: 0x7a6a4a, trousers: 0x4a4030, apron: 0xd0c6ad, boots: 0x3a2a1a, scale: 1.0 },
    greet: ['Un, su, taş. Üçü de olmadan ekmek olmaz. Para da dördüncüsü.', 'Değirmen dönerken kimse durmaz. Sen de durma.'],
    rumor: ['Nehir kıyısındaki haydutlar değirmene göz koydu. İki gece önce taş attılar.', 'Şehirde buğday azalıyor. Bu kış zor geçecek.']
  },
  {
    id: 'seyis', name: 'Seyis', title: 'Seyis', role: 'stablehand', faction: 'akcam', sex: 'm', static: true,
    home: [27, -8], work: [27, -8], evening: [27, -8], sleepAt: [27, -8], schedule: 'stable',
    outfit: { ...male, skin: 0xa87a58, hair: 0x3a2a1a, tunic: 0x4a4a3a, trousers: 0x3a3028, apron: 0x4a3a2a, boots: 0x2e2016, scale: 0.96 },
    greet: ['Kara iyi attır. Ama huysuzdur; sırtına binerken dua et, inerken teşekkür et.', 'At kirası günde iki akçe. Yem dahil değil.'],
    rumor: ['Yolda haydutlar var. Atla gidersen dikkat et, tek başına gitme.', 'Türkbel’e giden yol bu mevsim çamur. Atın nalını kontrol et.']
  },
  {
    id: 'selim', name: 'Katip Selim', title: 'Katip', role: 'scribe', faction: 'turkbel', sex: 'm', static: true,
    home: [22, -98], work: [22, -98], evening: [22, -98], sleepAt: [22, -98], schedule: 'scribe',
    outfit: { ...male, skin: 0xb08260, hair: 0x3a2a1a, beard: false, tunic: 0x2e3a4a, trousers: 0x2a2e32, cloak: 0x3a3a42, boots: 0x2a2018, scale: 0.97 },
    greet: ['Mühürsüz kimse içeri girmez. Mührün var mı? Yoksa kapı orada.', 'Rakamlar yalan söylemez. İnsanlar söyler. Ben sadece yazarım.'],
    rumor: ['Defterler kilitli. Anahtar bende. Kilit maymuncukla açılırsa bu benim suçum olmaz.', 'Lord Vuk bu ay iki kez vergi istedi. İkincisini yazmadım. Yazsam... başım giderdi.']
  },
  {
    id: 'arslan', name: 'Yüzbaşı Arslan', title: 'Şehir Yüzbaşısı', role: 'captain', faction: 'turkbel', sex: 'm',
    home: [0, -148], work: [0, -148], evening: [0, -148], sleepAt: [0, -148], schedule: 'guard',
    outfit: { ...male, skin: 0xa97652, hair: 0x2a1c12, beard: true, tunic: 0x3a3a42, trousers: 0x2e2a24, armor: 'plate', helmet: 'great', boots: 0x2a2018, weapon: 'sword', shield: true, shieldColor: 0x2e3f5a, scale: 1.06 },
    greet: ['Yüzbaşı Arslan. Şehirde kılıç taşıyacaksan ya iznin olacak ya da işin.', 'Duvarların üstünde nöbetçi var, altında fare var. İkisi de haber getirir.'],
    rumor: ['Kuzgun’un kampı batıda. Adamları aç, ama aç adam en tehlikeli hayvandır.', 'Lord Vuk’a güvenmem. Ama şehri ona rağmen savunurum. Bu benim işim.']
  },
  {
    id: 'vuk', name: 'Lord Vuk', title: 'Türkbel Lordu', role: 'noble', faction: 'turkbel', sex: 'm', static: true,
    home: [0, -154], work: [0, -154], evening: [0, -154], sleepAt: [0, -154], schedule: 'noble',
    outfit: { ...male, skin: 0xb08260, hair: 0x5a4a3a, beard: true, tunic: 0x4a2a3a, trousers: 0x2e2a24, armor: 'plate', cloak: 0x6a1d2a, boots: 0x2a2018, weapon: 'sword', scale: 1.05 },
    greet: ['Lord Vuk. Topraklarımda yağmacılık yapan herkes asılır. Sen hangi taraftasın?', 'Vergi, medeniyetin bedelidir. Ödemeyen, medeniyetin dışında kalır.'],
    rumor: ['Kuzgun bir eşkıya. Ona katılanlar da eşkıya. Merhamet zayıflıktır.', 'Defterlerim temiz. Katip ne yazdıysa doğrudur. Ya da yanlıştır; katibi asarım, defter temizlenir.']
  },
  {
    id: 'rustem', name: 'Rüstem', title: 'Han Sahibi', role: 'innkeeper', faction: 'turkbel', sex: 'm', static: true,
    home: [-28, -107], work: [-28, -107], evening: [-28, -107], sleepAt: [-28, -107], schedule: 'tavern',
    outfit: { ...male, skin: 0xa87a58, hair: 0x3a2a1a, beard: true, tunic: 0x4a3a3a, trousers: 0x3a3028, apron: 0x8a7a5a, boots: 0x2e2016, scale: 1.0 },
    greet: ['Kuzgun Kanadı’na hoş geldin. Yatak var, bit var, şarap var. Hangisini istersin?', 'Şehirde herkes bir şey satar. Ben içki satarım, diğerleri yalan.'],
    rumor: ['Asiler kapıya dayanırsa burada kalırım. Han yıkılırsa zaten her yer yıkılır.', 'Katip Selim her akşam mum yakar, sabaha kadar yazar. Ne yazdığını kimse bilmez.'],
    shop: ['ale', 'wine', 'bread', 'cheese', 'bandage']
  },
  {
    id: 'nazli', name: 'Nazlı', title: 'Pazarcı', role: 'merchant', faction: 'turkbel', sex: 'f',
    home: [-38, -130], work: [8, -112], evening: [-26, -102], sleepAt: [-38, -130], schedule: 'merchant',
    outfit: { ...female, skin: 0xc08f6a, hair: 0x3a2414, hairStyle: 'long', tunic: 0x6a4a3a, trousers: 0x3a3030, apron: 0xc0b090, boots: 0x2e2016, scale: 0.94 },
    greet: ['Taze elma, kuru soğan, biraz da dedikodu. Hangisini tartayım?', 'Şehirde fiyatlar her sabah değişir. Bugün sabır da satıyorum, pahalı.'],
    rumor: ['Asilerin kampı batıda. Şehirdeki fakirler gizlice onlara ekmek götürüyor.', 'Lord Vuk’un adamları vergi toplarken iki kez fazla yazıyor. Defter olmasa kimse ispat edemez.'],
    shop: ['apple', 'bread', 'cheese', 'herb', 'bandage', 'torch']
  },
  {
    id: 'dimitri', name: 'Dimitri', title: 'Şehir Demircisi', role: 'blacksmith', faction: 'turkbel', sex: 'm', static: true,
    home: [32, -114], work: [32, -114], evening: [-26, -102], sleepAt: [32, -114], schedule: 'smith',
    outfit: { ...male, skin: 0xa97652, hair: 0x2a1c12, beard: true, tunic: 0x3a3a42, trousers: 0x2e2a24, apron: 0x3a2a1a, boots: 0x2a2018, weapon: 'hammer', scale: 1.02 },
    greet: ['Şehir demircisi benim. Köydeki Bahri’yi bilirim; iyi adamdır, kötü iş yapar.', 'Kılıç, zırh, kalkan. Tamir de yaparım. Ama önce akçe.'],
    rumor: ['Asilerin kılıçları paslı. Kuşatmada çok kan akar, çoğu da kendi kanları olur.', 'Yüzbaşı Arslan dürüst adam. Lord Vuk değil. İkisi de aynı surun arkasında.']
  },
  {
    id: 'pavle', name: 'Pavle', title: 'Dilenci', role: 'beggar', faction: 'turkbel', sex: 'm', static: true, sitting: true,
    home: [-8, -100], work: [-8, -100], evening: [-8, -100], sleepAt: [-8, -100], schedule: 'beggar',
    outfit: { ...male, skin: 0xa87a58, hair: 0x5a4a3a, beard: true, hairStyle: 'messy', tunic: 0x5a5040, trousers: 0x3a3428, hood: true, hoodColor: 0x4a4030, boots: 0x2a2018, scale: 0.93 },
    greet: ['Bir akçe, bir dua, bir yudum. Hangisini verirsen ver.', 'Zenginler surun içinde, açlar surun dışında. Ben ikisinin arasında oturuyorum.'],
    rumor: ['Katip evinin arka penceresi kilitsiz. Ama köpek var. Ya da vardı; dün gece sustu.', 'Asiler gelirse kapıyı ben açarım. Ama önce bir akçe.']
  },
  {
    id: 'zeynep', name: 'Zeynep', title: 'Şehirli', role: 'villager', faction: 'turkbel', sex: 'f',
    home: [-38, -130], work: [-12, -108], evening: [-26, -102], sleepAt: [-38, -130], schedule: 'villager',
    outfit: { ...female, skin: 0xc08f6a, hair: 0x3a2414, hairStyle: 'long', tunic: 0x4a5a6a, trousers: 0x3a3030, apron: 0xc0b090, boots: 0x2e2016, scale: 0.95 },
    greet: ['Pazar kalabalık ama kimsenin kesesi dolu değil. Tuhaf bir kış olacak.', 'Kocam surda nöbette. Ben de her gün dua ediyorum, her akşam küfrediyorum.'],
    rumor: ['Kuzgun’un adamları ormanda aç. Şehirde de aç var. İki taraf da aynı sofraya otursa savaş olmaz.', 'Vergi defteri kilisede saklanıyor diyorlar. Yalan. Katip’in sandığında.']
  },
  {
    id: 'omar', name: 'Omar', title: 'Şehirli', role: 'villager', faction: 'turkbel', sex: 'm',
    home: [18, -150], work: [2, -112], evening: [-26, -102], sleepAt: [18, -150], schedule: 'villager',
    outfit: { ...male, skin: 0xa87a58, hair: 0x3a2a1a, beard: true, tunic: 0x5a4a3a, trousers: 0x3a3028, boots: 0x2e2016, scale: 0.98 },
    greet: ['Surun üstünde nöbet tutuyorum. Aşağıda pazar, yukarıda rüzgâr. İkisi de yorucu.', 'Bir gün bu şehir düşerse, ben ilk kaçan olmam. Ama son da olmam.'],
    rumor: ['Asilerin kampında bir defter olduğu söyleniyor. Defter, kılıçtan tehlikeli.', 'Yüzbaşı Arslan adamlarını iki katına çıkardı. Demek ki bir şey biliyor.']
  },
  {
    id: 'yelena', name: 'Yelena', title: 'Şehirli', role: 'villager', faction: 'turkbel', sex: 'f',
    home: [-46, -106], work: [-6, -126], evening: [-26, -102], sleepAt: [-46, -106], schedule: 'villager',
    outfit: { ...female, skin: 0xb08260, hair: 0x2e2118, hairStyle: 'long', tunic: 0x6a5a4a, trousers: 0x3a3030, apron: 0xc0b090, boots: 0x2e2016, scale: 0.93 },
    greet: ['Kuyrukta bekliyorum. Ekmek için. Savaş için değil.', 'Bu şehirde üç şey var: çamur, vergi, dedikodu. Hangisini istersin?'],
    rumor: ['Kalenin mutfağından her gece bir sepet yemek çıkıyor. Kime gidiyor, bilmem.', 'Asiler gelirse sur kapısını içeriden açacak biri var. Kim olduğunu söylemem.']
  },
  {
    id: 'boris', name: 'Boris', title: 'Sarhoş', role: 'drunk', faction: 'turkbel', sex: 'm', static: true,
    home: [-30, -100], work: [-30, -100], evening: [-26, -102], sleepAt: [-30, -100], schedule: 'drunk',
    outfit: { ...male, skin: 0xa87a58, hair: 0x5a4a3a, beard: true, tunic: 0x5a4a3a, trousers: 0x3a3028, boots: 0x2e2016, scale: 0.97 },
    greet: ['Şşşt. Sen... sen de mi vergi memuru? Hayır? İyi. O zaman bir yudum.', 'Bu şehirde herkes birbirini soyar. Ben sadece şarabı soyarım.'],
    rumor: ['Kuzgun’un defteri... defteri... ha, defter yok. Kafa yok. Şarap var.', 'Lord Vuk’un kızı... yok, oğlu... yok. Boş ver.']
  },
  {
    id: 'nikola', name: 'Nikola', title: 'Şehir Muhafızı', role: 'guard', faction: 'turkbel', sex: 'm', patrol: [[0, -80], [0, -104], [8, -118], [0, -140], [0, -80]], schedule: 'guard',
    home: [0, -150], work: [0, -80], evening: [0, -80], sleepAt: [0, -150],
    outfit: { ...male, skin: 0xa97652, hair: 0x2a1c12, beard: true, tunic: 0x3a3a42, trousers: 0x2e2a24, armor: 'mail', helmet: 'nasal', boots: 0x2a2018, weapon: 'spear', shield: true, shieldColor: 0x2e3f5a, scale: 1.03 },
    greet: ['Şehirde suç işlersen ben bulurum. Kaçarsan daha çok ararım.', 'Kapıdan içeri giren herkesi görürüm. Çıkanı da.'],
    rumor: ['Batı ormanında duman var. Asiler yemek pişiriyor. Ya da bir şey yakıyorlar.', 'Lord Vuk son günlerde kimseyle konuşmuyor. Korku mu, plan mı, bilmem.']
  },
  {
    id: 'marko', name: 'Marko', title: 'Kapı Muhafızı', role: 'guard', faction: 'turkbel', sex: 'm', static: true,
    home: [0, -68], work: [3, -70], evening: [3, -70], sleepAt: [0, -68], schedule: 'guard',
    outfit: { ...male, skin: 0xa87a58, hair: 0x3a2a1a, beard: true, tunic: 0x3a3a42, trousers: 0x2e2a24, armor: 'mail', helmet: 'kettle', boots: 0x2a2018, weapon: 'spear', shield: true, shieldColor: 0x2e3f5a, scale: 1.02 },
    greet: ['Kapıda nöbet. İçeri gir, çık, ama kavga etme. Temizlik severim.', 'Şehirde suç varsa yüzbaşıya söyle. Ben kapıyı tutarım.'],
    rumor: ['Asilerin elinde bir defter olduğu söyleniyor. Doğruysa Lord Vuk bu gece uyuyamaz.', 'Yolda haydutlar var. Gece yolculuğu yapma.']
  },
  {
    id: 'rade', name: 'Rade', title: 'Haydut', role: 'bandit', faction: 'bandit', sex: 'm', static: true,
    home: [98, -12], work: [98, -10], evening: [99, -5], sleepAt: [98, -12], schedule: 'bandit',
    outfit: { ...male, skin: 0xa87a58, hair: 0x2a1c12, beard: true, hairStyle: 'messy', tunic: 0x4a3a2a, trousers: 0x3a3024, armor: 'leather', hood: true, hoodColor: 0x3a2a24, boots: 0x2a2018, weapon: 'axe', scale: 1.0 },
    greet: ['Keseni ya da kelleni. Seç.', 'Bu nehir bizim. Geçmek istiyorsan vergi öde.']
  },
  {
    id: 'rade2', name: 'Gavril', title: 'Haydut', role: 'bandit', faction: 'bandit', sex: 'm', static: true,
    home: [102, -8], work: [102, -8], evening: [99, -5], sleepAt: [102, -8], schedule: 'bandit',
    outfit: { ...male, skin: 0xa97652, hair: 0x3a2a1a, beard: true, tunic: 0x3a3a2a, trousers: 0x2a2620, armor: 'leather', hood: true, hoodColor: 0x2e2a24, boots: 0x241c14, weapon: 'sword', scale: 1.01 },
    greet: ['Burada kimse seni beklemiyordu. Şimdi bekliyoruz.', 'Defter mi? Sandıkta. Anahtar yok. Kilit var. Sen çöz.']
  },
  {
    id: 'rade3', name: 'Vuk', title: 'Haydut', role: 'bandit', faction: 'bandit', sex: 'm', static: true,
    home: [95, -6], work: [95, -6], evening: [99, -5], sleepAt: [95, -6], schedule: 'bandit',
    outfit: { ...male, skin: 0xb08260, hair: 0x2a1c12, tunic: 0x4a3020, trousers: 0x2e2a24, armor: 'leather', helmet: 'kettle', boots: 0x2a2018, weapon: 'mace', scale: 1.02 },
    greet: ['Ne bakıyorsun? Burada güzel manzara yok.', 'Geç kaldın. Biz zaten zenginleri soyuyoruz.']
  }
];

export const ANIMALS = [
  { type: 'sheep', name: 'Koyun', x: 21, z: 34, roam: 5, quest: 'lost_sheep' },
  { type: 'sheep', name: 'Koyun', x: 19, z: 36, roam: 5 },
  { type: 'sheep', name: 'Koyun', x: 23, z: 37, roam: 5 },
  { type: 'sheep', name: 'Koyun', x: 17, z: 33, roam: 4 },
  { type: 'sheep', name: 'Koyun', x: 22, z: 31, roam: 4 },
  { type: 'chicken', name: 'Tavuk', x: -19, z: 10, roam: 3 },
  { type: 'chicken', name: 'Tavuk', x: -17, z: 12, roam: 3 },
  { type: 'chicken', name: 'Tavuk', x: -21, z: 12, roam: 2 },
  { type: 'chicken', name: 'Tavuk', x: -20, z: 9, roam: 2 },
  { type: 'dog', name: 'Köpek', x: -10, z: 8, roam: 6 },
  { type: 'deer', name: 'Geyik', x: -92, z: 54, roam: 12 },
  { type: 'deer', name: 'Geyik', x: -118, z: -64, roam: 14 },
  { type: 'deer', name: 'Geyik', x: 126, z: -52, roam: 12 },
  { type: 'deer', name: 'Geyik', x: 74, z: 84, roam: 12 },
  { type: 'rabbit', name: 'Tavşan', x: -42, z: 52, roam: 5 },
  { type: 'rabbit', name: 'Tavşan', x: 44, z: 54, roam: 5 },
  { type: 'rabbit', name: 'Tavşan', x: 110, z: 18, roam: 5 }
];

export const SHOP_DISCOUNT = 0.92;

export function itemName(id) { return ITEMS[id]?.name || id; }
