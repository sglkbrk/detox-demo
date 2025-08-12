# React Native Detox Demo

## Proje Hakkında

Bu proje, React Native ile geliştirilmiş basit bir mobil uygulama örneğidir.  
Uygulama temel olarak üç ana ekran içerir:

- **Login Ekranı:** Kullanıcı adı ve şifre ile giriş yapılır.  
- **Listeleme Ekranı:** Giriş sonrası mevcut kayıtların listesi görüntülenir.  
- **Kayıt Ekleme Ekranı:** Yeni kayıt eklemek için kullanıcıya form sunar.

Proje, **Expo Bare Workflow** ile oluşturulmuş ve native yapı desteği sağlanmıştır.  
Amaç, Detox ile uçtan uca (E2E) testlerin nasıl yazılacağını ve çalıştırılacağını göstermek.

---

## Teknolojiler

- React Native (TypeScript)  
- Expo Bare Workflow  
- Detox (E2E Test Otomasyonu)  
- Jest (Test Koşucu)  
- React Navigation  

---

## Kurulum

```bash
npm install
npx expo prebuild
yarn ios   # veya yarn android
```

## Detox Kurulumu

```bash
npm install --save-dev detox jest
```

## Test Yazma

- e2e/starter.test.js dosyasında temel testler bulunur.
- Bileşenlerde testID kullanımı önemlidir.

## Test Çalıştırma
Önce build alın:
```bash
yarn detox-build-ios
# veya
yarn detox-build-android
```
Testleri çalıştır:
```bash
yarn detox-ios
# veya
yarn detox-android
```