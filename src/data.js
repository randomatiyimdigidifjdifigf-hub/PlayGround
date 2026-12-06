export const ITEMS = {
  eski_pala: {
    name: 'Eski Pala', type: 'weapon', icon: 'sword', weight: 2.1, value: 38,
    damage: 22, durability: 78, desc: 'Babasından kalan, ağzı birkaç kez bilenmiş ağır bir pala. Sapı ter ve kömür kokuyor.'
  },
  demir_kilic: {
    name: 'Demir Kılıç', type: 'weapon', icon: 'sword', weight: 2.6, value: 120,
    damage: 31, durability: 100, desc: 'Demirhisar ustalarının dövdüğü dengeli bir kılıç. İyi bakılırsa uzun yıllar taşınır.'
  },
  avci_bicagi: {
    name: 'Avcı Bıçağı', type: 'weapon', icon: 'dagger', weight: 0.9, value: 26,
    damage: 14, durability: 65, desc: 'Kısa, eğri ve sessiz. Deri yüzmek için de, boğaz kesmek için de kullanılır.'
  },
  savas_baltasi: {
    name: 'Savaş Baltası', type: 'weapon', icon: 'axe', weight: 3.8, value: 85,
    damage: 36, durability: 72, desc: 'Kara Pençe’nin baltası. Ağır, kaba ve acımasız.'
  },
  yolcu_yayi: {
    name: 'Yolcu Yayı', type: 'bow', icon: 'bow', weight: 1.1, value: 60,
    damage: 18, durability: 85, desc: 'Kısa menzilli, esnek bir av yayı. Islak havada teli gevşer.'
  },
  ok: {
    name: 'Ok', type: 'ammo', icon: 'arrow', weight: 0.05, value: 2, desc: 'Ucu demir, tüyü kaz kanadından.'
  },
  yolcu_yelegi: {
    name: 'Yolcu Yeleği', type: 'armor', icon: 'armor', weight: 4.2, value: 45,
    defense: 7, durability: 68, desc: 'Kalın keçe ve deriyle takviye edilmiş yelek. Kesilmeyi yavaşlatır, durdurmaz.'
  },
  deri_zirh: {
    name: 'Deri Zırh', type: 'armor', icon: 'armor', weight: 7.4, value: 130,
    defense: 14, durability: 88, desc: 'Kaynatılmış deri plakalar. Omuzları ve kaburgaları sarar.'
  },
  zincir_zirh: {
    name: 'Zincir Zırh', type: 'armor', icon: 'armor', weight: 12.5, value: 320,
    defense: 25, durability: 100, desc: 'Binlerce halka, onlarca saatlik iş. Ağır ama hayat kurtarır.'
  },
  ekmek: {
    name: 'Kara Ekmek', type: 'food', icon: 'bread', weight: 0.3, value: 2, heal: 10,
    desc: 'Sert, tuzlu ve bir günlük. Açlığı bastırır.'
  },
  peynir: {
    name: 'Koyun Peyniri', type: 'food', icon: 'cheese', weight: 0.35, value: 4, heal: 16,
    desc: 'Tuzlu, yağlı, keskin kokulu. Han sofralarının vazgeçilmezi.'
  },
  elma: {
    name: 'Elma', type: 'food', icon: 'apple', weight: 0.2, value: 1, heal: 6,
    desc: 'Cebinde taşınacak kadar küçük, susuzluğu da alır.'
  },
  corba: {
    name: 'Sıcak Çorba', type: 'food', icon: 'bowl', weight: 0.5, value: 5, heal: 28,
    desc: 'Ala Geyik’in mercimek çorbası. İçeni bir süre ayakta tutar.'
  },
  bira: {
    name: 'Arpa Birası', type: 'food', icon: 'mug', weight: 0.6, value: 3, heal: 8,
    desc: 'Ilık, bulutlu ve hafif ekşi. Cesaret verir, isabet vermez.'
  },
  sargi_bezi: {
    name: 'Sargı Bezi', type: 'potion', icon: 'bandage', weight: 0.2, value: 8, heal: 32,
    desc: 'Temiz keten şeritler. Kanamayı durdurur, yarayı kapatır.'
  },
  merhem: {
    name: 'Şifalı Merhem', type: 'potion', icon: 'potion', weight: 0.25, value: 18, heal: 55,
    desc: 'Nurbanu’nun balmumu, adaçayı ve kırlangıç otu karışımı. Yanar, sonra iyileştirir.'
  },
  mesale: {
    name: 'Meşale', type: 'misc', icon: 'torch', weight: 1.0, value: 4,
    desc: 'Katranlı bez sarılı bir çubuk. Gece yolculuklarının tek dostu.'
  },
  maymuncuk: {
    name: 'Maymuncuk', type: 'misc', icon: 'lockpick', weight: 0.1, value: 12,
    desc: 'Eğilmiş iki ince demir. Kilitlerin sırrını çözer, sabrı da sınar.'
  },
  adacayi: {
    name: 'Adaçayı', type: 'material', icon: 'herb', weight: 0.1, value: 3,
    desc: 'Gölgeli yamaçlarda yetişen, acı ve keskin kokulu bir şifa otu.'
  },
  geyik_eti: {
    name: 'Geyik Eti', type: 'material', icon: 'meat', weight: 1.2, value: 7,
    desc: 'Taze av eti. İyi pişirilirse kışı çıkarır.'
  },
  kurt_postu: {
    name: 'Geyik Postu', type: 'material', icon: 'pelt', weight: 1.4, value: 15,
    desc: 'Kalın, kahverengi post. Kışlık yelek ya da yatak olur.'
  },
  gumus_yuzuk: {
    name: 'Gümüş Yüzük', type: 'valuable', icon: 'ring', weight: 0.05, value: 40,
    desc: 'İç yüzüğünde silinmiş bir isim var. Kimin boynuna takıldığını artık kimse hatırlamıyor.'
  },
  altin_kupa: {
    name: 'Altın Kupa', type: 'valuable', icon: 'cup', weight: 0.4, value: 90,
    desc: 'Ağır, gösterişli ve çalıntı olduğu her halinden belli.'
  },
  babasinin_cekici: {
    name: 'Yusuf’un Çekici', type: 'quest', icon: 'hammer', weight: 3.0, value: 0,
    desc: 'Sapına Bilal’in çocukluk işareti kazınmış. Demirci Yusuf’un son çekici.'
  },
  hasan_mektubu: {
    name: 'Hasan Ağa’nın Mektubu', type: 'quest', icon: 'letter', weight: 0.05, value: 0,
    desc: 'Mumla mühürlenmiş, kibirli bir el yazısıyla dolu mektup. Kara Pençe’ye ödeme emri veriyor.'
  },
  elif_mendili: {
    name: 'Elif’in Mendili', type: 'quest', icon: 'cloth', weight: 0.05, value: 0,
    desc: 'Köşesine kırmızı iplikle E harfi işlenmiş ince bir mendil.'
  },
  balaban_kilici: {
    name: 'Balaban’ın Kılıcı', type: 'quest', icon: 'sword', weight: 2.4, value: 0,
    desc: 'Kabzasında yıpranmış bir aslan başı var. Şövalyenin gençlik gururu.'
  }
}

