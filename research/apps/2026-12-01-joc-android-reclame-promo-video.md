# Joc Android cu reclame (și eventual achiziții în joc), promovat prin video scurt

- **Data:** 2026-12-01
- **Sursă:** căutări web din 2026-12-01 (linkuri în text). Ideea vine din `TODO.md`
- **Categorie:** apps
- **Tag-uri:** #mobile-game #android #admob #hybrid-casual #iap #tiktok #shorts #godot #phaser #indie

## Rezumat (TL;DR)

- **Modelul dominant e hybrid-casual:** gameplay simplu ca la hyper-casual, plus progresie și meta, cu venit mixt din reclame și IAP. ARPDAU raportat: ~0,15–0,50 $ la hybrid-casual față de 0,03–0,08 $ la hyper-casual. Cifrele sunt de la vendori, dominate de traficul Tier 1.
- **Reclamele cu cel mai mare eCPM sunt cele cu recompensă** (rewarded video > interstitial > banner). Benchmark global: rewarded ~8–18 $, interstitial ~2,5–5 $. **Nu am găsit eCPM-uri pentru RO/MD**, dar sunt cu siguranță mult sub media globală.
- **Bariera de intrare pe Google Play:** conturile personale noi au nevoie de un **closed test cu minimum 12 testeri timp de 14 zile** înainte de producție. Contul de organizație scapă de această regulă, dar cere D-U-N-S (până la ~30 de zile). Moldova e suportată pentru cont de comerciant și plăți prin transfer bancar în USD, cu un prag minim de 100 $.
- **Video-ul scurt e cel mai ieftin canal de achiziție de jucători pentru un solo dev**, dar studiile de caz virale sunt aproape toate jocuri PC/Steam. Pentru mobil, exemplele organice sunt rare și slab documentate.
- Concluzie (opinie): fezabil ca **experiment cu cost mic** (stack web/Godot + Claude Code), dar „1 joc = venit” e o loterie. Strategia realistă e **mai multe jocuri mici + conținut video despre procesul de creare** (devlog), care se monetizează separat.

## Note detaliate

### 1. Monetizare: ce mix funcționează

