# Idei de mecanici hybrid-casual originale, ușor de înțeles vizual în 2 secunde

- **Data:** 2026-12-01
- **Inspirație:** [nota despre jocul Android](../apps/2026-12-01-joc-android-reclame-promo-video.md). Trenduri de piață din [Sensor Tower: State of Gaming 2026](https://gamedevreports.substack.com/p/sensor-tower-state-of-gaming-2026), [AppMagic: Top 10 Hybridcasual Puzzles Q3 2026](https://appmagic.rocks/research/Hybridcasual-Puzzles-Q32026) și [Sensor Tower: top 5 hybrid-casual Europa Q4 2025](https://sensortower.com/blog/2025-q4-android-top-5-hybridcasual-games-revenue-europe-642f199ae1714cfff12984cb)
- **Categorie:** topics
- **Tag-uri:** #game-design #hybrid-casual #mecanici #idei-joc #shorts

## Ce spune piața (fapte)

- Hybrid-casual e singurul segment cu creștere semnificativă la IAP în 2025 (+20 % față de anul anterior). Liderii depășesc hyper-casual la retenția D1 și D7 (Sensor Tower).
- În Q3 2026, **6 din top 10** puzzle-uri hybrid-casual (după IAP) sunt jocuri de tip **„flow”/bandă transportoare** (conveyor sort), cu Pixel Flow! pe locul 1 (AppMagic, prin postări LinkedIn).
- Merge-ul intră în jocurile match (Sensor Tower). Alte titluri frecvente: Magic Sort!, Color Block Jam, Yarn Flow.

Concluzie: **sortarea pe culori + flux/bandă + progresie** e zona fierbinte. Dar e și aglomerată, deci ne trebuie **un twist propriu**. Nu copiem jocuri existente (nume, artă, niveluri).

## Criterii pentru o mecanică bună de video scurt

1. Se înțelege din **primul cadru** (fără tutorial).
2. Are un moment **„satisfying”** (umplere, explozie, aliniere) la 3–5 s.
3. Generează **„near-miss”/fail** amuzant, adică material pentru clipuri.
4. Suportă o **meta** simplă: colecții, decor, skin-uri. Asta face trecerea de la hyper-casual la hybrid-casual.
5. Se implementează în **Phaser** în ≤1 săptămână ca prototip.

## Idei (originale, de validat)

| # | Nume de lucru | Mecanica în 1 propoziție | Momentul „satisfying” / hook video | Meta (hybrid) |
|---|---|---|---|---|
| 1 | **Rainfall Sort** | Picături colorate cad din nori. Înclini jgheaburi ca să le duci în butoaiele de aceeași culoare | butoiul plin dă pe dinafară cu un val | grădină care crește din apa colectată |
| 2 | **Traffic Weaver** | Mașini colorate pe o intersecție. Tragi semafoarele ca fiecare să ajungă în parcarea culorii ei, fără coliziuni | „nimeni nu trece de nivelul 20”: haos sau flux perfect | oraș care se extinde, skin-uri de mașini |
| 3 | **Laundry Line** | Haine pe o sârmă care se mișcă. Le prinzi în coșul culorii potrivite înainte să cadă | coșul complet se pliază și zboară | magazin de haine pe care îl decorezi |
| 4 | **Bubble Tea Flow** | Bile de tapioca colorate curg pe tuburi. Rotești îmbinările ca fiecare pahar să primească 3 de aceeași culoare | paharul se sigilează cu „pop” | ceainărie cu clienți și upgrade-uri |
| 5 | **Magnet Junkyard** | Macara cu magnet: ridici grămezi de obiecte metalice și le arunci în presa culorii lor | presa strivește cubul | vânzarea cuburilor → upgrade-uri de macara |
| 6 | **Domino City** | Așezi câteva piese-cheie și apoi împingi prima: lanțul trebuie să atingă toate ținte | reacție în lanț (perfectă pentru Shorts) | construiești orașul din piese câștigate |
| 7 | **Sheep Herder** | Tragi garduri ca turma de oi colorate să intre în țarcurile corecte | oile intră și țarcul se închide | fermă cu lână → produse |
| 8 | **Ice Cube Melt** | Blocuri de gheață colorate pe o tavă. Încălzești coloane ca să le topești în ordinea care umple sticlele potrivite | sticla plină îngheață și strălucește | bar de cocktailuri |

Cel mai potrivit pentru primul prototip (opinie): **#6 Domino City** (reacția în lanț e cea mai „video-friendly”, fizica e simplă în Phaser/Matter.js) sau **#4 Bubble Tea Flow** (e pe trendul „flow”, dar cu temă proprie).

## Cum validăm (ieftin)

1. Prototip gri (fără artă) pentru 2–3 idei, câte 2–3 zile fiecare.
2. **Test video înainte de joc:** clip de 10 s din prototip pe TikTok/Shorts. Comparăm watch time-ul și comentariile („unde-l descarc?”).
3. Ideea cu cel mai bun răspuns primește artă + 30 de niveluri + rewarded ads (vezi [nota despre jocul Android](../apps/2026-12-01-joc-android-reclame-promo-video.md)).