export const QUESTS = {
  kuller: {
    title: 'Karaağaç’ın Külleri',
    giver: 'Aysel',
    stages: [
      { obj: 'Annen Aysel ile konuş.', hint: 'Karaağaç Köyü’ndeki evinde.' },
      { obj: 'Demirci ocağındaki kül yığınını incele.', hint: 'Köyün batısındaki harabe dükkân.' },
      { obj: 'Kanlı bezi Şifacı Nurbanu’ya göster.', hint: 'Şifacı kulübesi, köyün kuzeybatısı.' },
      { obj: 'Handa Süleyman’a Kara Pençe’yi sor.', hint: 'Ala Geyik Hanı, köy meydanının güneyi.' },
      { obj: 'Karaçam Ormanı’ndaki kampı bul ve Doğan’ı öldür.', hint: 'Köyden orman yolunu takip et.' },
      { obj: 'Yusuf’un çekicini ve mektubu Muhtar Bekir’e götür.', hint: 'Muhtarın evi, köy meydanının kuzeyi.' },
      { obj: 'Hasan Ağa’yı Demirhisar’da bul ve yüzleş.', hint: 'Pazar yerinde ya da kalede.' },
      { obj: 'Lord Orhan’a mektubu sun.', hint: 'Demirhisar Kalesi’nin avlusu.' }
    ]
  },
  elif: {
    title: 'Kayıp Kuzu',
    giver: 'İsmail',
    stages: [
      { obj: 'Çiftçi İsmail ile konuş.', hint: 'Hayat Çiftliği, köyün güneyindeki buğday tarlaları.' },
      { obj: 'Elif’i Kara Pençe Kampı’nda bul.', hint: 'Ormanın derinliklerindeki kamp.' },
      { obj: 'Elif’i babasına götür.', hint: 'Hayat Çiftliği.' }
    ]
  },
  otlar: {
    title: 'Şifacının Bahçesi',
    giver: 'Nurbanu',
    stages: [
      { obj: 'Şifacı Nurbanu için 3 adaçayı topla.', hint: 'Göl ve orman kıyısındaki yamaçlar.' },
      { obj: 'Otları Nurbanu’ya götür.', hint: 'Şifacı kulübesi.' }
    ]
  },
  balaban: {
    title: 'Sarhoş Şövalye',
    giver: 'Balaban',
    stages: [
      { obj: 'Şövalye Balaban ile konuş.', hint: 'Ala Geyik Hanı’nın önündeki masa.' },
      { obj: 'Balaban’ın kılıcını bul.', hint: 'Köy meydanındaki dilenci Kemal’e sor.' },
      { obj: 'Kılıcı Balaban’a geri ver.', hint: 'Ala Geyik Hanı.' }
    ]
  },
  av: {
    title: 'Avcının Karnı',
    giver: 'Ozan',
    stages: [
      { obj: 'Avcı Ozan ile konuş.', hint: 'Karaçam Ormanı’nın kıyısı.' },
      { obj: 'Ozan için 2 geyik eti getir.', hint: 'Ormanda geyik avla.' },
      { obj: 'Eti Ozan’a götür.', hint: 'Orman kıyısı.' }
    ]
  }
}

