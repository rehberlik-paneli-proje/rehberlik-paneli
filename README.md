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
