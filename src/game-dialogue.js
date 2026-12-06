import { ITEMS, QUESTS } from './data.js'
import { clamp, pick } from './util.js'

const bye = (g) => ({ label: 'Hoşça kal.', action: () => g.closeDialogue() })

const RUMORS = [
  'Kara Pençe eskiden sadece kervan keserdi. Şimdi köyleri yakıyor. Bu işin arkasında parası olan biri var.',
  'Demirhisar’da buğday fiyatı iki katına çıktı. Ambarlar dolu ama halk aç. Hasan Ağa’ya sorarsan “tanrının takdiri” dermiş.',
  'Karaçam’da bir kız kayboldu derler. İsmail’in kızı Elif. Çiftlikte kimse konuşmuyor ama gözler her şeyi söylüyor.',
  'Peder Anton, günahların bedelini akçeyle ölçüyor. Ama kilisenin kapısı aç kalanlara da açık.',
  'Kalede bir şövalye var; Balaban derler. Kılıcını kaybetmiş, kendini de. Handa sabahlara kadar içiyor.',
  'Yusuf’un ocağı yanmadan önce iki yabancı görmüşler. Biri topallıyormuş. Küllerin arasında iz kalmıştır belki.',
  'Sazlı Göl’ün kıyısında adaçayı bol. Şifacı Nurbanu iyi para veriyor; ama gece orada yalnız kalma.',
  'Muhafızlar rüşvet alıyor. Kefaleti ödemek, bazen adaletten daha hızlıdır.',
  'Ozan’ın yayı var ama oku yok. Ormanda geyik avlayan adamın gözleri, karnından daha aç.'
]

