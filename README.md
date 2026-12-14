# Şeytanın Tahtı

**DOT311 — Kahraman Takım Kurucu final projesi**

Tema: Devil’s Desk / Şeytanın Masası. Oyuncu ruh sözleşmelerini inceleyip sınırlı
kapasiteli bir takım kuracak. Bu depo günlük, anlamlı geliştirme adımlarıyla ilerler.

## Güncel durum: 1. gün

- Expo + TypeScript başlangıç yapısı.
- Kömür, bordo, altın ve fildişi tema.
- Bu proje için hazırlanmış **geçici taht görseli**.
- Karşılama → Karakterler / Takımım sekmeleri → detay önizlemesi.
- Tekrar kullanılabilir `AppButton` bileşeni.
- Ayrıntılı [kod açıklaması](docs/KODLAR_ADIM_ADIM.md).

Bu ilk sürüm bir geliştirme iskeletidir. Gerçek karakterler ve filtreler 2. gün;
Context, statlar, takım işlemleri ve puan 3. gün; AsyncStorage, son görsel ve
teslim kontrolleri 4. gün eklenecek. Ekranlardaki 1. gün açıklamaları finalde kaldırılacak.

## Bağlantılar

- [GitHub deposu](https://github.com/havvamelikeyaprak456-bit/Seytanin-Tahti)
- [Figma tasarımı](https://www.figma.com/design/UFM2NP1yg2jk0ppEGEeyXc/Untitled?node-id=0-1&t=mXJ5HGGCWD70UiRy-1)
- [Hocanın karakter JSON kaynağı](https://gist.githubusercontent.com/canmese/b342a0ac9755ad2637aeee42aef67dbb/raw/0f9ac3a7be53c31afcbfe51e56e200b13a944821/game-data.json)

Figma tasarımını öğrenci hazırlıyor. Bugünkü arayüz geçicidir; son tasarım ve
öğrencinin göndereceği görsel 4. gün uygulanacak. Figma dosyasının içeriği veya
tamamlanma durumu bu sürümde doğrulanmış sayılmaz.

## Öğrenci ve kişisel kural

- Ad-soyad: **onay bekleniyor** (GDD'de Yavuz Selim Yaprak yazıyor).
- Öğrenci numarası: **onay bekleniyor**.
- Kapasite ve ağırlıklı stat: öğrenci numarası doğrulandıktan sonra belirlenecek.
- Varsayılan kapasite/ağırlık seçilmedi. Örnek ekrandaki 0 puan bir hesaplama sonucu değil,
  boş takım taslağıdır.

## Çalıştırma

Node.js 24 LTS ve telefonda Expo SDK 58 destekli Expo Go ile:

```sh
npm ci
npm start
```

Bilgisayar ve telefon aynı Wi-Fi ağına bağlıyken terminaldeki QR kodu okutun.
WebStorm'da açılacak klasör doğrudan **Seytanin-Tahti** klasörüdür.

Tarayıcı önizlemesi:

```sh
npm run web
```

Kod kontrolü:

```sh
npm run lint
npm run typecheck
```

Sürümler: Expo 58.1.3, Expo Router 58.1.0, React 19.3.0, React Native 0.88.2,
TypeScript 6.0.3. Kesin bağımlılıklar `package-lock.json` ile sabitlenir.

## Günlük plan

| Gün | İş |
| --- | --- |
| 1 | Kurulum, geçici tema/görsel, dört ekranın gezinme iskeleti, açıklamalar |
| 2 | useEffect + fetch, veri doğrulama, HeroCard + FlatList, ad ve rol filtresi |
| 3 | StatBar, kişisel kural ve puan testleri, Context, takım ekleme/çıkarma |
| 4 | AsyncStorage, öğrencinin son görseli/Figma uyarlaması, cihaz ve teslim kontrolleri |

[Ayrıntılı gün planı](docs/DORT_GUNLUK_PLAN.md). İlgili günün işleri gerçekten
tamamlanınca o günün commitleri gönderilecek. Gelecek günlerin rehberleri,
tamamlanmış proje sürümleri olarak sunulmaz.

## Yapay zekâ kullanım beyanı

1. gün: OpenCode üzerinden AI desteğiyle proje kurulumu, tema ve gezinme iskeleti,
geçici SVG/PNG görseli, dokümantasyon ve hata giderme hazırlandı. Figma tasarımı
öğrenci tarafından hazırlanıyor. Sonraki günlerde kullanılan desteğin kapsamı bu
bölümde güncellenecek.

## Görsel kaynakları

- `assets/images/temporary-throne.svg`: Bu proje için kodla çizilmiş geçici çalışma.
- `assets/images/temporary-throne.png`: Aynı SVG'nin React Native için PNG çıktısı.
- Karakter bilgileri ve görselleri 2. gün hocanın JSON kaynağından alınacak.
- Final görseli henüz teslim edilmedi; 4. gün kaynak bilgisiyle eklenecek.
