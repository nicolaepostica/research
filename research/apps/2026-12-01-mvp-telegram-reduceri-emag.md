# MVP: canal Telegram de reduceri eMAG cu verificarea istoricului de preț (specificație)

- **Data:** 2026-12-01
- **Sursă:** căutări web din 2026-12-01 (linkuri în text). Ideea #2 din [nota de afiliere](../marketing/2026-11-30-content-generat-monetizare-afiliere.md)
- **Categorie:** apps
- **Tag-uri:** #telegram #bot #emag #profitshare #istoric-pret #black-friday #mvp

> Stare: **codul MVP e scris și testat cu date sintetice** în [`sources/bot-reduceri-telegram/`](../../sources/bot-reduceri-telegram/): `bot.py` (doar biblioteca standard Python, istoric în SQLite, detector, mesaj cu sparkline și #publicitate, postare prin Bot API sau dry-run) și `test_bot.py`, care verifică trei cazuri: o reducere reală detectată, o reducere falsă cu preț umflat respinsă, un produs cu istoric scurt ignorat, plus faptul că nu repostează. **Lipsesc pentru lansare:** token de bot și canal (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`), cont Profitshare, o sursă reală de prețuri (CSV `product_id,name,url,affiliate_url,price,ts`) și ~30–90 de zile de istoric colectat.

## Rezumat (TL;DR)

- **Problema e reală și documentată:** PriceFlux (citat de Financiarul) a urmărit 48.695 de produse din lista extinsă de Black Friday eMAG și a găsit că **doar 49 % au ajuns la cel mai mic preț din ultimele 12 luni**. Presa a prezentat unele oferte ca fiind de fapt creșteri. eMAG a fost amendat de ANPC cu 50.000 lei după Black Friday 2021.
- **Regula legală** (Omnibus): reducerea se raportează la **cel mai mic preț din ultimele 30 de zile**. eMAG spune că o aplică la nivel de seller. Asta lasă loc de „reduceri” care nu sunt reale pe termen lung, iar aici canalul aduce valoare.
- **Concurență:** Pricy (extensie de browser cu istoric de prețuri), PriceFlux (rapoarte), grupuri și canale de reduceri existente. Diferențierea: **verdict automat „reducere reală / falsă”** + **doar ofertele reale** în canal.
- **Risc tehnic principal:** sursa de prețuri. Nu am găsit un **API public pentru afiliați** la Profitshare sau 2Performant (doar mențiuni de feed-uri de produse și integrare Datafeedr). Scraping-ul eMAG poate încălca termenii site-ului. **Primul pas e întrebarea la Profitshare despre feed/API de produse pentru afiliați.**

## Arhitectură propusă

```
[Sursă prețuri]  →  [DB istoric]  →  [Detector reduceri]  →  [Bot Telegram]  →  canal
 feed Profitshare     SQLite/Postgres   preț curent vs        Bot API (gratuit)    + link afiliat
 (preferat) sau       (produs, dată,    min 30/90/365 zile    mesaj: poză, preț,   Profitshare
 listă manuală        preț)             + prag minim (%)      grafic, verdict
```

| Componentă | Variantă MVP | Note |
|---|---|---|
| Sursă de prețuri | **feed de produse Profitshare** (dacă există pentru afiliați), altfel listă curată manual de ~200 de produse populare | de verificat termenii eMAG înainte de orice colectare automată ([Datafeedr menționează Profitshare](https://ca.wordpress.org/plugins/datafeedr-api/)) |
| Istoric | SQLite, un rând (produs, timestamp, preț) la 6–12 ore | 3 luni de istoric înainte de Black Friday = date de calitate |
| Detector | „real” dacă prețul ≤ minimul pe 90 de zile și scade ≥10 % față de mediana pe 30 de zile | pragurile se ajustează după primele date |
| Bot | Telegram Bot API, mesaj cu imagine + mini-grafic (PNG generat) + link afiliat + #publicitate | marcarea e obligatorie ([ANPC](../marketing/2026-11-30-content-generat-monetizare-afiliere.md)) |
| Hosting | un VPS mic sau GitHub Actions cron | cost aproape zero |
| Stack | Python (aiogram) sau Node (grammY) | Claude Code scrie MVP-ul în 1–2 zile |

## Calendar realist

1. **Acum (12.2026):** cont Profitshare + întrebare despre feed/API. Bot Telegram creat (@BotFather).
2. **Ianuarie–martie 2027:** colectarea istoricului pentru 200–500 de produse. Canal mic, postări manuale cu verdicte.
3. **Aprilie–octombrie 2027:** automatizare + creștere (TikTok/Shorts: „reducere reală sau fake?”, [idee din topics](../topics/2026-11-30-idei-afiliere-content-ai.md)).
4. **Noiembrie 2027 (Black Friday, eMAG l-a început pe 6.11 în 2026):** sezonul principal, când istoricul de un an devine avantajul competitiv.

## Monetizare (estimare, ipoteză)

- Comision Profitshare la IT&C ~1–5 % → la un coș de 300 lei, ~3–15 lei pe comandă. Vezi calculul din [nota de afiliere](../marketing/2026-11-30-content-generat-monetizare-afiliere.md): e nevoie de volum mare.
- Mai valoros pe termen lung: **audiența** (canal + video) poate fi monetizată și cu sponsorizări sau alte programe de afiliere.

## Surse

- [Financiarul: doar 49 % au atins minimul pe 12 luni (PriceFlux)](https://financiarul.ro/finante-personale/black-friday-la-emag-a-adus-cel-mai-mic-pret-din-ultimul-an-pentru-doar-49-dintre-produsele-urmarite/)
- [Puterea: prețuri Black Friday 2026 și cum verifici reducerea](https://www.puterea.ro/preturi-black-friday-2026-reduceri-reale/)
- [Playtech: avertisment ANPC Black Friday 2026](https://playtech.ro/2026/black-friday-2026-vine-cu-un-avertisment-anpc-ce-trebuie-sa-stie-consumatorii-inainte-sa-se-arunce-la-achizitii/)
- [Wall-Street.ro: amenda ANPC eMAG](https://www.wall-street.ro/articol/Companii/278750/anpc-a-amendat-cu-50-000-de-lei-emag-pentru-nereguli-de-black-friday.html)
- [Apify: Amazon Deals → Telegram (model similar)](https://apify.com/ittechinnovators/amazon-deals-to-telegram-auto-poster)
