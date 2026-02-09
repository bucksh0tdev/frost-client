# frost-client

> Frost için Telegram WebApp arayüzü. Mobil odaklı React UI, gerçek zamanlı oyun akışı ve zengin oyun ekranları. ✨

[![stars](https://img.shields.io/github/stars/bucksh0tdev/frost-client?style=social)](https://github.com/bucksh0tdev/frost-client)
[![issues](https://img.shields.io/github/issues/bucksh0tdev/frost-client)](https://github.com/bucksh0tdev/frost-client/issues)
[![last-commit](https://img.shields.io/github/last-commit/bucksh0tdev/frost-client)](https://github.com/bucksh0tdev/frost-client/commits/main)
[![react](https://img.shields.io/badge/react-18-61dafb)](https://react.dev)
[![tailwind](https://img.shields.io/badge/tailwindcss-3.x-38bdf8)](https://tailwindcss.com)
[![telegram](https://img.shields.io/badge/telegram-webapp-2CA5E0)](https://core.telegram.org/bots/webapps)

## ✨ Öne Çıkanlar
- Telegram WebApp uyumlu mobil arayüz
- Gerçek zamanlı WebSocket bağlantısı
- Clicker, AutoClicker, başarımlar ve kupon ekranları
- Davet sistemi ve liderlik tablosu
- Toast bildirimleri ve animasyonlar

## 🧭 Uygulama Akışı
- Telegram WebApp `initData` → kullanıcı bilgisi
- WebSocket `login` → oyun state alınır
- `ping` → state güncellenir
- UI ekranları: Home, Upgrade, Sorting, Achievements, Coupon

## ⚙️ Kurulum
1. `.env.example` dosyasını `.env` olarak kopyala.
2. Bağımlılıkları yükle.
```bash
npm install
```
3. Uygulamayı başlat.
```bash
npm start
```

## 🔐 Ortam Değişkenleri
- `REACT_APP_API_URL` Backend base URL
- `REACT_APP_WS_URL` Prod WebSocket URL (örn. `wss://domain/websocket`)
- `REACT_APP_WS_DEV_URL` Dev WebSocket URL (örn. `ws://127.0.0.1:3001/websocket`)
- `REACT_APP_TELEGRAM_BOT_URL` Bot oyun URL’i
- `REACT_APP_SHARED_SECRET` Backend ile aynı secret
- `REACT_APP_DEV` `true` veya `false`

## 📁 Proje Yapısı
- `src/game/pages` oyun ekranları
- `src/game/layouts` layout bileşenleri
- `src/utils` oyun helper’ları ve stil dosyaları

## 📸 Ekran Görüntüleri
<p align="center">
  <img src="assets/image_1.jpeg" width="360" />
  <img src="assets/image_2.jpeg" width="360" />
</p>
<p align="center">
  <img src="assets/image_3.jpeg" width="360" />
  <img src="assets/image_4.jpeg" width="360" />
</p>
<p align="center">
  <img src="assets/image_5.jpeg" width="360" />
</p>

## 🤝 Katkı
- Issue açarak öneri bırakabilirsin.
- PR’larda mevcut kod stilini koru.

## 🔗 İlgili Repo
- Backend: `frost-backend`

## 📄 Lisans
- MIT