const defaultSchedule = [
  { from: 0, to: 6.5, at: 'home' },
  { from: 6.5, to: 12, at: 'work' },
  { from: 12, to: 13, at: 'home' },
  { from: 13, to: 18.5, at: 'work' },
  { from: 18.5, to: 22, at: 'evening' },
  { from: 22, to: 24, at: 'home' }
]

export const NPCS = [
  {
    id: 'aysel', name: 'Aysel', title: 'Bilal’in Annesi', faction: 'village',
    style: { gender: 'f', age: 'old', hair: 'grey', dress: 0x6a5a43, apron: 0xd8cbb1, scarf: 0x8a3f38, build: 0.94 },
    home: [-62, 61], work: [-59, 49], evening: [-62, 61], schedule: defaultSchedule, speed: 0.8
  },
  {
    id: 'bekir', name: 'Muhtar Bekir', title: 'Karaağaç Muhtarı', faction: 'village',
    style: { gender: 'm', age: 'old', hair: 'grey', beard: 'full', coat: 0x39462e, hat: 'fur', build: 1.02 },
    home: [-44, 59], work: [-52, 40], evening: [-46, 36], schedule: defaultSchedule, speed: 0.85
  },
  {
    id: 'suleyman', name: 'Süleyman', title: 'Ala Geyik’in Sahibi', faction: 'village',
    style: { gender: 'm', age: 'mid', hair: 'bald', beard: 'mustache', apron: 0x8f7c5b, tunic: 0x5b3a2a, build: 1.12, belly: true },
    home: [-46, 36], work: [-43, 37], evening: [-43, 37], schedule: defaultSchedule, speed: 0.7
  },
  {
    id: 'nurbanu', name: 'Nurbanu', title: 'Şifacı', faction: 'village',
    style: { gender: 'f', age: 'mid', hair: 'dark', dress: 0x3f5540, shawl: 0x7c6a4a, build: 0.95 },
    home: [-80, 58], work: [-77, 60], evening: [-80, 58], schedule: defaultSchedule, speed: 0.85
  },
  {
    id: 'kerim', name: 'Kerim', title: 'Demirci Çırağı', faction: 'village',
    style: { gender: 'm', age: 'young', hair: 'dark', tunic: 0x4a3a2c, apron: 0x2c241d, soot: true, build: 0.98 },
    home: [-71, 41], work: [-69, 41], evening: [-47, 36], schedule: defaultSchedule, speed: 0.95
  },
  {
    id: 'peder', name: 'Peder Anton', title: 'Köy Papazı', faction: 'clergy',
    style: { gender: 'm', age: 'old', hair: 'grey', robe: 0x2d2a26, cross: true, build: 0.98 },
    home: [-67, 74], work: [-67, 74], evening: [-67, 74], schedule: defaultSchedule, speed: 0.7
  },
  {
    id: 'cem', name: 'Cem', title: 'Seyis Çırağı', faction: 'village',
    style: { gender: 'm', age: 'young', hair: 'blond', tunic: 0x6b5c3a, cap: 0x5a3d2c, build: 0.9 },
    home: [-35, 45], work: [-33, 44], evening: [-46, 36], schedule: defaultSchedule, speed: 1.05
  },
  {
    id: 'kemal', name: 'Kemal', title: 'Dilenci', faction: 'village',
    style: { gender: 'm', age: 'mid', hair: 'dark', beard: 'scruffy', tunic: 0x4b4436, hood: 0x5b5140, build: 0.9, dirt: true },
    home: [-59, 49], work: [-59, 49], evening: [-48, 34], schedule: defaultSchedule, speed: 0.6
  },
  {
    id: 'balaban', name: 'Balaban', title: 'Sarhoş Şövalye', faction: 'village',
    style: { gender: 'm', age: 'mid', hair: 'brown', beard: 'mustache', armor: 'rusty', tabard: 0x6f2a2a, build: 1.06 },
    home: [-49, 34], work: [-49, 34], evening: [-49, 34], schedule: defaultSchedule, speed: 0.5
  },
  {
    id: 'lutfi', name: 'Lutfi', title: 'Hancı Ozanı', faction: 'village',
    style: { gender: 'm', age: 'young', hair: 'brown', tunic: 0x7b5b35, cap: 0x3d5a6b, lute: true, build: 0.94 },
    home: [-43, 35], work: [-43, 35], evening: [-43, 35], schedule: defaultSchedule, speed: 0.7
  },
  {
    id: 'hatice', name: 'Hatice', title: 'Köylü', faction: 'village',
    style: { gender: 'f', age: 'mid', hair: 'brown', dress: 0x6d4b3a, scarf: 0x9b8a67, build: 0.96 },
    home: [-56, 48], work: [-54, 46], evening: [-49, 38], schedule: defaultSchedule, speed: 0.8
  },
  {
    id: 'osman', name: 'Osman', title: 'Köylü', faction: 'village',
    style: { gender: 'm', age: 'mid', hair: 'dark', beard: 'full', tunic: 0x5b5236, hat: 'straw', build: 1.0 },
    home: [-63, 48], work: [-61, 44], evening: [-46, 35], schedule: defaultSchedule, speed: 0.9
  },
  {
    id: 'zeynep', name: 'Zeynep', title: 'Kuyu Başı', faction: 'village',
    style: { gender: 'f', age: 'young', hair: 'dark', dress: 0x5c4a63, scarf: 0x7b2f38, build: 0.92 },
    home: [-56, 47], work: [-57, 44], evening: [-52, 38], schedule: defaultSchedule, speed: 0.9
  },
  {
    id: 'veli', name: 'Veli', title: 'Köylü', faction: 'village',
    style: { gender: 'm', age: 'old', hair: 'grey', beard: 'scruffy', tunic: 0x46503c, hat: 'straw', build: 0.97 },
    home: [-52, 49], work: [-53, 45], evening: [-46, 36], schedule: defaultSchedule, speed: 0.65
  },
  {
    id: 'ismail', name: 'İsmail', title: 'Çiftçi', faction: 'village',
    style: { gender: 'm', age: 'mid', hair: 'brown', beard: 'full', tunic: 0x6b5b3a, hat: 'straw', build: 1.0 },
    home: [-21, 126], work: [-30, 101], evening: [-22, 126], schedule: defaultSchedule, speed: 0.85
  },
  {
    id: 'ozan', name: 'Ozan', title: 'Avcı', faction: 'village',
    style: { gender: 'm', age: 'mid', hair: 'dark', beard: 'mustache', tunic: 0x3e4b34, cloak: 0x4b3b2a, bow: true, build: 1.0 },
    home: [-90, 18], work: [-100, 10], evening: [-90, 18], schedule: defaultSchedule, speed: 0.95
  },
  {
    id: 'tomas', name: 'Tomas', title: 'Pazar Tüccarı', faction: 'city',
    style: { gender: 'm', age: 'mid', hair: 'brown', beard: 'mustache', coat: 0x3a4c66, cap: 0x5d3a2c, purse: true, build: 1.0 },
    home: [88, -70], work: [86, -69], evening: [88, -70], schedule: defaultSchedule, speed: 0.8
  },
  {
    id: 'hasan', name: 'Hasan Ağa', title: 'Şehir Meclisi Üyesi', faction: 'city',
    style: { gender: 'm', age: 'mid', hair: 'dark', beard: 'goatee', coat: 0x2f2a3a, fur: true, chain: true, hat: 'noble', build: 1.04 },
    home: [100, -76], work: [100, -76], evening: [112, -99], schedule: defaultSchedule, speed: 0.75
  },
  {
    id: 'orhan', name: 'Lord Orhan', title: 'Demirhisar Beyi', faction: 'city',
    style: { gender: 'm', age: 'old', hair: 'grey', beard: 'goatee', coat: 0x4a2b2b, fur: true, chain: true, hat: 'noble', build: 1.02 },
    home: [114, -96], work: [114, -96], evening: [114, -96], schedule: defaultSchedule, speed: 0.6
  },
  {
    id: 'bahadir', name: 'Bahadır', title: 'Kapı Muhafızı', faction: 'guard',
    style: { gender: 'm', age: 'mid', hair: 'dark', beard: 'full', armor: 'guard', tabard: 0x2f4a6b, helmet: 'kettle', shield: true, sword: true, build: 1.08 },
    home: [95, -24], work: [95, -24], evening: [95, -24], patrol: [[95, -24], [89, -31], [95, -34], [101, -31]], speed: 0.8
  },
  {
    id: 'guard1', name: 'Muhafız', title: 'Demirhisar Muhafızı', faction: 'guard',
    style: { gender: 'm', age: 'young', hair: 'brown', armor: 'guard', tabard: 0x2f4a6b, helmet: 'kettle', spear: true, build: 1.02 },
    home: [91, -33], work: [91, -33], evening: [91, -33], patrol: [[91, -33], [91, -48], [88, -60], [91, -48]], speed: 0.75
  },
  {
    id: 'guard2', name: 'Muhafız', title: 'Demirhisar Muhafızı', faction: 'guard',
    style: { gender: 'm', age: 'mid', hair: 'dark', armor: 'guard', tabard: 0x2f4a6b, helmet: 'kettle', shield: true, sword: true, build: 1.03 },
    home: [99, -33], work: [99, -33], evening: [99, -33], patrol: [[99, -33], [99, -50], [102, -65], [99, -50]], speed: 0.75
  },
  {
    id: 'guard3', name: 'Muhafız', title: 'Kale Muhafızı', faction: 'guard',
    style: { gender: 'm', age: 'mid', hair: 'brown', armor: 'guard', tabard: 0x2f4a6b, helmet: 'kettle', spear: true, build: 1.05 },
    home: [108, -94], work: [108, -94], evening: [108, -94], patrol: [[108, -94], [116, -88], [126, -94], [116, -88]], speed: 0.75
  },
  {
    id: 'elif', name: 'Elif', title: 'Kayıp Kız', faction: 'village',
    style: { gender: 'f', age: 'young', hair: 'brown', dress: 0x6a5a70, scarf: 0x8a3f38, build: 0.84 },
    home: [-143.5, -79.5], work: [-143.5, -79.5], evening: [-143.5, -79.5], schedule: [], speed: 0.8, captive: true
  },
  {
    id: 'dogan', name: 'Doğan', title: 'Kara Pençe Reisi', faction: 'bandit',
    style: { gender: 'm', age: 'mid', hair: 'dark', beard: 'full', armor: 'bandit', fur: true, axe: true, scar: true, build: 1.16 },
    home: [-135, -86], enemy: true, health: 180, damage: 18, speed: 1.35, aggro: 17
  },
  {
    id: 'bandit1', name: 'Kara Pençe', title: 'Haydut', faction: 'bandit',
    style: { gender: 'm', age: 'mid', hair: 'dark', beard: 'scruffy', armor: 'bandit', axe: true, build: 1.0 },
    home: [-129, -80], enemy: true, health: 62, damage: 10, speed: 1.2, aggro: 15
  },
  {
    id: 'bandit2', name: 'Kara Pençe', title: 'Haydut', faction: 'bandit',
    style: { gender: 'm', age: 'young', hair: 'brown', armor: 'bandit', sword: true, build: 0.96 },
    home: [-141, -90], enemy: true, health: 58, damage: 9, speed: 1.25, aggro: 15
  },
  {
    id: 'bandit3', name: 'Kara Pençe', title: 'Haydut', faction: 'bandit',
    style: { gender: 'm', age: 'mid', hair: 'dark', beard: 'mustache', armor: 'bandit', spear: true, build: 1.03 },
    home: [-132, -96], enemy: true, health: 60, damage: 10, speed: 1.15, aggro: 15
  },
  {
    id: 'bandit4', name: 'Kara Pençe', title: 'Haydut', faction: 'bandit',
    style: { gender: 'm', age: 'young', hair: 'blond', armor: 'bandit', bow: true, build: 0.94 },
    home: [-142, -80], enemy: true, health: 50, damage: 8, speed: 1.1, aggro: 20, archer: true
  },
  {
    id: 'bandit5', name: 'Kara Pençe', title: 'Haydut', faction: 'bandit',
    style: { gender: 'm', age: 'mid', hair: 'dark', armor: 'bandit', axe: true, build: 1.0 },
    home: [-126, -92], enemy: true, health: 64, damage: 11, speed: 1.2, aggro: 15
  }
]

export const HORSE_DEF = {
  id: 'karabatak', name: 'Karabatak', title: 'Kestane At', faction: 'village',
  home: [-37, 46], speed: 6.4
}
