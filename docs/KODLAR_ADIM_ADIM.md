# Şeytanın Tahtı — Kodları adım adım öğrenme dosyası

Bu dosya **1. gün yazılmış bütün kaynak dosyalarını ve kullanılan yapıların
görevini** açıklar. Sonraki gün yeni kod eklendiğinde ilgili bölüm de genişletilecek.
Bugünkü kodda API, Context ve AsyncStorage henüz yoktur; bunlar ileriki günlere aittir.

## 1. Kod çalışınca hangi sıra izlenir?

1. `npm start`, `package.json` içindeki `start` komutunu çalıştırır.
2. `expo start --go` Metro geliştirme sunucusunu başlatır ve QR kod üretir.
3. Expo Go projeyi açar. `main: expo-router/entry` giriş dosyasını seçer.
4. Expo Router `src/app/_layout.tsx` dosyasını okuyarak kök Stack'i kurar.
5. İlk adres `/` olduğundan `src/app/index.tsx` karşılama ekranı görünür.
6. Takımını Kur'a dokununca `router.replace('/heroes')` çalışır.
7. `/heroes`, `(tabs)/heroes.tsx` dosyasını açar. Parantezli klasör adrese eklenmez.
8. Aynı gruptaki `team.tsx` ikinci sekmedir. Sekmelere dokunarak geçilir.
9. Önizleme butonu `/hero/preview` rotasına yalnızca bir `id` gönderir.
10. `hero/[id].tsx`, `useLocalSearchParams` ile bu değeri okur.

## 2. Temel kelimeler

- `import`: Başka dosya/paketteki işlev veya bileşeni alır.
- `export`: Bir tanımı başka dosyaların kullanmasına açar.
- `export default`: Bir ekranın ana bileşenini dışa verir; Expo Router bunu arar.
- `function`: Bir iş yapan veya JSX döndüren fonksiyon.
- `return`: Ekranda gösterilecek JSX'i döndürür.
- `const`: Yeniden atanmayan yerel değişken/tanım.
- `type`: TypeScript'te hangi alanların hangi türde olacağını belirtir.
- `string`: Metin; `boolean`: `true` veya `false`.
- `() => void`: Parametre almayan, kullanılması gereken bir sonuç döndürmeyen fonksiyon.
- `{ ... }`: JSX içinde JavaScript değeri veya nesne.
- `[...]`: Dizi; `style={[a, b]}` birden fazla stili sırayla uygular.
- `koşul && değer`: Koşul doğruysa sağdaki kısmı kullanır.
- `koşul ? a : b`: Doğruysa a, yanlışsa b seçilir.

## 3. package.json

- `name`: npm proje adı; teknik ad Türkçe karaktersizdir.
- `version: 0.1.0`: Bugünkü geliştirme sürümü.
- `private: true`: Yanlışlıkla npm paket deposuna yayımlamayı engeller;
  GitHub deposunun görünürlüğünü belirlemez.
- `main: expo-router/entry`: Açılış işini Expo Router'a verir.
- `scripts`: Terminalden çalıştırdığımız kısayollar.
  - `start`: Expo Go sunucusu.
  - `android`: Expo Go ile Android hedefini açmayı dener.
  - `web`: Tarayıcı önizlemesi.
  - `lint`: Expo'nun ESLint kontrolü.
  - `typecheck`: TypeScript'in tür kontrolü, dosya çıktısı üretmez.
- `dependencies`: Uygulamanın çalışması için gereken paketler.
  - `expo`: Expo araçları ve mobil çalışma ortamı.
  - `expo-router`: Dosya tabanlı gezinme.
  - `react`: Bileşenlerin temeli.
  - `react-native`: View, Text, Image, Pressable gibi mobil bileşenler.
  - `react-native-safe-area-context`: Çentik ve sistem çubuklarına göre güvenli alan.
  - `react-native-screens`: Native ekran altyapısı.
  - `expo-status-bar`: Saat/pil çubuğunun açık-koyu simge rengi.
  - `expo-constants`, `expo-linking`: Expo çalışma bilgileri ve bağlantı altyapısı.
  - `expo-font`, `expo-splash-screen`: Expo/Router'ın font ve açılış altyapısı.
  - `react-dom`, `react-native-web`: Aynı arayüzün tarayıcı önizlemesi.
- `devDependencies`: Geliştirme araçları; TypeScript, React türleri ve ESLint.

