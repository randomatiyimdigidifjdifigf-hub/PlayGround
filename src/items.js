export const ITEMS = {
  hammer: { name: 'Demirci Çekici', type: 'weapon', icon: '⚒', weight: 2.4, value: 22, damage: 27, reach: 2.15, speed: 0.95, stamina: 13, kind: 'blunt', desc: 'Veysel Kalfa’nın ocağından. Ağır başı, kısa sapı; yakın mesafede acımasız.' },
  mace: { name: 'Dişli Topuz', type: 'weapon', icon: '⚒', weight: 3.8, value: 74, damage: 38, reach: 2.25, speed: 1.22, stamina: 20, kind: 'blunt', desc: 'Zırhı ezmek için yapılmış. Savururken omzunun ağırlığını hissettirir.' },
  warhammer: { name: 'Savaş Çekici', type: 'weapon', icon: '⚒', weight: 4.1, value: 86, damage: 41, reach: 2.3, speed: 1.3, stamina: 22, kind: 'blunt', desc: 'Bir ucu tokmak, öteki ucu sivri. Kalkanları kırar, kaburgaları unutmaz.' },
  poleaxe: { name: 'Kunduz Gagası', type: 'weapon', icon: '⚔', weight: 5.2, value: 128, damage: 44, reach: 3.25, speed: 1.45, stamina: 24, kind: 'polearm', desc: 'Uzun saplı, çekiçli ve gagalı. Zırhlıya karşı mesafeyi korur; dar sokakta zahmetlidir.' },
  spear: { name: 'Avcı Mızrağı', type: 'weapon', icon: '↟', weight: 3.3, value: 58, damage: 32, reach: 3.6, speed: 1.05, stamina: 15, kind: 'polearm', desc: 'Mesafe senin kalkanındır. Duvara sıkışırsan sadece bir sopa kalır.' },
  sword: { name: 'Kısa Kılıç', type: 'weapon', icon: '†', weight: 1.6, value: 96, damage: 31, reach: 2.3, speed: 0.82, stamina: 11, kind: 'blade', desc: 'Sade, dengeli, keskin. Asilzadelerin değil, hayatta kalanların silahı.' },
  dagger: { name: 'Avcı Hançeri', type: 'weapon', icon: '⌁', weight: 0.5, value: 24, damage: 17, reach: 1.35, speed: 0.55, stamina: 7, kind: 'blade', desc: 'Sessiz işler ve son çareler için. Kabzası deriyle sarılı.' },
  prybar: { name: 'Demir Levye', type: 'weapon', icon: '⌇', weight: 2.1, value: 18, damage: 22, reach: 1.9, speed: 1.0, stamina: 12, kind: 'blunt', desc: 'Kapı açar, kafatası çatlatır. Çift işlevli, kirli bir alet.' },
  bow: { name: 'Avcı Yayı', type: 'weapon', icon: '➶', weight: 1.2, value: 82, damage: 36, reach: 40, speed: 1.0, stamina: 16, kind: 'bow', ranged: true, desc: 'Islak havada teli gevşer. Nefesini tut, oku bırak, sonra dua et.' },
  crossbow: { name: 'Ağır Arbelet', type: 'weapon', icon: '⌖', weight: 4.6, value: 142, damage: 58, reach: 55, speed: 2.8, stamina: 20, kind: 'crossbow', ranged: true, desc: 'Yavaş kurulur, ama zırhın sözünü dinlemez. Kolu çevirirken gözünü ayırma.' },
  buckler: { name: 'Çizik Kalkan', type: 'secondary', icon: '◘', weight: 3.0, value: 46, armor: 12, block: 0.55, desc: 'Ahşap, deri ve demir. Üstündeki her çizik bir başka hikâye.' },
  shield: { name: 'Uzun Kalkan', type: 'secondary', icon: '▣', weight: 5.5, value: 88, armor: 20, block: 0.68, desc: 'Surlarda işe yarar; sokakta omzunu yorar.' },
  tunic: { name: 'Yıpranmış Tunik', type: 'armor', icon: '♜', weight: 1.0, value: 8, armor: 2, desc: 'Bilal’in üstündeki kaba dokuma. Kan ve çamur izleri yıkanınca çıkar.' },
  gambeson: { name: 'Kapitone Ceket', type: 'armor', icon: '▤', weight: 4.2, value: 64, armor: 11, desc: 'Kat kat keten ve dolgu. Kesiciyi yavaşlatır, darbeyi dağıtır.' },
  chain: { name: 'Paslı Zincir Zırh', type: 'armor', icon: '▦', weight: 9.5, value: 155, armor: 24, desc: 'Her halkası başka bir elin emeği. Ağırdır, ama seni yaşatır.' },
  brigandine: { name: 'Perçinli Zırh', type: 'armor', icon: '▩', weight: 12.0, value: 240, armor: 33, desc: 'Kumaşın altında demir plakalar. Şehir muhafızlarının gururu.' },
  bracers: { name: 'Deri Bileklikler', type: 'hands', icon: '⌘', weight: 0.8, value: 14, armor: 2, desc: 'Kayışları eski, ama bileğini korur.' },
  gloves: { name: 'Demir Eldivenler', type: 'hands', icon: '✦', weight: 1.8, value: 52, armor: 6, desc: 'Soğuk demir. Parmaklarını hissetmesen de vuruşu hissedersin.' },
  bread: { name: 'Kara Ekmek', type: 'use', icon: '◍', weight: 0.4, value: 2, heal: 12, stamina: 18, desc: 'Sert, tuzlu, biraz bayat. Açlık en iyi baharattır.' },
  meat: { name: 'Kurutulmuş Et', type: 'use', icon: '◒', weight: 0.5, value: 5, heal: 20, stamina: 12, desc: 'Avcıların yol azığı. Dişlerini zorlar, karnını doyurur.' },
  bandage: { name: 'Keten Sargı', type: 'use', icon: '✚', weight: 0.2, value: 6, heal: 16, bleed: true, desc: 'Kanı durdurur, yarayı kapatır. Temiz suyla birlikte daha iyi.' },
  torch: { name: 'Meşale', type: 'use', icon: '✦', weight: 0.9, value: 3, light: true, desc: 'Gece için. Ateş hem yol gösterir hem seni gösterir.' },
  lockpick: { name: 'Maymuncuk', type: 'use', icon: '⌇', weight: 0.1, value: 8, desc: 'İnce demir, sabırlı el. Kilitlerin sırrı değil, sahibinin uykusudur.' },
  stone: { name: 'Atıl Taş', type: 'use', icon: '●', weight: 0.3, value: 1, desc: 'Dikkat dağıtmak için. Ya da aptal bir kafaya.' },
  arrow: { name: 'Ok', type: 'ammo', icon: '↟', weight: 0.05, value: 1, desc: 'Tüylü, düzgün, ölümcül olabilir.' },
  bolt: { name: 'Arbelet Oku', type: 'ammo', icon: '↟', weight: 0.08, value: 2, desc: 'Kısa, kalın, zırh delici.' },
  apple: { name: 'Elma', type: 'use', icon: '◉', weight: 0.25, value: 1, heal: 7, stamina: 8, desc: 'Köy bahçelerinden. Çalınmış olabilir.' },
  wine: { name: 'Ekşi Şarap', type: 'use', icon: '◫', weight: 0.9, value: 4, heal: 8, stamina: 22, desc: 'Meyhanenin en ucuz şişesi. Cesaret verir, isabet vermez.' },
  pouch: { name: 'Mühürlü Kese', type: 'quest', icon: '✉', weight: 0.3, value: 0, desc: 'Kaya’nın mührünü taşıyan deri kese. İçinde katlanmış bir borç senedi var.' },
  ledger: { name: 'Kaya’nın Defteri', type: 'quest', icon: '▤', weight: 0.6, value: 0, desc: 'Borçlar, araziler, isimler. Mürekkep kurumuş, ama sırlar taze.' },
  vaultkey: { name: 'Mahzen Anahtarı', type: 'quest', icon: '⚿', weight: 0.2, value: 0, desc: 'Lonca mahzeninin ağır demir anahtarı. Dişleri kan lekeli.' },
  seal: { name: 'Kaya’nın Mührü', type: 'quest', icon: '◈', weight: 0.3, value: 0, desc: 'Sahte fermanları mühürleyen pirinç yüzük. İhanetin soğuk kanıtı.' },
  plans: { name: 'İhanet Planları', type: 'quest', icon: '✉', weight: 0.2, value: 0, desc: 'Kuşatma gecesi hangi kapının açılacağını gösteren çizimler.' },
  horseFeed: { name: 'At Yemi', type: 'use', icon: '≋', weight: 1.0, value: 3, desc: 'Yulaf ve kuru ot. Bir atı sakinleştirmenin en eski yolu.' },
  pelt: { name: 'Kürk', type: 'trade', icon: '◭', weight: 1.2, value: 14, desc: 'Avcıların para birimi. Şehirde daha çok eder.' },
  key: { name: 'Demir Anahtar', type: 'quest', icon: '⚿', weight: 0.1, value: 0, desc: 'Basit bir kapı anahtarı. Hangi kapı olduğunu zaman gösterecek.' },
  letter: { name: 'Katlanmış Mektup', type: 'quest', icon: '✉', weight: 0.1, value: 0, desc: 'Mumla kapatılmış. Mührü tanıdık.' }
};

