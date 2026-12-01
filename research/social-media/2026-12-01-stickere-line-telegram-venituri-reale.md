# Stickere LINE și Telegram ca monetizare: venituri reale, cerințe, review

- **Data:** 2026-12-01
- **Sursă:** căutări web din 2026-12-01 (linkuri în text). Continuare a [notei despre AI influencerul cu stickere LINE](2026-11-28-ai-influencer-stickere-line.md)
- **Categorie:** social-media
- **Tag-uri:** #stickere #line #telegram #ton #monetizare #ai-content

## Rezumat (TL;DR)

- **LINE: creatorul primește ~35 % din preț** (după taxa magazinului de 30 %, restul se împarte 50/50 cu LINE). La un set de 120 ¥, asta înseamnă ~42 ¥. **Singurele cifre oficiale de venit sunt din 2014–2015** (top 10 creatori: ~109 mil. ¥ în medie). Bloguri japoneze recente: ~90 % dintre creatori câștigă ~0, iar 30.000 ¥/lună cer ~714 seturi vândute pe lună.
- **Review LINE:** câteva ore până la ~2 zile (după pagina de ajutor, 2024). Conținutul generat cu AI **e etichetat** cu o iconiță AI pe pagina de vânzare, deci nu e interzis explicit. LINE își rezervă dreptul să schimbe criteriile.
- **Telegram nu are o piață oficială de stickere plătite.** Ce există: (a) **Sticker Shop**, un mini-app neoficial (Notcoin/DOGS) cu pachete limitate cumpărate cu Stars și tranzacționate ca NFT pe TON, (b) Stars pentru conținut plătit, cadouri și mesaje plătite. Planul anunțat de Durov în 2024 (stickere NFT, 95 % pentru deținători) **nu e confirmat** ca funcție oficială pentru creatori.
- **Concluzie (opinie):** stickerele sunt **o monetizare secundară, de nișă**, care merge doar dacă **personajul are deja fani** (ca la AI influencerul din nota anterioară). Cifrele din marketing („venit pasiv din stickere AI”) nu sunt susținute de date. Pentru RO/MD, piața LINE e aproape inexistentă (LINE e mare în JP/TW/TH/ID).

## Note detaliate

### 1. LINE Creators Market

| Aspect | Valoare | Sursă |
|---|---|---|
| Cota creatorului | ~35 % din prețul de vânzare (din 02.2015) | [TechCrunch 2015](https://techcrunch.com/2015/05/18/line-creators-market-freshman-year/), [Rest of World 2022](https://restofworld.org/2022/artists-dream-of-becoming-digital-sticker-millionaires/), [note.com](https://note.com/tukishiro555/n/nd765599e5f80?hl=en) |
| Venituri primul an (oficial) | 8,95 mld. ¥ total, 390.000+ înregistrați. Top 10 seturi: ~50,5 mil. ¥ în medie | [LINE PR 2015](https://www.linecorp.com/en/pr/news/en/2015/997) |
| Realitate (bloguri 2026) | ~90 % câștigă ~0. 30.000 ¥/lună ≈ 714 seturi/lună | [note.com 1](https://note.com/tukishiro555/n/nd765599e5f80?hl=en), [note.com 2](https://note.com/kenzi_kigyouka/n/n2bc444ff3f6e?hl=en) |
| Review | câteva ore – ~2 zile (2024). Respingerile se corectează și se retrimit | [LINE Help](https://help2.line.me/creators/web/categoryId/20002323/3/pc?lang=en) |
| Ghiduri tehnice | ghiduri separate pentru sticker static, animat, pop-up, message sticker | [Creation Guidelines](https://creator.line.me/en/guideline/), [Review Guidelines](https://creator.line.me/en/review_guideline/) |
| AI | conținutul generat sau asistat de AI primește **iconiță AI** pe pagina de vânzare | [LINE: AI-generated content](https://help.line.me/line/smartphone/?contentId=200001248) |

Observație: piața de creatori e foarte aglomerată (sute de mii de seturi), iar descoperirea organică în magazinul LINE e slabă. Vânzările vin din **trafic extern** (fanii personajului).

### 2. Telegram

| Mecanism | Ce face | Sursă |
|---|---|---|
| Stickere obișnuite / Sticker Maker | gratuite, nu se vând | [Telegram blog](https://telegram.org/blog/sticker-maker/uk?ln=a) |
| Stars | conținut plătit în canale, cadouri către creatori, mesaje plătite (85 % pentru destinatar), programe de afiliere pentru mini-app-uri | [TechCrunch 2024](https://techcrunch.com/2024/07/03/telegram-lets-creators-share-paid-content-to-channels), [Telegram: Affiliate Programs](https://telegram.org/blog/affiliate-programs-ai-sticker-search), [Stars ToS](https://telegram.org/tos/stars?setln=pl) |
| Sticker Shop (neoficial) | pachete limitate cumpărate cu Stars, tranzacționate ca NFT pe TON | [Decrypt](https://decrypt.co/297077/sticker-shop-telegram-nft-decals-ton) |
| Stickere NFT „oficiale” | anunțate în 2024 (95 % pentru deținători). Utilizatorii încă le cer în 2025–2026 pe tracker | [Daryo](https://daryo.uz/en/2024/04/22/telegram-revolutionizes-content-monetization-with-sticker-tokenization-and-donations/), [bugs.telegram.org](https://bugs.telegram.org/c/54902/600) |

Implicație: pe Telegram, stickerele sunt **instrument de branding/viralitate** (gratuite, răspândesc personajul), iar monetizarea vine din **canal + Stars** (conținut plătit, cadouri), nu din vânzarea stickerelor.

### 3. Cerințe tehnice (pe scurt, din ghidurile oficiale)

- **LINE:** seturi de 8/16/24/32/40 de stickere PNG cu fundal transparent, plus imagine principală și icon pentru tab (dimensiunile exacte sunt în [ghid](https://creator.line.me/en/guideline/sticker/)). Animatele sunt APNG.
- **Telegram:** statice WEBP/PNG 512 px, animate TGS (Lottie) sau video WEBM, create prin @Stickers sau Sticker Maker.
- Ambele se pot genera cu AI + post-procesare (decupare, contur alb, export), adică o pipeline automatizabilă cu Claude Code.

## Idei aplicabile

1. **Stickerele ca marketing, nu ca produs:** pentru un personaj (din [desenele animate AI](../video/2026-11-27-desene-animate-ai-claude-remotion.md) sau un AI influencer), pachet **gratuit** de stickere Telegram cu link spre canal. Costă aproape nimic și răspândește personajul.
2. **LINE doar dacă publicul e asiatic** (JP/TH/TW/ID). Pentru RO/MD nu are sens.
3. **Unealtă internă:** script „imagine personaj → 16 expresii → PNG transparente → ZIP pentru LINE și pachet Telegram”. Poate deveni și video („am făcut 40 de stickere cu AI în 10 minute”).

## Întrebări deschise / următorii pași

- (nu adaug sarcini noi: prioritate mică)
