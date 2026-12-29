# Rehberlik Paneli

Çocuk çizimlerini haftalık olarak izleyen, rehber öğretmenlere yönelik karar destek prototipi. Tanı koymaz; öğretmenin dikkatini çekebilecek eğilimleri gösterir.

- Android uygulamasında analiz telefonda yapılır, uygulamanın internet izni yoktur.
- Bu depoda çocuk çizimi, öğrenci bilgisi ve eğitilmiş model dosyası bulunmaz.
- Uygulamadaki örnek öğrenciler, puanlar ve çizimler kurgusaldır.

## Klasörler

- `index.html`, `cekirdek.js`, `uygulama.js`: Tarayıcıda açılan tanıtım sürümü. Örnek verilerle çalışır; model dosyası yüklenmeden yeni çizim için yapay zeka tahmini üretmez.
- `app.zip`: Android uygulamasının kaynak kodu.

## APK

Her yüklemede GitHub Actions APK'yı derler: **Actions → son çalışma → Artifacts → RehberlikPaneli-apk**.

Uygulama ilk açıldığında **Model ve veri → Model dosyası seç** ile model dosyası bir kez seçilir.

## Android paketini indirme

1. Üstteki **Actions** sekmesini açın ve soldan **APK derle** iş akışını seçin.
2. En üstteki yeşil işaretli çalışmaya tıklayın.
3. Sayfanın altındaki **Artifacts** bölümünden paketi indirin. (GitHub'a giriş yapmak gerekir.)
4. İnen zip dosyasını açın, içindeki `.apk` dosyasını Android telefona kurun.

Paket telefonlarda kapsamlı olarak denenmemiştir. Kurulum gerektirmeyen web tanıtımı:
https://rehberlik-paneli-proje.github.io/rehberlik-paneli/
