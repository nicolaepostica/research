# Prototip: joc Phaser („Domino City”), timp și probleme

- **Data:** 2026-12-01
- **Sursă:** experiment propriu. Cod în [`sources/prototip-domino-city/`](../../sources/prototip-domino-city/) (`index.html` = jocul, `test.mjs` = test automat cu puppeteer)
- **Categorie:** apps
- **Tag-uri:** #phaser #matter-js #prototip #capacitor #admob #game-dev #claude-code

> Verifică pipeline-ul din [nota despre jocul Android](2026-12-01-joc-android-reclame-promo-video.md), pe mecanica #6 din [ideile de mecanici](../topics/2026-12-01-idei-mecanici-hybrid-casual.md).

## Rezumat (TL;DR)

- **Prototipul jucabil în browser a fost gata în câteva minute:** Phaser 3.88 + fizică Matter.js, un singur fișier HTML de ~90 de linii, vertical 1080×1920, 2 niveluri. Mecanica: plasezi piese (număr limitat), apeși ÎMPINGE, iar lanțul trebuie să doboare toate țintele.
- **Testat automat** în Chrome headless (puppeteer): 0 erori JS. Scenariul „near-miss” (prima țintă cade, a doua nu → „Aproape…”) și scenariul câștigător („NIVEL TRECUT!”) funcționează.
- **Mecanica confirmă ipoteza video-friendly:** reacția în lanț și ratarea la limită arată exact ca materialul pentru Shorts. Asta e o observație din capturi, nu e testat pe public.
- **Ce NU s-a putut face aici:** **APK + AdMob + test pe telefon**. Niciun dispozitiv conectat la `adb`, fără Android SDK, iar JDK 25 e prea nou pentru o parte din toolchain-ul Android/Gradle. Pașii sunt mai jos.

## Note detaliate

### Ce s-a făcut

| Pas | Rezultat | Timp (ceas) |
|---|---|---|
| Phaser descărcat (CDN, 1,2 MB) + cod joc | `index.html`, scena Play, niveluri, UI, verdict | ~1 min (plus scrierea de către agent) |
| Test automat (puppeteer-core + chrome-headless-shell de la Remotion) | capturi build / run / final, stare citită din `window.__game` | ~1 min |
| 3 iterații de tuning al fizicii | v1: lanțul se oprea (piese prea stabile). v2: near-miss corect. v3: verdict corect (cronometrul era prea scurt în headless) | ~2 min |

### Probleme și lecții

1. **Fizica de domino cere tuning:** densitate și frecare mici, piese înalte și subțiri (26×210), forță de împingere moderată. Primele valori „rezonabile” nu au mers.
2. **Verdictul nu se bazează pe un timp fix**, ci pe „toate țintele au căzut” plus un timeout. În headless sau pe telefoane slabe, simularea rulează mai încet.
3. **Testarea automată e posibilă și pentru jocuri:** cu un hook `window.__game` + click-uri simulate, agentul poate verifica singur nivelurile. Util pentru generarea și validarea a zeci de niveluri.

### Pașii rămași pentru Android (de rulat pe o mașină cu telefon)

```bash
# 1) proiect Capacitor în jurul jocului
npm init -y && npm i @capacitor/core @capacitor/cli @capacitor/android
npx cap init "Domino City" ro.example.dominocity --web-dir=www   # copiezi index.html + phaser.min.js în www/
npx cap add android
# 2) AdMob (plugin Capawesome, Next-Gen SDK) – rewarded „încă o piesă” + interstitial între niveluri
npm i @capawesome/capacitor-admob   # numele exact al pachetului: vezi capawesome.io/docs/sdks/capacitor/admob
npx cap sync android
# 3) build și test pe dispozitiv (Android Studio sau linia de comandă)
#    cerințe: Android SDK + JDK 21 (nu 25), telefon cu USB debugging
npx cap run android
```

Riscuri de urmărit pe dispozitiv: ecran alb sau texturi stricate în WebView, raportate pe [forumul Phaser](https://phaser.discourse.group/t/phaser-3-capacitor-android-apk-white-screens-texture-rendering-failures-and-orientation-issues/15571). Performanța Matter.js cu multe corpuri pe telefoane ieftine.

## Idei aplicabile

1. **Test video înainte de APK:** clip de 10–15 s din prototipul web (reacția în lanț + near-miss) pe TikTok/Shorts. Măsurăm watch time-ul și comentariile („unde-l descarc?”) înainte de a investi în Android.
2. **Generare de niveluri cu agentul:** niveluri ca JSON (ținte, piese, obstacole) + testul automat care verifică dacă fiecare nivel e rezolvabil. Agentul poate produce și valida 50 de niveluri.
3. **Monetizare în mecanică:** rewarded video = „+1 piesă” sau „vezi soluția”, exact momentul de după un „Aproape…”.

## Întrebări deschise / următorii pași

- [ ] Build APK Capacitor + AdMob (rewarded) și test pe un telefon real (necesită Android SDK, JDK 21 și dispozitiv)