let uid = 1;
export function makeItem(id, count = 1) {
  const d = ITEMS[id]; if (!d) return null;
  return { uid: 'i' + (uid++), id, count, condition: 100, stolen: false };
}
export function itemDef(it) { return ITEMS[it?.id] || null; }
export function itemName(it) { return itemDef(it)?.name || 'Bilinmeyen'; }
export function itemIcon(it) { return itemDef(it)?.icon || '?'; }
export function itemWeight(it) { const d = itemDef(it); return d ? d.weight * (it.count || 1) : 0; }
export function itemValue(it) { const d = itemDef(it); if (!d) return 0; return Math.max(1, Math.round(d.value * ((it.condition ?? 100) / 100))); }

export function totalWeight(inv) { return inv.reduce((s, it) => s + itemWeight(it), 0); }

export function addItem(inv, id, count = 1, opts = {}) {
  const d = ITEMS[id]; if (!d) return null;
  if (d.type === 'use' || d.type === 'ammo' || d.type === 'trade') {
    const ex = inv.find(i => i.id === id && !i.stolen);
    if (ex) { ex.count += count; return ex; }
  }
  const it = makeItem(id, count);
  Object.assign(it, opts);
  inv.push(it);
  return it;
}
export function removeItem(inv, uidOrId, count = 1) {
  const idx = inv.findIndex(i => i.uid === uidOrId || i.id === uidOrId);
  if (idx < 0) return false;
  const it = inv[idx];
  if (it.count > count) { it.count -= count; return true; }
  inv.splice(idx, 1); return true;
}
export function hasItem(inv, id) { return inv.some(i => i.id === id); }
export function countItem(inv, id) { return inv.filter(i => i.id === id).reduce((s, i) => s + i.count, 0); }