export const dialogueMixin = {
  openNpcDialogue(npc) {
    if (!npc || npc.dead) return
    this.currentNpc = npc
    this.audio.uiClick()
    const id = npc.id
    if (id === 'aysel') this.ayselDialogue(npc)
    else if (id === 'bekir') this.bekirDialogue(npc)
    else if (id === 'suleyman') this.suleymanDialogue(npc)
    else if (id === 'nurbanu') this.nurbanuDialogue(npc)
    else if (id === 'kerim') this.kerimDialogue(npc)
    else if (id === 'peder') this.pederDialogue(npc)
    else if (id === 'kemal') this.kemalDialogue(npc)
    else if (id === 'balaban') this.balabanDialogue(npc)
    else if (id === 'ozan') this.ozanDialogue(npc)
    else if (id === 'ismail') this.ismailDialogue(npc)
    else if (id === 'hasan') this.hasanDialogue(npc)
    else if (id === 'orhan') this.orhanDialogue(npc)
    else if (id === 'lutfi') this.lutfiDialogue(npc)
    else if (npc.isGuard) this.guardDialogue(npc)
    else if (id === 'elif') this.openElifDialogue(npc)
    else this.genericDialogue(npc)
  },

  say(npc, text, options) {
    this.ui.openDialogue(npc, text, options)
  },

  genericDialogue(npc) {
    const hour = this.world.time
    const greet = hour < 6 ? 'Bu saatte ayakta mısın? Karanlıkta dolaşmak iyi sonuç vermez.'
      : hour < 12 ? 'Günaydın, yolcu. İşin gücün rast gitsin.'
        : hour < 18 ? 'Gün batmadan işini bitir. Yollar akşam olunca değişir.'
          : 'Akşam oldu. Ocağımız sıcak, ama kapımız herkese açık değil.'
    const opts = [
      { label: 'Vadide ne var ne yok?', action: () => this.say(npc, pick(RUMORS), [{ label: 'Başka bir şey sor.', action: () => this.genericDialogue(npc) }, bye(this)]) },
      { label: 'Yankesicilik yap.', action: () => this.tryPickpocket(npc), disabled: !this.player.crouched, req: this.player.crouched ? '' : 'Çömel (C)' },
      bye(this)
    ]
    this.say(npc, greet, opts)
  },

  ayselDialogue(npc) {
    const q = this.questState.kuller
    if (q.done) {
      this.say(npc, 'Küller savruldu, oğlum. Ama sen hâlâ aynı ateşin içindesin. Yusuf’un çekici yerinde; adın köyde saygıyla anılıyor. Yine de her gece kapıyı iki kez kilitliyorum.', [
        { label: 'Korkma anne. Artık buradayım.', action: () => this.say(npc, 'Biliyorum. Ama krallıklar bile bir gecede yıkılır. Sen sadece kendi ateşini koru.', [bye(this)]) },
        bye(this)
      ])
      return
    }
    if (q.stage === 0) {
      this.say(npc, 'Bilal... Sonunda. Ocağın külü hâlâ sıcak. Yusuf’un dükkânı yandı, çekici kayıp. Muhtar Bekir kapıları kapattı, kimseyle konuşmuyor. Ben bu işin kaza olduğuna inanmıyorum.', [
        {
          label: 'Anne, dün gece ne oldu?', action: () => this.say(npc, 'Gece yarısı at sesleri duydum. Sonra bir çığlık, sonra duman. Sabah olduğunda Yusuf’un ocağı közden ibaretti. Kapısında kanlı bir bez vardı; aldım, sakladım. Korktum, oğlum.', [
            {
              label: 'Kül yığınını inceleyeceğim.', action: () => {
                this.advanceQuest('kuller', 1)
                this.closeDialogue()
                this.ui.toast('Demirci ocağındaki kül yığınını incele. Köyün batısında.', 'quest', 4600)
              }
            },
            {
              label: 'Babama ne oldu?', action: () => this.say(npc, 'Baban bu köyde herkesin çekicini tamir etti. Bazı borçları vardı, bazı sırları da. Yusuf öldüğünde onunla birlikte bir defter de yandı. O defteri bulursan, belki babanın kimlere borçlu olduğunu öğrenirsin.', [
                { label: 'Külü inceleyeceğim.', action: () => { this.advanceQuest('kuller', 1); this.closeDialogue() } },
                bye(this)
              ])
            }
          ])
        },
        {
          label: 'Sana yardım edeceğim.', action: () => {
            this.advanceQuest('kuller', 1)
            this.closeDialogue()
            this.ui.toast('Demirci ocağındaki kül yığınını incele.', 'quest', 4200)
          }
        },
        bye(this)
      ])
    } else if (q.stage === 1) {
      this.say(npc, 'Ocağın külüne bak. Ama dikkatli ol; orada bir şey saklı olabilir. Küller bazen hatırlar.', [bye(this)])
    } else if (q.stage === 2) {
      this.say(npc, 'Bez mi? Nurbanu’ya götür. O, kanı ve otu bizden iyi tanır. Şifacı kulübesi köyün kuzeybatısında.', [bye(this)])
    } else if (q.stage === 3) {
      this.say(npc, 'Handa Süleyman’a sor. O, herkesin borcunu bilir; kendi borcunu da saklar. Ama karnını doyurmadan konuşmaz.', [bye(this)])
    } else if (q.stage === 4) {
      this.say(npc, 'Karaçam Ormanı’ndaki kampı bul. Doğan’ı bulursan... onu bana getirme. Adaleti kendi elinle tut. Ama önce hayatta kal.', [bye(this)])
    } else {
      this.say(npc, 'Bekir’e git. Yusuf’un çekici ve mektup sende. Muhtar, bu köyün gerçeğini senden duymalı.', [bye(this)])
    }
  },

  bekirDialogue(npc) {
    const q = this.questState.kuller
    if (q.active && !q.done && q.stage === 5) {
      this.say(npc, 'Demek Doğan öldü. Kara Pençe’nin reisi... Bu köy için büyük bir gün. Çekici ve mektubu getirdin mi?', [
        {
          label: 'Çekici ve mektubu getirdim.', action: () => {
            this.gold += 80
            this.stats.earned = (this.stats.earned || 0) + 80
            this.reputation.village = clamp((this.reputation.village || 0) + 10, -100, 100)
            this.advanceQuest('kuller', 6)
            this.say(npc, 'Yusuf’un çekici... Babanın elinden çıkmış son iş. Ve bu mektup... Hasan Ağa’nın mührü. Demek şehirdeki o kibirli adam, haydutlara ödeme yapıyor. Demirhisar’a git. Mektubu ona göster, sonra Lord Orhan’a sun. Bu köyün kefareti senin elinde.', [
              { label: 'Hasan Ağa’yı bulacağım.', action: () => { this.closeDialogue(); this.ui.toast('Demirhisar’da Hasan Ağa’yı bul. Pazar yerinde ya da kalede.', 'quest', 4800) } },
              bye(this)
            ])
          }
        },
        { label: 'Biraz daha anlat.', action: () => this.say(npc, 'Doğan, Kara Pençe’yi demirle besliyordu. Hasan Ağa tahıl ambarlarını kontrol ediyor; haydutlar da yolları. Bir el diğerini yıkıyor. Bu mektup, ikisini de asacak kadar ağır.', [bye(this)]) },
        bye(this)
      ])
    } else if (q.stage === 6) {
      this.say(npc, 'Hasan Ağa’yı Demirhisar’da bul. Pazar yerinde ya da kalede. Mektubu göstermeden önce etrafını kolla; o adamın kesesi kadar dili de uzundur.', [bye(this)])
    } else if (q.stage >= 7) {
      this.say(npc, 'Lord Orhan’a git. Bu köyün adını temizleyecek olan sensin. Ben burada kalıp ocakları yakacağım. Döndüğünde bir tabak sıcak çorba hazır olacak.', [bye(this)])
    } else {
      this.say(npc, 'Karaağaç’ın kapısı herkese açık, ama derdi olan herkese değil. Senin derdin ne, Bilal?', [
        { label: 'Yusuf’un ölümü hakkında ne biliyorsun?', action: () => this.say(npc, 'Yusuf iyi bir demirciydi, kötü bir iş adamı. Borçlarını kapatmak için kuzeye kereste taşıdığını söylerlerdi. Ama son kervanı hiç dönmedi. Gerisini bilmiyorum; bilenler de konuşmuyor.', [bye(this)]) },
        { label: 'Köyde iş var mı?', action: () => this.say(npc, 'Herkesin bir işi var. Senin işin, bu köyün küllerini temizlemek. Annenle konuş; o, bu işin nereden başladığını biliyor.', [bye(this)]) },
        bye(this)
      ])
    }
  },

  suleymanDialogue(npc) {
    const q = this.questState.kuller
    if (q.active && !q.done && q.stage === 3) {
      this.say(npc, 'Kara Pençe mi? Bu vadide herkes onlardan korkar. Ama korkunun da bir fiyatı var. Doğan’ın kampı Karaçam Ormanı’nın derinliklerinde; eski avcı patikasını takip et. Yalnız gidersen dönmezsin.', [
        {
          label: 'Kampın yerini söyle, gerisini bana bırak.', action: () => {
            this.advanceQuest('kuller', 4)
            this.say(npc, 'Köyden çık, orman yolunu batıya doğru takip et. Sazlı Göl’ü geçtikten sonra kuzeye sap. Duman görürsen ateşe değil, gölgelere bak. Doğan pusu kurmayı sever. Yanında en az iki ok ve sağlam bir kalkan olsun.', [
              { label: 'Bir şeyler satın al.', action: () => this.openShop(npc) },
              bye(this)
            ])
          }
        },
        { label: 'Bir şeyler satın al.', action: () => this.openShop(npc) },
        bye(this)
      ])
      return
    }
    this.say(npc, 'Ala Geyik’e hoş geldin. Sıcak çorba, arpa birası ve daha sıcak dedikodular. Ne arzu edersin?', [
      { label: 'Bir şeyler satın al.', action: () => this.openShop(npc) },
      { label: 'Kara Pençe hakkında ne biliyorsun?', action: () => this.say(npc, 'Doğan’ın adamları köyleri yakmaz, sadece korkutur. Ama Yusuf’un ocağı farklıydı; orada bir şey arıyorlardı. Belki bir defter, belki bir mühür. Sen annene sor, o daha iyi bilir.', [bye(this)]) },
      { label: 'Balaban nerede?', action: () => this.say(npc, 'Şövalye mi? Şu köşede, kendi kadehinin dibinde. Kılıcını kaybettiğini söylüyor. Bence kılıcı değil, kendini kaybetti. Yine de iyi bir hikâye anlatır.', [bye(this)]) },
      bye(this)
    ])
  },

  nurbanuDialogue(npc) {
    const k = this.questState.kuller
    if (k.active && !k.done && k.stage === 2) {
      this.say(npc, 'Kanlı bez mi? Ver bakayım. ... Bu katran ve çuval bezi. Kara Pençe’nin kamp ateşlerinde kullanılır. Kan taze; yaralı biri buradan geçmiş. Yusuf’un ocağını yakan, kendi de yanmış.', [
        {
          label: 'Demek Kara Pençe yaptı.', action: () => {
            this.advanceQuest('kuller', 3)
            this.say(npc, 'Öyle görünüyor. Ama bir haydut neden bir demirci ocağını yaksın? Yusuf bir şey saklıyordu. Handa Süleyman’a sor; o, herkesin borcunu bilir. Karşılığında bir kase çorba ister, eminim.', [
              { label: 'Sağ ol, Nurbanu.', action: () => this.closeDialogue() },
              bye(this)
            ])
          }
        },
        { label: 'Yarayı sen sarabilir misin?', action: () => this.healService(npc) },
        bye(this)
      ])
      return
    }
    const o = this.questState.otlar
    const opts = []
    if (!o.done && !o.active) {
      opts.push({
        label: 'Şifacının bahçesi için ot toplayabilirim.', action: () => {
          this.startQuest('otlar', 0)
          this.say(npc, 'Adaçayı lazım. Göl ve orman kıyısındaki yamaçlarda yetişir. Üç demet yeter. Ama gece toplarsan, kökleriyle birlikte sök; sabah toplarsan yapraklarını. Acele etme, ot da insan gibidir: aceleyle toplanan çabuk solar.', [
            { label: 'Üç demet getireceğim.', action: () => this.closeDialogue() },
            bye(this)
          ])
        }
      })
    } else if (o.active && !o.done) {
      if ((this.inventory.adacayi?.qty || 0) >= 3) {
        opts.push({
          label: 'Üç demet adaçayı getirdim.', action: () => {
            this.removeItem('adacayi', 3, true)
            this.completeQuest('otlar')
            this.addItem('merhem', 1)
            this.closeDialogue()
          }
        })
      } else {
        opts.push({ label: 'Otları toplamaya devam edeceğim.', action: () => this.closeDialogue() })
      }
    }
    opts.push({ label: 'Yaralarımı sar.', action: () => this.healService(npc) })
    opts.push({ label: 'İlaç ve malzeme satın al.', action: () => this.openShop(npc) })
    opts.push(bye(this))
    this.say(npc, o.done ? 'Bahçem artık dolu. Adaçayının kokusu bile yaraları iyileştirir. Başka bir derdin var mı?' : 'Kefaret Vadisi’nin otları acıdır ama dürüsttür. Ne arıyorsun, yolcu?', opts)
  },

  healService(npc) {
    if (this.player.health >= this.player.maxHealth - 1 && this.player.bleed <= 0) {
      this.ui.toast('Yaraların zaten kapalı. Nurbanu gülümsüyor.', 'info')
      this.closeDialogue()
      return
    }
    const cost = 12
    if (this.gold < cost) {
      this.ui.toast('İyileşmek için ' + cost + ' akçe gerekiyor.', 'warn')
      return
    }
    this.gold -= cost
    this.player.heal(70)
    this.player.bleed = 0
    this.audio.drink()
    this.ui.toast('Nurbanu yaralarını sardı. (−' + cost + ' akçe)', 'good')
    this.closeDialogue()
  },

  kerimDialogue(npc) {
    const missing = this.equipmentDamage()
    const cost = Math.max(2, Math.round(missing * 0.7))
    const opts = []
    if (missing > 0) {
      opts.push({
        label: 'Ekipmanımı bile (' + cost + ' akçe).',
        action: () => {
          if (this.gold < cost) { this.ui.toast('Yeterli akçen yok.', 'warn'); return }
          this.gold -= cost
          for (const id of [this.player.equipped.weapon, this.player.equipped.armor, this.player.equipped.bow]) {
            const inv = this.inventory[id]
            const item = ITEMS[id]
            if (inv && item?.durability) inv.durability = item.durability
          }
          this.audio.hammer?.()
          this.audio.uiClick()
          this.ui.toast('Kerim ekipmanını biledi. Çelik yeniden konuşuyor.', 'good')
          this.closeDialogue()
        },
        disabled: this.gold < cost,
        req: this.gold < cost ? cost + ' akçe gerekli' : ''
      })
    }
    opts.push({ label: 'Ocak hakkında konuş.', action: () => this.say(npc, 'Yusuf’un ocağı benim ikinci evimdi. Yangından sonra körüğü tamir ettim ama kimse dükkâna gelmiyor. Korkuyorlar. Sen de korkmalısın belki. Ama korku, iyi bir kılıç gibi bilenmeli.', [bye(this)]) })
    opts.push(bye(this))
    this.say(npc, missing > 0 ? 'Ekipmanın yıpranmış. Biley taşı ve biraz akçeyle yeni gibi olur.' : 'Ocağım sönük ama çekicim sağlam. Bir işin varsa söyle.', opts)
  },

  equipmentDamage() {
    let missing = 0
    for (const id of [this.player.equipped.weapon, this.player.equipped.armor, this.player.equipped.bow]) {
      const item = ITEMS[id]
      const inv = this.inventory[id]
      if (item?.durability && inv?.durability !== undefined) missing += Math.max(0, item.durability - inv.durability)
    }
    return missing
  },

  pederDialogue(npc) {
    this.say(npc, 'Tanrı’nın evi herkese açıktır, ama günahların bedeli vardır. Ne arıyorsun, evlat?', [
      {
        label: 'Beni kutsa. (5 akçe bağış)', action: () => {
          if (this.gold < 5) { this.ui.toast('Bağış için 5 akçe gerekiyor.', 'warn'); return }
          this.gold -= 5
          this.player.heal(15)
          this.reputation.clergy = clamp((this.reputation.clergy || 0) + 2, -100, 100)
          this.audio.uiClick()
          this.ui.toast('Peder Anton seni kutsadı. İçin biraz daha hafif.', 'good')
          this.closeDialogue()
        }
      },
      { label: 'Köyde olanlar hakkında ne düşünüyorsun?', action: () => this.say(npc, 'İnsanlar ateşi gördüğünde şeytan sanır. Ama ateşi yakan bir el vardır. O eli bulmak, onu affetmekten daha zordur. Sen affedebilir misin, Bilal?', [bye(this)]) },
      { label: 'Kara Pençe’yi affedebilir misin?', action: () => this.say(npc, 'Affetmek, unutmak değildir. Ben onların günahını taşımam; sadece kapımı açık tutarım. Gerisini adalet ve kılıç halleder. Sen hangisini seçeceksin?', [bye(this)]) },
      bye(this)
    ])
  },

  kemalDialogue(npc) {
    const q = this.questState.balaban
    const opts = []
    if (q.active && !q.done && q.stage === 1) {
      opts.push({
        label: 'Balaban’ın kılıcını gördün mü?', action: () => {
          this.advanceQuest('balaban', 2)
          this.say(npc, 'Kılıç mı? Şövalyenin kılıcı... Onu kuyunun arkasında, çalıların arasında görmüştüm. Ama ben oraya gitmem. Kuyu başında bir hayalet dolaşır derler. Sen git, ben burada dua ederim.', [
            { label: 'Kılıcı alacağım.', action: () => this.closeDialogue() },
            bye(this)
          ])
        }
      })
    }
    opts.push({
      label: 'Yankesicilik yap.', action: () => this.tryPickpocket(npc), disabled: !this.player.crouched,
      req: this.player.crouched ? '' : 'Çömel (C)'
    })
    opts.push({ label: 'Neden dileniyorsun?', action: () => this.say(npc, 'Çünkü krallık ekmek vermiyor, sadece dua ediyor. Babam bir keresteciydi; Kara Pençe kervanını soydu, o da beni burada bıraktı. Şimdi ben de insanların artıklarını topluyorum.', [bye(this)]) })
    opts.push(bye(this))
    this.say(npc, 'Bir akçe, bir parça ekmek, bir yudum su... Tanrı dağıtır, ben toplarım.', opts)
  },

  balabanDialogue(npc) {
    const q = this.questState.balaban
    if (q.done) {
      this.say(npc, 'Şövalye Balaban, kılıcına kavuştu. Ama içtiğim şarap hâlâ aynı. Belki kılıç değil, insan kırılmıştır. Yine de senin sağlığına içerim, Bilal!', [
        { label: 'Bir gün seninle dövüşmek isterim.', action: () => this.say(npc, 'O gün geldiğinde beni ayık bulma. Sarhoş bir şövalye, ölü bir şövalyeden daha tehlikelidir. Ama söz veriyorum: seni öldürmem.', [bye(this)]) },
        bye(this)
      ])
      return
    }
    if (!q.active) {
      this.say(npc, 'Sen... sen de mi kılıcımı arıyorsun? Herkes kılıcımı soruyor, kimse adımı sormuyor. Balaban. Bir zamanlar Demirhisar’ın en iyi şövalyesiydim. Şimdi hanın en iyi müşterisiyim.', [
        {
          label: 'Kılıcını bulmana yardım edebilirim.', action: () => {
            this.startQuest('balaban', 1)
            this.say(npc, 'Kılıcımı kaybettim. Belki handa, belki kuyunun başında. Dilenci Kemal bir şeyler biliyor olabilir. Ona sor. Ama karşılığında bir şey ister; dilencilerin de gururu var.', [
              { label: 'Kemal’e soracağım.', action: () => this.closeDialogue() },
              bye(this)
            ])
          }
        },
        { label: 'Neden içiyorsun?', action: () => this.say(npc, 'Çünkü ayıkken hatırlıyorum. Bir kuşatmayı, kaybettiğim adamları, kırılan sözümü. Şarap hafızayı bulanıklaştırır, ama kalbi temizlemez.', [bye(this)]) },
        bye(this)
      ])
      return
    }
    if (this.hasItem('balaban_kilici')) {
      this.say(npc, 'Bu... bu benim kılıcım! Kabzasındaki aslan başı hâlâ orada. Nereden buldun?', [
        {
          label: 'Kılıcını geri getirdim.', action: () => {
            this.removeItem('balaban_kilici', 1, true)
            this.completeQuest('balaban')
            this.closeDialogue()
          }
        },
        bye(this)
      ])
    } else {
      this.say(npc, 'Kemal’e sordun mu? Kılıcım olmadan kendimi çıplak hissediyorum. Bir şövalye için kılıç, sadece demir değildir.', [bye(this)])
    }
  },

  ozanDialogue(npc) {
    const q = this.questState.av
    if (q.done) {
      this.say(npc, 'Et kurudu, tuzlandı, tütsülendi. Kışın ortasında bile bu vadide taze et kokusu olacak. Sen iyi bir avcı olabilirsin, Bilal. Ama avcı olmak, öldürmekten çok beklemeyi bilmektir.', [bye(this)])
      return
    }
    if (!q.active) {
      this.say(npc, 'Karnım aç, yayım kırık, sabrım tükendi. Ormanda geyik var ama ben artık onları göremiyorum. Gözlerim yaşlı, oğlum.', [
        {
          label: 'Senin için geyik avlayabilirim.', action: () => {
            this.startQuest('av', 1)
            this.say(npc, 'İki parça geyik eti yeter. Ormanın derinliklerinde, gölgeliklerde ara. Rüzgâra karşı yürü, sesini değil kokunu sakla. Ve yavrulu geyiğe ok atma; orman bunu unutmaz.', [
              { label: 'İki parça et getireceğim.', action: () => this.closeDialogue() },
              bye(this)
            ])
          }
        },
        { label: 'Ormanda neler var?', action: () => this.say(npc, 'Geyik, tavşan, tilki... Ve Kara Pençe. Hayvanlar senden korkar, haydutlar korkmaz. İkisi de aynı derecede tehlikelidir.', [bye(this)]) },
        bye(this)
      ])
      return
    }
    if ((this.inventory.geyik_eti?.qty || 0) >= 2) {
      this.say(npc, 'Et mi getirdin? Kokusu bile beni gençleştirdi.', [
        {
          label: 'İki parça geyik eti getirdim.', action: () => {
            this.removeItem('geyik_eti', 2, true)
            this.completeQuest('av')
            this.addItem('ok', 10)
            this.closeDialogue()
          }
        },
        bye(this)
      ])
    } else {
      this.say(npc, 'İki parça geyik eti lazım. Ormanın batısında, gölgeliklerde dolaş. Acele etme; iyi avcı, avından önce nefesini saklar.', [bye(this)])
    }
  },

  ismailDialogue(npc) {
    const q = this.questState.elif
    if (q.done) {
      this.say(npc, 'Elif evde. Her sabah uyanıp onu görüyorum ve her seferinde yeniden inanıyorum. Sen bu çiftliğin borcunu ödedin, Bilal. Buğdayımız, kapımız, soframız senin.', [bye(this)])
      return
    }
    if (!q.active) {
      this.say(npc, 'Kızım Elif... İki gün önce ormana gitti, dönmedi. Muhafızlar “kaçtı” diyor. Ama Elif kaçmaz. O, bu çiftliğin en cesur insanıydı. Kara Pençe Kampı’nda olduğunu söylüyorlar.', [
        {
          label: 'Elif’i bulacağım.', action: () => {
            this.startQuest('elif', 1)
            this.say(npc, 'Kara Pençe Kampı Karaçam Ormanı’nın derinliklerinde. Doğan’ın adamları orada. Yalnız gitme, silahsız gitme. Elif’i bulursan... ona babasının onu beklediğini söyle.', [
              { label: 'Onu bulacağım.', action: () => this.closeDialogue() },
              bye(this)
            ])
          }
        },
        { label: 'Elif nasıl bir kız?', action: () => this.say(npc, 'İnadı babasından, cesareti annesinden. Küçükken kuyuya düşen kuzuyu kurtarmak için kendini kuyuya indirmişti. O kız korkmaz; sadece korktuğunu göstermez.', [bye(this)]) },
        bye(this)
      ])
      return
    }
    if (q.stage >= 2) {
      this.say(npc, 'Elif! Elif’im! Nerede? Onu gördün mü?', [
        {
          label: 'Elif güvende. Onu kurtardım.', action: () => {
            this.completeQuest('elif')
            this.closeDialogue()
            this.ui.toast('Elif babasına kavuştu. Hayat Çiftliği yeniden nefes alıyor.', 'quest', 4800)
          }
        },
        bye(this)
      ])
    } else {
      this.say(npc, 'Kamp ormanın derinliklerinde. Doğan’ın adamları kalabalık. Elif’i bul, ama önce kendini öldürme. Bir baba iki ceset kaldıramaz.', [bye(this)])
    }
  },

  hasanDialogue(npc) {
    const q = this.questState.kuller
    if (q.active && !q.done && q.stage === 6) {
      this.say(npc, 'Sen de kimsin? Karaağaç’tan bir köylü... Buraya kadar gelmişsin. Cesaret mi, aptallık mı? Mektubu nereden buldun?', [
        {
          label: 'Yusuf’u sen öldürttün. İtiraf et.', action: () => this.say(npc, 'Yusuf borcunu ödeyemedi. Kara Pençe’ye verdiğim para, kereste vergisinin karşılığıydı. Ocağı yakmak benim emrim değildi; Doğan işi fazla ileri götürdü. Ama şimdi ikimiz de aynı yalanın içindeyiz. Bana mektubu ver, 120 akçe al, git.', [
            {
              label: 'Rüşveti al ve mektubu ver.', action: () => {
                this.gold += 120
                this.stats.earned = (this.stats.earned || 0) + 120
                this.reputation.city = clamp((this.reputation.city || 0) + 8, -100, 100)
                this.flags.bribed = true
                this.audio.coin()
                this.ui.toast('Hasan Ağa’nın kesesinden 120 akçe aldın. Mektup hâlâ sende.', 'warn', 4600)
                this.closeDialogue()
              }
            },
            {
              label: 'Rüşveti reddet. Mektubu Lord Orhan’a götüreceğim.', action: () => {
                this.advanceQuest('kuller', 7)
                this.say(npc, 'Aptal! Lord Orhan bu mektubu gördüğünde beni asmaz; önce seni bulur. Ama madem bu kadar cesursun, kalenin kapısında görüşürüz.', [
                  { label: 'Kalede görüşürüz.', action: () => this.closeDialogue() },
                  bye(this)
                ])
              }
            }
          ])
        },
        { label: 'Sadece seni uyarmaya geldim.', action: () => this.closeDialogue() },
        bye(this)
      ])
    } else if (q.stage >= 7) {
      this.say(npc, 'Lord Orhan beni bekliyor, değil mi? Git. Ama unutma: bu şehirde adalet, kimin masasındaysa oradadır.', [bye(this)])
    } else {
      this.say(npc, 'Demirhisar’ın pazarı bereketlidir, ama her bereketin bir vergisi vardır. Sen kimsin, ne satıyorsun?', [
        { label: 'Karaağaç’tan geliyorum.', action: () => this.say(npc, 'Karaağaç... Küçük, inatçı bir köy. Yusuf’un ocağı yandı diyorlar. Üzücü. Ama ticaret durmaz, değil mi?', [bye(this)]) },
        bye(this)
      ])
    }
  },

  orhanDialogue(npc) {
    const q = this.questState.kuller
    if (q.active && !q.done && q.stage >= 7) {
      this.say(npc, 'Karaağaç’tan bir elçi. Elinde mühürlü bir mektup var, öyle mi? Ver bakalım.', [
        {
          label: 'Hasan Ağa’nın mektubunu sun.', action: () => {
            this.completeQuest('kuller')
            this.closeDialogue()
          }
        },
        { label: 'Önce bir şey sormak istiyorum.', action: () => this.say(npc, 'Sor bakalım. Ama sarayda soruların da bir bedeli vardır.', [bye(this)]) },
        bye(this)
      ])
    } else if (q.done) {
      this.say(npc, 'Kefaret Vadisi’nin adı artık temiz. Hasan Ağa zincire vuruldu, Kara Pençe dağıldı. Ama sen hâlâ buradasın. Bir insan neden kazandığı savaşta kalır, Bilal?', [
        { label: 'Çünkü burada bir hayat var.', action: () => this.say(npc, 'Belki. Ya da belki kılıcın kınına sığmıyor. Krallığımda sana her zaman bir yer var; ama önce kendi vadinde bir ev kur.', [bye(this)]) },
        bye(this)
      ])
    } else {
      this.say(npc, 'Demirhisar Kalesi’ne hoş geldin. Bu taşlar, bu vadinin bütün sırlarını bilir. Sen ne bilmek istersin?', [
        { label: 'Hasan Ağa hakkında ne düşünüyorsun?', action: () => this.say(npc, 'Hasan Ağa zengin bir adam. Zengin adamlar faydalıdır, ta ki faydası bitene kadar. Ama sadakatsizlik, en pahalı vergidir.', [bye(this)]) },
        { label: 'Kara Pençe’yi neden durdurmuyorsun?', action: () => this.say(npc, 'Askerlerim sınırda. Bu vadide kanun, birkaç yorgun muhafız ve birkaç mühürlü mektuptan ibaret. Belki de bu yüzden sana ihtiyacım var.', [bye(this)]) },
        bye(this)
      ])
    }
  },

  lutfiDialogue(npc) {
    this.say(npc, 'Ala Geyik’in ocağında şarkılar hiç bitmez. Bir akçe at, bir hikâye dinle. Ya da sadece otur; hanın ateşi seni de ısıtır.', [
      {
        label: 'Bir şarkı söyle. (2 akçe)', action: () => {
          if (this.gold < 2) { this.ui.toast('Şarkı için 2 akçe gerekiyor.', 'warn'); return }
          this.gold -= 2
          this.audio.pluck(220, 0, 0.08, 1.4)
          this.audio.pluck(277, 0.3, 0.06, 1.2)
          this.audio.pluck(330, 0.6, 0.05, 1.6)
          this.ui.toast('Lutfi bir ağıt tutturdu. Han bir anlığına sustu.', 'good', 4200)
          this.closeDialogue()
        }
      },
      { label: 'Kara Pençe hakkında bir şarkı biliyor musun?', action: () => this.say(npc, 'Kara Pençe’nin şarkısı yok. Onların sadece çığlıkları var. Ama Doğan için bir ağıt yaktım; dinlemek istersen bir akçe daha.', [bye(this)]) },
      bye(this)
    ])
  },

  guardDialogue(npc) {
    const fine = Math.ceil(this.crime.bounty || 0)
    if (fine > 0.5) {
      this.say(npc, 'Dur! Aranıyorsun. Kaçacak yerin yok; bu şehirde her kapıda bir muhafız var. Kefaletini öde ya da kılıcını çek.', [
        {
          label: 'Cezamı ödeyeceğim. (' + fine + ' akçe)', action: () => this.payFine(),
          disabled: this.gold < fine, req: this.gold < fine ? 'Yetersiz akçe' : ''
        },
        {
          label: 'Beni yakalayamazsın.', action: () => {
            npc.hostile = true
            npc.aggroed = true
            this.commitCrime(2, 'Bir muhafıza meydan okudun')
            this.closeDialogue()
          }
        },
        { label: 'Geri çekil.', action: () => this.closeDialogue() }
      ])
      return
    }
    this.say(npc, 'Demirhisar sokaklarında kanun geçerlidir. Silahını kınında tut, dilini de. Ne arıyorsun?', [
      { label: 'Pazar yeri nerede?', action: () => this.say(npc, 'Doğuya git. Tezgâhların olduğu yerde Tomas’ı bulursun. Fiyatları pazarlıkla düşürebilirsin; ama muhafızlarla pazarlık olmaz.', [bye(this)]) },
      { label: 'Kale nerede?', action: () => this.say(npc, 'Kuzeydeki büyük kapıdan geç. Lord Orhan’ın avlusuna silahsız gir. Kılıcını kapıda bırak; biz de bırakırız.', [bye(this)]) },
      { label: 'Hasan Ağa’yı nerede bulurum?', action: () => this.say(npc, 'Pazar yerinde ya da kalede. Ama dikkat et; Hasan Ağa’nın dostları da vardır. Bazıları üniforma giyer.', [bye(this)]) },
      bye(this)
    ])
  },

  openElifDialogue(npc) {
    if (npc.freed) {
      this.say(npc, 'Bilal! Babam nasıl? Onu gördün mü? Beni buradan çıkardığın için... sana borçluyum. Bu mendil benim; köşesinde E harfi var. Babama götür, benim güvende olduğumu söyle.', [
        { label: 'Seni babana götüreceğim.', action: () => this.say(npc, 'Önce şu kampı ateşe veresim var. Ama intikam, babamın yüzünü görmek kadar tatlı değil. Haydi, buradan gidelim.', [bye(this)]) },
        bye(this)
      ])
      return
    }
    const q = this.questState.elif
    this.say(npc, 'Sus... sesini duyarlar. Ben Elif. İsmail’in kızı. Beni iki gün önce buraya getirdiler. Doğan, babamın borcunu istiyor; babamın böyle bir borcu yok. Lütfen beni buradan çıkar.', [
      {
        label: 'Seni çıkaracağım. Kilit nerede?', action: () => {
          if (this.npcs.some((n) => n.isEnemy && !n.dead && n.pos.distanceTo(this.player.position) < 12)) {
            this.say(npc, 'Kamp kalabalık. Önce Doğan’ı ve adamlarını uzaklaştır, yoksa ikimizi de öldürürler. Ben bekleyebilirim. Sen sağ kal.', [bye(this)])
          } else {
            this.freeElif(npc)
          }
        }
      },
      { label: 'Önce kampa bakacağım.', action: () => this.closeDialogue() },
      bye(this)
    ])
    if (q.active && !q.done) this.audio.enemyTelegraph()
  },

  freeElif(npc) {
    if (!npc || npc.freed) return
    npc.setFreed()
    this.addItem('elif_mendili', 1)
    const q = this.questState.elif
    if (q.active && !q.done && q.stage <= 1) this.advanceQuest('elif', 2)
    this.reputation.village = clamp((this.reputation.village || 0) + 6, -100, 100)
    this.audio.quest()
    this.closeDialogue()
    this.ui.toast('Elif’i kurtardın. Mendilini sana verdi; onu babasına götür.', 'quest', 5000)
  }
}