`package-lock.json`, npm tarafından üretilir. Kurulan paketlerin kesin sürümlerini ve
bağımlılık ağacını kaydeder. Elle düzenlenmez; başka bilgisayarda `npm ci` bununla kurar.

## 4. app.json

- `name`: Expo Go'da görülen Şeytanın Tahtı adı.
- `slug`: Expo'nun teknik proje adı.
- `version`: Uygulama sürümü.
- `orientation: portrait`: Dikey mobil yön.
- `scheme`: Uygulamaya özel bağlantı öneki.
- `userInterfaceStyle: dark`: Koyu görünüm tercihi.
- `plugins: ['expo-router']`: Expo Router yapılandırmasını etkinleştirir.
- `typedRoutes`: Yanlış rota adlarının editörde/tür kontrolünde yakalanmasına yardım eder.
- `web.bundler: metro`: Web önizlemesinde Metro kullanılır.

## 5. tsconfig.json, ESLint ve .gitignore

`extends: expo/tsconfig.base`, Expo'nun TypeScript ayarlarını temel alır.
`strict: true`, tür hatalarını daha erken gösterir.
`@/* → ./src/*` sayesinde `../../theme/theme` yerine `@/theme/theme` yazabiliriz.
`include`, hangi dosyaların tür kontrolüne gireceğini belirtir.

`eslint.config.js`: Expo'nun hazır kod kurallarını yükler. `dist/*` kontrol dışıdır,
çünkü orası üretilen çıktıdır. Bu dosyada Node'un `require` yazımı kullanılır.

`.gitignore`: node_modules, Expo önbelleği, derleme çıktıları, editör ayarları ve
yerel anahtarlar depoya gönderilmez. Kaynak kodlar ve kilit dosyası gönderilir.

## 6. src/theme/theme.ts

Uygulamanın ortak renk, boşluk ve başlık fontunu tek nesnede toplar.
`theme.colors.primary`, ana butonların bordo rengidir. `gold` altın,
`parchment` fildişi yazı rengidir. Stat/zorluk renkleri gelecekte kullanılmak üzere adlandırıldı.

`Platform.select` işletim sistemine uygun font seçer: iOS'ta Georgia,
Android'de serif, tarayıcıda Georgia/serif. Yeni bir font dosyası indirilmiyor.

Renk değiştirirken bütün ekranlara bakmak yerine bu dosyada tek değer değiştirilir.

## 7. src/config/project.ts

`project` nesnesi uygulama başlığı, tema adı, geliştirme aşaması ve Figma bağlantısını tutar.
`studentName` ve `studentNumber` bilerek boştur; kullanıcı doğru bilgiyi henüz onaylamadı.
Bu alanlardan rastgele kapasite/puan kuralı üretilmez. Kişisel kural 3. gün bağlanacak.

## 8. src/components/AppButton.tsx

Bu bileşeni bir kez yazıp her ekranda farklı iş için kullanıyoruz.

```tsx
<AppButton title="Takımını Kur" onPress={() => router.replace('/heroes')} />
```

`AppButtonProps` şu alanları tanımlar:

- `title: string`: Butonda yazacak metin.
- `onPress: () => void`: Dokununca yapılacak iş. Davranışı butonun kendisi değil,
  onu kullanan ekran belirler.
- `disabled?: boolean`: Soru işareti alanın isteğe bağlı olduğunu söyler.
- `secondary?: boolean`: İkincil buton görünümü.

Fonksiyon başlığındaki `disabled = false`, değer verilmezse butonun aktif olmasını sağlar.
`Pressable` dokunmayı algılar. `onPress={onPress}` gelen fonksiyonu ona iletir.
Parantez yazılmadığı için ekran çizilirken değil dokununca çalışır.

`accessibilityRole="button"`, ekran okuyucuya bunun buton olduğunu söyler.
`accessibilityState={{ disabled }}` pasif durumunu bildirir.
`disabled={disabled}` gerçek dokunmayı engeller; yalnızca soluk göstermekle kalmaz.

`style={({ pressed }) => [...]}` o an basılı olup olmadığını alır.
Önce normal stil, varsa ikincil stil, basılı stil ve pasif stil uygulanır.
`opacity` saydamlığı değiştirir. `minHeight: 52` dokunma alanına alt sınır verir.
`Text` içindeki `{title}` kullanıcıya metni gösterir.

## 9. src/components/StageNote.tsx

`StageNote` tekrar kullanılan bir bilgi kutusudur. `children: string`, etiketin
arasına yazdığımız açıklamanın metin olmasını ister:

