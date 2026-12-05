# Yeni Bolt Hesabına Taşıma Rehberi

Projeyi başka bir Bolt hesabına yüklediğinizde Bolt, `supabase/migrations/` klasöründeki migration dosyalarını sırayla çalıştırır.

## Taşıma Sonrası "Failed to fetch" Hatası (En Sık Sorun)

Bu proje bir hesaptan diğerine taşındığında kayıt/girişte "Failed to fetch" hatası çıkarsa, nedeni neredeyse her zaman şudur: **kodun içine gömülü veritabanı proje adresi/anahtarı, taşıma sonrasındaki gerçek projeyle eşleşmiyor.** (Örn. eski proje kapatılmış ya da yeni hesap yeni bir veritabanı projesi açmış.)

### Teşhis (30 saniye)

1. `src/lib/supabase.ts` dosyasının ilk satırlarındaki `FALLBACK_URL` ve `FALLBACK_ANON_KEY` değerlerini okuyun.
2. Proje kökündeki `.env` dosyasındaki `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY` değerleriyle karşılaştırın.
3. İkisi de aynı proje adresini (`https://<ref>.supabase.co`) gösteriyorsa sorun burada değildir; farklı gösteriyorsa sorun budur.

### Çözüm

`src/lib/supabase.ts` içindeki `FALLBACK_URL` ve `FALLBACK_ANON_KEY` değerlerini, `.env` dosyasındaki `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY` değerleriyle birebir aynı yapın. Aynı sabitler uygulamanın her yerinde `@/lib/supabase` üzerinden merkezi olarak kullanılır; başka dosyada `import.meta.env` ile ayrı anahtar KALMADIĞINDAN emin olun (tüm kaynakta `import.meta.env` araması yapıp yalnızca `src/lib/supabase.ts`'de kalmalı). Ardından projeyi yeniden derleyin ve derlenen dosyada yeni proje adresinin gömülü olduğunu doğrulayın.

Uygulama giriş ekranındaki "Bağlantıyı test et" düğmesi bu durumu kendisi ayrıştırır: "Sunucuya ulaşıldı ancak anahtar reddedildi (Invalid API key)" mesajı görürseniz yukarıdaki eşleşme sorunu kesinleşmiştir.

### Hesap Değişince Veriye Dikkat

Taşıma sonrası yeni hesap genellikle yeni bir veritabanı projesi açar; eski projedeki kullanıcı hesapları ve kelimeler otomatik taşınmaz. Eski veriler gerekliyse, eski projenin adresi/anahtarı koddan silinmemeli ve o proje ayakta tutulmalıdır.

### Bolt'a Yapıştırılacak Hazır Mesaj

> Uygulamada kayıt/girişte "Failed to fetch" hatası alıyorum. Sunucu ve veritabanı sağlam. Lütfen yalnızca bağlantıyla ilgili dosyalara dokun, hiçbir özelliği değiştirme:
> 1. `src/lib/supabase.ts` içindeki `FALLBACK_URL` ve `FALLBACK_ANON_KEY` sabitlerini, `.env` dosyasındaki `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY` değerleriyle güncelle.
> 2. Tüm kaynakta `import.meta.env` araması yap; `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` yalnızca `src/lib/supabase.ts`'de kullanılabilir olmalı, başka dosyalarda varsa merkezi sabitlere çevir.
> 3. `index.html` başındaki service worker/önbellek temizleme script'ini silme.
> 4. Projeyi temizce yeniden derle ve derlenen dosyada proje adresinin gömülü olduğunu doğrula.

## Diğer Bilgiler

## Otomatik Olanlar

- Kullanıcıların kelimeleri ve kelime listeleri oluşturulabilir.
- E-posta onayı olmadan kayıt ve giriş yapılabilir.
- Kelime görselleri için depolama alanı hazırlanır.
- Geri dönüşüm kutusu için silinen kelimeler korunur.
- Öğrenme durumu, doğru-yanlış sayıları ve tamamlanan oyunlar kaydedilir.

## AI Görsel Üretimi

AI görsel üretimi için Supabase Edge Functions bölümündeki mevcut proje secret ayarları kullanılır. Bu ayarlar bulunmuyorsa kullanıcılar görselleri elle yükleyebilir veya görsel adresi ekleyebilir.

## Doğrulama

Yeni hesapta önizlemeyi açtığınızda:

1. Kayıt olun ve tekrar giriş yapın.
2. Bir kelime listesi oluşturup kelime ekleyin.
3. Kelimeye görsel ekleyin.
4. Tüm oyunları ve iki dinleme modunu açıp deneyin.
5. Bir kelimenin tüm 12 oyunu tamamlanmadan otomatik olarak “Öğrenildi” durumuna geçmediğini kontrol edin.
6. Öğrenme durumunu kelime kartından manuel olarak değiştirebildiğinizi kontrol edin.