| Indicator | Valoare raportată | Sursă / încredere |
|---|---|---|
| ARPDAU hybrid-casual | ~0,15–0,50 $ (o altă sursă: 0,08–0,25 $) | blog-uri de vendori ([Galaxy4Games](https://galaxy4games.com/en/knowledgebase/blog/mobile-game-monetization-trends-2026-what-publishers-and-studios-should-track), [Playio](https://blog.playio.co/arpdau-benchmarks-mobile-games), [GameGrowthAdvisor](https://gamegrowthadvisor.com/blog/2026-04-16-hybrid-casual-game-design-strategy-2026/)). Medie |
| ARPDAU hyper-casual | ~0,03–0,08 $ | aceleași surse |
| Mix IAP/reclame | puzzle/merge ~45 % IAP / 55 % reclame. AppsFlyer: ~35 % IAP, 56 % reclame, 7 % abonament. Sensor Tower: IAP ~59 % la puzzle, ~82 % la action/strategy | [GameGrowthAdvisor](https://gamegrowthadvisor.com/blog/2026-04-02-f2p-monetization-models-comparison-2026/). Medie |
| Retenție | D7 ~15–25 %, D30 ~8–12 % (estimările variază mult) | [Antier](https://www.antier.com/blogs/hybrid-casual-games-vs-hypercasual-whats-driving-higher-retention-ltv-and-revenue-in-2026/), [AppSamurai](https://playbook.appsamurai.com/monetization-playbook). Mică |
| eCPM global | rewarded 8–18 $, interstitial 2,5–5 $ | [Playwire](https://www.playwire.com/blog/admob-ecpm-benchmarks-what-publishers-should-expect). Medie. Ierarhia formatelor e confirmată și de [TopOn 2025 H1](https://mores.toponad.com/reports/TopOn%20Global%20Mobile%20Games%20Monetization%20Report%20_%202025%20H1.pdf) |
| Piața hybrid-casual | ~4,2 mld. $ IAP în 2025, +37 % | Sensor Tower prin [Undrads](https://www.undrads.com/blogs/global-mobile-gaming-app-market-report). Medie |

Practici care reies din surse (și opinie):
- **Rewarded video ca mecanică de joc** („dublează recompensa”, „continuă după ce ai pierdut”) aduce eCPM mare și nu enervează jucătorul.
- Interstitial doar între niveluri, cu frecvență limitată. Bannerele aduc puțin.
- **IAP de bază:** „Remove ads” (2–5 $) + pachete mici de monedă. Pentru un solo dev, IAP-ul complex (gacha, battle pass) nu merită la început.

### 2. Calcul propriu (ipoteze, nu date)

Pentru **~1.000 $/lună**:
- La un ARPDAU de 0,05 $ (realist pentru trafic organic mixt, mult din RO/MD și Tier 3): 1.000 / (30 × 0,05) ≈ **670 DAU**.
- Cu o curbă casual tipică, un jucător stă în medie ~4–6 zile active (suma retenției D0…D90). 670 DAU ≈ **~120–170 instalări noi pe zi**, adică ~4.000–5.000 pe lună, **constant**.
- La 0,20 $ ARPDAU (trafic Tier 1, joc hybrid-casual bine făcut): ~170 DAU, adică ~35–45 instalări pe zi.
- Concluzie: **geografia publicului contează mai mult decât jocul.** Video-urile promo ar trebui făcute în engleză (sau fără text), pentru audiență globală, nu doar RO.

### 3. Google Play: cerințe practice

- **Contul personal nou** (după 13.11.2023) cere closed testing cu **≥12 testeri, 14 zile consecutiv**, înainte să poți cere acces la producție ([Google Play Help](https://support.google.com/googleplay/android-developer/answer/14151465)). Sursele secundare spun că, dacă scazi sub 12 testeri, cronometrul se poate opri sau reseta ([AndroidAuthority](https://www.androidauthority.com/google-play-app-testing-requirement-3510580), [ProAndroidDev](https://proandroiddev.com/how-to-get-12-testers-for-google-play-closed-testing-and-actually-pass-6a2ab52a0779)). Există servicii plătite de „12 testeri” pe Fiverr, cu risc de respingere.
  - Hack legitim: testerii pot veni chiar din audiența video („caut 12 testeri pentru jocul meu”), adică primul conținut.
- **Contul de organizație** nu are regula de 12 testeri, dar cere D-U-N-S (până la ~30 de zile).
- **Moldova:** suportată pentru înregistrare de dezvoltator și cont de comerciant. Plățile vin prin transfer bancar în USD, cu un minim de 100 $ ([locații suportate](https://support.google.com/googleplay/android-developer/answer/9306917), [plăți prin transfer](https://support.google.com/googleplay/android-developer/answer/2700656)). Plățile AdMob sunt separate, prin contul AdSense/AdMob.
- **De verificat:** politica Families dacă jocul e pentru copii (SDK-uri de reclame certificate, fără reclame personalizate). Poate schimba radical monetizarea.

### 4. Tehnologie pentru un solo dev care lucrează cu Claude Code

| Variantă | Pro | Contra |
|---|---|---|
| **Phaser 3 + Capacitor** (web → APK) | JS/TS, iterare rapidă, Claude Code se descurcă foarte bine, joc jucabil și în browser (demo pentru video). Tutorial oficial ([Phaser](https://phaser.io/tutorials/bring-your-phaser-game-to-ios-and-android-with-capacitor)). Plugin AdMob nou de la Capawesome pe Next-Gen SDK (09.2026) ([Capawesome](https://capawesome.io/docs/blog/announcing-the-capacitor-admob-plugin/)). Precedent: Gate Militia, Phaser + Capacitor 8 pe Google Play ([Phaser news](https://phaser.io/news/2026/06/gate-militia-math-gate-army-shooter-built-with-phaser-now-on-google-play)) | performanță WebView. Sunt raportate ecrane albe sau texturi stricate pe unele dispozitive ([forum](https://phaser.discourse.group/t/phaser-3-capacitor-android-apk-white-screens-texture-rendering-failures-and-orientation-issues/15571)) |
| **Godot 4** | gratuit, fără plafon de venit, bun pentru 2D. Plugin AdMob Poing Studios (consolidat în 2026) | pluginurile pot avea bug-uri ([ziva.sh](https://ziva.sh/blogs/godot-mobile)) |
| **Unity** | cea mai simplă integrare de reclame și mediere (AdMob, AppLovin, Unity Ads) | licență după 200.000 $ venit. Mai greu de lucrat „prin text” cu un agent ([OceanViewGames](https://oceanviewgames.co.uk/blog/posts/unity-vs-godot-vs-unreal-mobile-games)) |
| Defold | ușor, 2D | nu am găsit informații sigure despre AdMob |

Recomandare (opinie): **Phaser + Capacitor** pentru primul joc, ca să scoți repede un MVP, iar demo-ul web devine material video. Godot vine apoi, dacă jocul prinde și performanța contează.

### 5. Promovare prin video scurt

- Cazurile virale documentate sunt mai ales **PC/Steam**: Content Warning (>1 mil. copii în ~2 săptămâni), Sledding Game (100.000 în 5 zile, după clipuri postate din timpul dezvoltării), Bopl Battle (500.000+ fără UA plătit) ([everything-pr](https://everything-pr.com/indie-games-viral-tiktok), [Substack](https://gameplaydev.substack.com/p/he-sold-500000-game-copies-via-tiktokyoutube)). Pe mobil: Virago (top 3 jocuri gratuite în SUA) și Eatventure (LessMore) ([House of Marketers](https://houseofmarketers.com/lessmore-eatventure-tiktok-app-case-study/)).
- Pattern comun: **clipurile încep cu mult înainte de lansare**, iar mecanica se înțelege vizual în 1–2 secunde, fără explicații ([HowToMarketAGame](https://howtomarketagame.com/2022/02/07/seven-great-tips-for-marketing-your-indie-game-on-tiktok/)).
- Formate (opinie, din pattern-uri): (a) „satisfying gameplay” în buclă, (b) devlog („am făcut un joc în 7 zile cu AI”), (c) provocare („nimeni nu trece de nivelul 10”), (d) fail/rage clips.
- Format înrudit: „fake ads” cu gameplay care nu există în joc sunt practica clasică a hyper-casual-ului. **De evitat**: ucid retenția, iar recenziile negative strică ratingul.

## Idei aplicabile

1. **Experiment de 30 de zile:** un joc hybrid-casual original (o singură mecanică + progresie), făcut cu Claude Code în Phaser + Capacitor, cu rewarded video + „Remove ads”. Documentat zilnic în Shorts/TikTok/Reels. Video-urile sunt produsul secundar care se monetizează și singur (vezi [nota de afiliere](../marketing/2026-11-30-content-generat-monetizare-afiliere.md): linkuri către unelte AI).
2. **Cei 12 testeri din audiență:** primul call-to-action al seriei devlog. Rezolvă cerința Google Play și construiește comunitatea.
3. **Demo jucabil în browser** (itch.io sau pagină proprie): testezi retenția și reacțiile înainte de Play Store și îl folosești ca link în bio.
4. **Portofoliu, nu un singur joc:** 3–4 prototipuri de câte o săptămână, iar cel cu cea mai bună retenție D1 primește polish și monetizare.
5. **Teme video:**
   - „Am făcut un joc Android cu AI în 7 zile. Câți bani a făcut din reclame?”: transparență totală pe cifre (format popular, vezi [Vibecoder School](../startups/2026-11-27-5-businessuri-it-plictisitoare.md))
   - „De ce Google Play îți cere 12 testeri și cum treci de asta”: util pentru dev-ii începători
   - „Cât plătește AdMob în Moldova vs SUA”: cu date reale din propriul cont

## Întrebări deschise / următorii pași

- [ ] eCPM-uri reale AdMob pentru RO/MD vs Tier 1 (din propriul cont, după lansare, sau din rapoarte Appodeal/TopOn)
- [ ] Politica Google Play Families: ce restricții au jocurile pentru copii la reclame și IAP?
- [ ] Prototip: joc Phaser + Capacitor + AdMob (Capawesome) pe un dispozitiv real. Timp și probleme
- [ ] Idei de mecanici hybrid-casual originale care se înțeleg vizual în 2 secunde (research în `topics/`)