```tsx
<StageNote>Gerçek karakter verileri 2. gün eklenecek.</StageNote>
```

Kutuda önce 1. gün başlığı, sonra açıklama gösterilir. Kullanıcıya bir taslak
özelliği tamamlanmış gibi göstermemek için kullanıldı. Finalde bu kutular kaldırılacak.

## 10. src/styles/screenStyles.ts

Ekranların ortak StyleSheet nesnesidir. `StyleSheet.create` düzenli stil tanımları üretir.

- `screen.flex: 1`: Ekrana ayrılan alanı doldurur.
- `content.padding`: İç kenarlardan 16 birim uzaklık.
- `content.flexGrow: 1`: Kısa içerikte de kaydırma gövdesinin boş alanı doldurmasını sağlar.
- `heading`: Ortak 28 birim serif başlık.
- `text.lineHeight`: Satır aralığı.
- `card`: Yüzey rengi, çerçeve, boşluk ve yuvarlatılmış köşeler.
- `divider`: İki buton arasında 16 birim boş bir View.

React Native'de sayılara `px` eklenmez. Stil adları camelCase'tir: `backgroundColor` gibi.

## 11. src/app/_layout.tsx — Kök gezinme

`Stack` ekranları üst üste koyar. Karşılama, sekme grubu ve detay bu yığındadır.
`StatusBar style="light"`, koyu zeminde saat/pil simgelerinin açık görünmesini sağlar.
`<>...</>` bir Fragment'tir; fazladan görünür kutu eklemeden iki bileşeni gruplar.

`screenOptions`, bütün ekranların ortak başlık ve gövde rengini belirler.
`Stack.Screen name="index"`, karşılama ekranının ayarlarını seçer.
`headerShown: false`, karşılama ve sekme grubundaki fazladan başlığı gizler.
`hero/[id]` detay rotası için başlık **Ruh Sözleşmesi** olur.

Expo Router gezinme kapsayıcısını kendisi oluşturduğu için elle bir
`NavigationContainer` daha eklemiyoruz.

## 12. src/app/index.tsx — Karşılama

`SafeAreaView`, içeriği çentik ve sistem alanlarından korur.
`ScrollView`, küçük ekranda içerik sığmazsa kaydırılmasını sağlar.
`contentContainerStyle`, içteki metin/resim/butonların yerleşimini ayarlar.

`project.title`, başlığı yapılandırma dosyasından okur.
`Image source={require('../../assets/images/temporary-throne.png')}` projedeki
yerel PNG'yi paketler. Bu yol `src/app` klasöründen iki kez yukarı çıkarak kökteki assets'e gider.
`resizeMode="contain"`, resmi kırpmadan mevcut alana sığdırır.
`aspectRatio: 1`, kare oran; `maxHeight: 300`, resmin çok büyümesini engeller.
`accessibilityLabel`, görseli ekran okuyucuya tarif eder.

`router.replace('/heroes')`: Karşılama ekranını geçmişte bırakmadan karakterler
sekmesine gider. Telefonun geri tuşu kullanıcıyı yeniden giriş ekranına taşımamalıdır.

## 13. src/app/(tabs)/_layout.tsx — Alt sekmeler

`Tabs`, Karakterler ve Takımım için alt menüyü kurar.
Parantezli `(tabs)` klasörü adrese yazılmaz; `/heroes` ve `/team` adresleri oluşur.
`tabBarStyle` alt barın yüzey/çerçeve rengini,
`tabBarActiveTintColor` seçilen sekmenin rengini belirler.

`Tabs.Screen name="heroes"`, aynı klasördeki heroes.tsx dosyasını hedefler.
`tabBarIcon` bir fonksiyondur; gelen `color` ve `size` ile küçük bir Text simgesi çizer.
Bugün ek ikon paketi yerine basit metin simgeleri kullanıldı. Figma son hâline göre değişebilir.

## 14. src/app/(tabs)/heroes.tsx — Karakterler taslağı

Gerçek karakter verisi bugün henüz çekilmiyor. Bu yüzden örnek kahraman adları/statları
kaynak koda yazılmadı. Bilgi kutusu ve kart alanı 2. gün API listesiyle değişecek.

`edges={['top', 'left', 'right']}`, güvenli alanı bu kenarlara uygular. Alt kenarı
sekme çubuğu yönetir; gereksiz çift boşluk oluşmaz.

Önizleme eylemi:

