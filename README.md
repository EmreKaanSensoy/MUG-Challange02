# MUG-Challenge-02 | Anne ve Bebek Bakım Takip Uygulaması

![Uygulama Logosu](https://img.shields.io/badge/Status-Development-green)
![Tech Stack](https://img.shields.io/badge/Tech-Expo_|_React_Native_|_TypeScript-blue)

Bu proje, annelerin hem kendi psikolojik durumlarını takip edebileceği hem de bebeklerinin beslenme düzenini kolayca kaydedebileceği modern bir mobil uygulama prototipidir. Tıbbi güvenilirlik hissi veren bir tasarım diliyle (Medical Green & Trust Blue) geliştirilmiştir.

## 🌟 Öne Çıkan Özellikler

### 1. Dinamik Dashboard (Ana Sayfa)
- **Kişiselleştirilmiş Karşılama:** Kullanıcıya özel selamlama ve tarih bilgisi.
- **Duygu Durumu Takibi:** İnteraktif emoji slider ile günlük mod kaydı.
- **Günlük Notlarım:** Bebek ve anne için günün önemli anlarını kaydedebileceğiniz dijital günlük.
- **Hızlı Erişim:** PANAS testi ve Besleme takibi sayfalarına anında ulaşım.

### 2. Besleme Takibi (Feeding Tracker)
- **Çoklu Mod Desteği:** Meme, Biberon ve Mama seçenekleri.
- **Detaylı Biberon Kaydı:** Özel modal penceresi üzerinden miktar (mL) ve süre (dk) seçimi.
- **Geçmiş Kayıtlar:** Önceki besleme işlemlerinin zaman ve miktar bazlı listelenmesi.

### 3. Psikolojik Değerlendirme (PANAS Testi)
- **Duygu Analizi:** Son 24 saat içindeki ruh halini ölçen 5 temel madde (İlgili, Sıkıntılı, Heyecanlı, Güçlü, Suçlu).
- **Özel Slider Bileşenleri:** Hassas puanlama için tasarlanmış sürgüler.

## 🎨 Tasarım ve Mimari

Uygulama, **Material 3** ve **iOS Human Interface Guidelines** prensiplerinden ilham alınarak tasarlanmıştır:
- **Renk Paleti:** `#2D6A4F` (Medical Green) ve `#0077B6` (Trust Blue).
- **Tipografi:** Modern ve okunabilir yazı tipi hiyerarşisi.
- **Bileşenler:** `MoodSlider` ve `PanasSlider` gibi projeye özel, yeniden kullanılabilir UI bileşenleri.
- **Mimarisi:** Expo Router kullanılarak geliştirilmiş, sürdürülebilir dosya tabanlı yönlendirme yapısı.

## 🛠️ Teknolojiler

- **Core:** React Native, Expo
- **Navigasyon:** Expo Router (File-based routing)
- **Dil:** TypeScript
- **Stil:** Vanilla StyleSheet (Custom Theme System)
- **İkonlar:** @expo/vector-icons (Ionicons)
- **UI Kontrolleri:** @react-native-community/slider

## 📺 Tanıtım Videosu

Uygulamanın kullanım özelliklerini ve arayüzünü aşağıdaki videodan izleyebilirsiniz:

[Tanıtım Videosunu İzle (YouTube Shorts)](https://youtube.com/shorts/SREXp2dw0hc?si=Kb8hCAHNEGFClJJs)

## 📦 APK Dosyası

Uygulamanın kurulabilir Android paketine (APK) aşağıdaki yoldan ulaşabilirsiniz:

`android/app/build/outputs/apk/debug/app-debug.apk`

## 🚀 Başlangıç

Projeyi yerel makinenizde çalıştırmak için aşağıdaki adımları izleyin:

1. **Bağımlılıkları Yükleyin:**
   ```bash
   npm install
   ```

2. **Uygulamayı Başlatın:**
   ```bash
   npx expo start
   ```

3. **Çalıştırma Seçenekleri:**
   - QR kodu taratarak **Expo Go** uygulamasında açabilirsiniz.
   - `a` tuşuna basarak **Android Emulator** üzerinde çalıştırabilirsiniz.
   - `i` tuşuna basarak **iOS Simulator** üzerinde çalıştırabilirsiniz.

## 📁 Proje Yapısı

```text
├── app/               # Sayfa bileşenleri ve yönlendirme
│   ├── (tabs)/       # Alt navigasyon sekmeleri
│   ├── feeding.tsx    # Besleme takip ekranı
│   └── panas.tsx      # Psikolojik test ekranı
├── components/        # Yeniden kullanılabilir UI bileşenleri
├── constants/         # Tema, renk ve stil sabitleri
└── assets/            # Görsel ve medya dosyaları
```

---
*Bu proje MUG Challenge 02 kapsamında geliştirilmiştir.*