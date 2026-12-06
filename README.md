# PlayGround

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Created using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/randomatiyimdigidifjdifigf-hub/PlayGround)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/randomatiyimdigidifjdifigf-hub/PlayGround)

- 🎮 [Open the project](https://go.ondev.store/randomatiyimdigidifjdifigf-hub/PlayGround).
- ✨ [Remix this project](https://go.ondev.store/randomatiyimdigidifjdifigf-hub/PlayGround?remix=1).
- 💻 [Explore the source](https://github.com/randomatiyimdigidifjdifigf-hub/PlayGround).
- 🛠️ [Check build runs](https://github.com/randomatiyimdigidifjdifigf-hub/PlayGround/actions).
- 🐛 [Report an issue](https://github.com/randomatiyimdigidifjdifigf-hub/PlayGround/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/randomatiyimdigidifjdifigf-hub).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
<!-- omgithub:readme:end -->

---

# ♟️ Şah Mat

Tarayıcıda çalışan, tam kurallı ve tek başına oynanabilen satranç oyunu. Harici bir satranç kütüphanesi kullanmaz; kurallar, hamle üretimi ve bilgisayar rakibi projeye dahil özel bir motorla çalışır.

## Özellikler

- Bilgisayara karşı 4 zorluk seviyesi ve yerel iki oyunculu mod
- Tam kurallar: rok, geçerken alma, terfi, şah/mat, pat
- Otomatik beraberlik kontrolleri: 50 hamle, üç tekrar, yetersiz materyal
- Hamle saati, hamle geçmişi, alınan taşlar ve PGN kopyalama
- Geri alma, ipucu, tahta çevirme, inceleme modu ve terfi seçimi
- Masaüstü ve mobil için duyarlı koyu yeşil/altın arayüz

## Çalıştırma

`index.html` dosyasını tarayıcıda açmak yeterlidir. Yerel bir sunucu tercih edilirse:

```bash
python3 -m http.server 3002
```

Ardından `http://localhost:3002` adresini açın.

## Dosyalar

| Dosya | Görev |
| --- | --- |
| `index.html` | Arayüz iskeleti ve SVG taşlar |
| `styles.css` | Duyarlı görsel tasarım |
| `app.js` | Oyun durumu, etkileşimler, saatler ve modaller |
| `engine.js` | Kurallar, SAN/FEN, değerlendirme ve alfa-beta arama |
| `chess-worker.js` | Bilgisayar hamlelerini arka planda hesaplayan Web Worker |