```tsx
router.push({ pathname: '/hero/[id]', params: { id: 'preview' } })
```

`push`, yeni ekranı yığına ekler. `pathname`, dinamik rota dosyasını belirtir.
`params` içinde yalnızca `id` vardır. Bugünkü `preview` bir gerçek karakter id'si
değil, iskelet kontrolü içindir; 2. gün API'deki sayısal id ile değişecek.

`router.navigate('/team')`, var olan Takımım sekmesini seçer.

## 15. src/app/(tabs)/team.tsx — Boş takım taslağı

Başlık, 0 puan ve boş takım mesajını gösterir. Bugünkü `0` bir iskelet metnidir;
gerçek hesap 3. gün seçili id'lerden türetilecek.
`Kitaba Dön`, `router.navigate('/heroes')` ile liste sekmesini seçer.
Kapasite gösterilmedi çünkü öğrenci numarasına göre henüz kesinleşmedi.

## 16. src/app/hero/[id].tsx — Detay önizlemesi

Köşeli parantezli dosya adı, adreste değişebilen bir parçayı temsil eder.

```tsx
const { id } = useLocalSearchParams<{ id: string }>();
```

`useLocalSearchParams`, açık ekranın parametrelerini verir. Süslü parantezle
`id` alanını ayırırız; bu işleme destructuring denir. TypeScript türü id'nin metin
olduğunu belirtir. Gerçek API'deki sayısal id ile karşılaştırırken ileride `Number(id)` kullanılacak.

`id === 'preview' ? ... : ...`, önizleme ile başka adresi ayırır.
Bugün rastgele bir id verilse de veri varmış gibi kahraman gösterilmez.

Geri düğmesinde:

```tsx
router.canGoBack() ? router.back() : router.replace('/heroes')
```

Geçmiş varsa bir önceki ekrana döner. Detay doğrudan bağlantıyla açılıp geçmiş
yoksa kullanıcıyı kitaba yönlendirir. Böylece geri düğmesi boşta kalmaz.

Takıma Ekle bugün `disabled` durumundadır; henüz takım işlevi yazılmadı.
`onPress={() => {}}` zorunlu prop türünü karşılayan, bugün iş yapmayan fonksiyondur.
3. gün bu yer Context'teki gerçek ekle/çıkar işleviyle değişecek.

## 17. assets/images/temporary-throne.svg ve PNG

SVG bir metin dosyasıdır. `viewBox="0 0 720 720"` çizimin koordinat alanıdır.
`rect` dikdörtgen, `circle` daire, `ellipse` elips, `path` özel şekiller çizer.
`fill` dolgu, `stroke` çizgi rengidir. `defs` içinde tanımlanan renk geçişleri
`url(#halo)` gibi adlarla çağrılır. Şekiller taht, mumlar, boynuzlu silüet ve kitabı oluşturur.

React Native'in standart Image bileşeni için SVG, PNG'ye dönüştürüldü.
Uygulama PNG'yi kullanır; SVG düzenlenebilir kaynak olarak saklanır.
Bu resim son gün öğrencinin verdiği görselle değiştirilecek. Yeni dosya eklenip
karşılamadaki `require` yolu güncellenecek; kaynak/izin bilgisi README'ye yazılacak.

## 18. Kendin deneme

1. `project.ts` içinde başlığı değiştirip kaydet; karşılamanın değiştiğini gör.
2. `theme.ts` içinde `primary` rengini değiştir; butonların birlikte güncellendiğini gör.
3. `AppButton` içinde `minHeight` değerini değiştir; dokunma alanını gözle.
4. Detay önizlemesini açıp geri dön; karakterler sekmesinin yeniden göründüğünü kontrol et.
5. Bu denemeleri final tasarımını değiştirmeden önce geri al.

## 19. Sonraki günler için bu dosyaya eklenecek bölümler

2. gün: useEffect, fetch, response.ok, veri doğrulama, useState, FlatList,
HeroCard, TextInput ve birleşik filter.

3. gün: createContext/useContext, teamIds, önceki state üzerinden ekleme,
kapasite/tekrar engeli, reduce ile puan, StatBar, takım ekranı.

4. gün: AsyncStorage okuma/yazma, hydration, eski kaydı koruma, hatada yeniden
deneme, son görselin yolu, cihaz testleri ve sunum provası.

Bu bölümler henüz yazılmış kod gibi sunulmaz; ilgili kod gerçekten eklendiğinde
aynı dosyada örnekleriyle anlatılacak.