export const SHOP_DATA = {
  tavern: {
    name: 'Kanlı Kupa Meyhanesi', owner: 'Marta', desc: 'Sıcak yemek, ekşi şarap ve duvarların ardında fısıldanan isimler.',
    goods: ['bread', 'meat', 'wine', 'apple', 'bandage', 'torch'],
    buyMul: 1.15, sellMul: 0.55, greeting: 'Otur, karnını doyur. Ama borcunu unutma.'
  },
  tailor: {
    name: 'İğne ve İplik', owner: 'Usta Yorgi', desc: 'Kaba yünden sessiz kumaşa. Kan lekesi çıkar, ama izi kalır.',
    goods: ['tunic', 'gambeson', 'bracers', 'bandage'],
    buyMul: 1.1, sellMul: 0.6, greeting: 'Üstün başın yırtık. Ya dikerim ya da gömülürsün.'
  },
  armorer: {
    name: 'Demir Kabuk', owner: 'Usta Bahadır', desc: 'Zırh, kalkan ve tamir. Ağırlık ile hayat arasındaki pazarlık.',
    goods: ['chain', 'brigandine', 'shield', 'buckler', 'gloves'],
    buyMul: 1.2, sellMul: 0.58, greeting: 'Sırtına demir alacaksan önce belini güçlendir.'
  },
  weaponsmith: {
    name: 'Örs ve Alev', owner: 'Usta Radomir', desc: 'Kılıç, topuz, mızrak ve kunduz gagası. Keskin olan her şey.',
    goods: ['sword', 'mace', 'warhammer', 'poleaxe', 'spear', 'dagger', 'prybar'],
    buyMul: 1.18, sellMul: 0.6, greeting: 'Silahın varsa işin var. Yoksa hikâyen kısa.'
  },
  hunter: {
    name: 'Ormanın Sesi', owner: 'Avcı Duran', desc: 'Kürk, kurutulmuş et ve ormanın öğrettiği sabır.',
    goods: ['meat', 'pelt', 'bow', 'arrow', 'dagger', 'horseFeed'],
    buyMul: 1.1, sellMul: 0.65, greeting: 'Rüzgârı dinle. Şehirde unutmuşsundur.'
  },
  fletcher: {
    name: 'Tüy ve Tel', owner: 'Okçu Mihail', desc: 'Yay, arbelet, ok ve temiz bir nefes.',
    goods: ['bow', 'crossbow', 'arrow', 'bolt', 'bandage'],
    buyMul: 1.15, sellMul: 0.6, greeting: 'Nefesini tut. Bırakınca dünya susar.'
  },
  stable: {
    name: 'Seyis Ahırı', owner: 'Seyis Kosta', desc: 'At, yem ve eyer. Hayvanlar insanlardan daha dürüsttür.',
    goods: ['horseFeed', 'bread', 'bandage'],
    buyMul: 1.05, sellMul: 0.5, greeting: 'Atın yorgunsa sen de yorgunsun. Önce ona su ver.'
  }
};

export const LOOT_TABLES = {
  thug: ['bread', 'bandage', 'stone', 'dagger', 'wine'],
  soldier: ['bandage', 'arrow', 'bolt', 'bread', 'sword', 'buckler'],
  guard: ['bandage', 'bread', 'sword', 'chain', 'shield'],
  noble: ['wine', 'letter', 'seal', 'plans'],
  villager: ['bread', 'apple', 'stone', 'bandage']
};
