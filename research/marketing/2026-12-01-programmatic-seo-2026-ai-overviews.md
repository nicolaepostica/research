# Programmatic SEO în 2026: mai funcționează cu AI Overviews?

- **Data:** 2026-12-01
- **Sursă:** căutări web din 2026-12-01 (linkuri în text)
- **Categorie:** marketing
- **Tag-uri:** #seo #programmatic-seo #ai-overviews #geo #scaled-content-abuse #saas

## Rezumat (TL;DR)

- **Da, dar doar pSEO cu date proprii.** Paginile-șablon „subțiri” (același text, alt cuvânt-cheie) au fost lovite de update-urile din august 2025 și martie 2026 și de politica *scaled content abuse*. Supraviețuiesc paginile care au **date, unelte sau funcționalitate unică** pe fiecare pagină.
- **AI Overviews nu acoperă uniform toate interogările.** Ahrefs (09.2025): doar ~7,9 % din căutările locale și ~1,2 % din cele tranzacționale declanșează AIO, față de ~46 % la interogările de 7+ cuvinte. Semrush (2026): AIO apare pe 82–96 % din căutările comerciale cu modificatori („reviews”, „X vs Y”, „best”). **pSEO de tip „compară/recenzie” e cel mai expus. pSEO de tip „unealtă/date/local/tranzacțional” e cel mai puțin expus.**
- **Exemplele clasice încă funcționează:** Zapier (~150.000 de URL-uri programatice), Wise (pagini de curs valutar, ~4,7 mil. vizite/lună după Ahrefs), Canva (șabloane). Toate au în spate **un produs**, nu doar conținut.
- **Traficul din LLM-uri e încă mic** (~1–2 % din trafic), dar crește, iar paginile cu date structurate, statistici sau liste sunt citate des. pSEO cu date unice e, practic, și GEO (optimizare pentru citare de către AI).
- Concluzie (opinie): pSEO merită ca **motor de distribuție pentru un produs/unealtă** (ca în [business-urile plictisitoare](../startups/2026-11-27-5-businessuri-it-plictisitoare.md)), nu ca model de business de sine stătător bazat pe conținut generat.

## Note detaliate

### 1. Ce a lovit pSEO în 2024–2026

| Eveniment | Ce s-a întâmplat | Sursă / încredere |
|---|---|---|
| Martie 2024 | apar politicile *scaled content abuse*, *expired domain*, *site reputation abuse*. Sute de site-uri deindexate manual (unele restaurate ulterior) | [Google](https://developers.google.com/search/blog/2024/03/core-update-spam-policies), [SERoundtable](https://www.seroundtable.com/google-march-2024-spam-updates-37002.html). Mare |
| August 2025 core update | studiu Originality.ai: 2.600 de site-uri programatice cu pierderi de peste 50 % din trafic. Au supraviețuit cele cu date și analize originale | citat în [AureliusMedia](https://www.aureliusmedia.co/blog/is-programmatic-seo-dead). Medie (sursă secundară) |
| Martie 2026 core update | „a șters” site-urile pSEO subțiri | [AureliusMedia](https://www.aureliusmedia.co/blog/is-programmatic-seo-dead). Mică–medie |
| Septembrie 2026 spam update | raportat cu scaled content abuse în scop. Neconfirmat de o a doua sursă | [ppc.land](https://ppc.land/scaled-content-abuse/). Mică |
| Caz individual | 22.000 de pagini „țară × indicator” cu același șablon și ~1.200 de caractere unice pe pagină, deindexate de un clasificator | [DEV](https://dev.to/kavelaltd/how-we-recovered-from-a-30000-to-5-google-deindex-on-a-programmatic-seo-site-40io). Anecdotic |

Regula Google: „We don't really care how you're doing this scaled content, whether it's AI, automation, or human beings.” Contează scopul (manipularea clasamentului) și valoarea adăugată, nu unealta ([ppc.land](https://ppc.land/scaled-content-abuse/), [SEJ](https://www.searchenginejournal.com/scaled-ai-content-often-fails-googles-crawl-economics-explain-why/)). Pentru o acțiune manuală, Google cere **eliminarea tuturor** paginilor spam înainte de reconsiderare.

### 2. Unde apar AI Overviews (și unde nu)

| Tip de interogare | Acoperire AIO | Sursă |
|---|---|---|
| Locală | ~7,9 % | [Ahrefs, 146 mil. SERP-uri](https://ahrefs.com/blog/ai-overview-triggers/) (09.2025) |
| Tranzacțională | 1,2 % din cuvintele-cheie cu AIO. Semrush: trend în scădere (−5 % în 6 luni) | Ahrefs, [Semrush](https://www.semrush.com/blog/ai-overviews-commercial-search-study/) |
| Comercială | +71 % în 6 luni (11.2025 → 04.2026) | [Semrush](https://www.semrush.com/blog/ai-overviews-commercial-search-study/) |
| Cu modificatori „reviews”, „X vs Y”, „best”… | 82–96 % (08.2026), de la 30–63 % (09.2025) | [Semrush](https://semrush.com/blog/ai-overviews-commercial-modifiers-study) |
| 1 cuvânt / 7+ cuvinte | 9,5 % / 46,4 % | Ahrefs |

- Impact pe CTR când apare AIO: −34,5 % (Semrush, 2025) până la −58/−61 % (Ahrefs și alții, 2026) pentru poziția 1 ([Stackmatix](https://www.stackmatix.com/blog/google-ai-overview-seo-impact)). Vezi și [nota de afiliere](2026-11-30-content-generat-monetizare-afiliere.md).
- Observație: datele de mai sus sunt pentru SUA/engleză. **Pentru română nu am găsit statistici**, deși AI Mode e disponibil și în RO.
- Implicație (opinie): **long-tail-ul lung, care era punctul forte al pSEO, e acum mai expus la AIO**, cu excepția cazului în care intenția e locală, tranzacțională sau de tip „unealtă” (conversie, calcul, import, generare).

### 3. Ce supraviețuiește: exemple și pattern-uri

| Exemplu | Ce are fiecare pagină | Trafic estimat |
|---|---|---|
| **Zapier**: „Integrare X + Y” | integrarea reală, șabloane de zap-uri, funcționalitate | ~1,8 mil. vizite/lună total, ~150.000 de URL-uri programatice ([upGrowth](https://upgrowth.in/how-zapier-programmatic-seo-drives-over-2m-monthly-organic-traffic/), [Ahrefs](https://ahrefs.com/blog/zapier-seo-case-study)) |
| **Wise**: „EUR to RON” | convertor live, curs real, grafic, istoric | ~4,7 mil. vizite/lună din ~15.000 de pagini ([MADX](https://www.madx.digital/learn/programmatic-seo-examples)). Estimările variază mult |
| **Canva**: șabloane | șablonul editabil în sine | între 13 și 142 mil. vizite/lună, în funcție de sursă ([upGrowth](https://upgrowth.in/how-canva-programmatic-seo-drives-over-100m-monthly-organic-traffic/), [MADX](https://www.madx.digital/learn/programmatic-seo-examples)) |
| Bank Statement Converter | o pagină pe bancă, cu suport real pentru formatul ei | [nota noastră](../startups/2026-11-27-5-businessuri-it-plictisitoare.md) |
| Caz de 512 pagini, 18 luni | date unice + linkare internă densă + secțiune de use-case. Nu a pierdut trafic la update-uri | 240 → 1.140 clicuri/lună ([TheStacc](https://thestacc.com/blog/programmatic-seo-case-study/)). Auto-raportat |
| Generator de imagini AI | dataset de unelte + use-case original pe fiecare unealtă | 67 → 2.100+ înscrieri/lună în 10 luni ([AureliusMedia](https://www.aureliusmedia.co/blog/is-programmatic-seo-dead)). Auto-raportat |

Pattern-uri (sinteză proprie):
1. **Pagina face ceva** (convertește, calculează, importă, compară cu date live), nu doar descrie.
2. **Datele sunt proprii sau agregate original** (prețuri, cursuri, specificații, statistici), deci nu pot fi rezumate complet de AIO.
3. **Fiecare pagină răspunde la o intenție distinctă**, nu doar la o variantă de cuvânt-cheie.
4. **Indexare treptată:** se publică în valuri și se elimină paginile care nu primesc impresii (economia de crawl, vezi [SEJ](https://www.searchenginejournal.com/scaled-ai-content-often-fails-googles-crawl-economics-explain-why/)).

### 4. GEO: a fi citat de LLM-uri

- Traficul din LLM-uri e mic: <2 % din referrals, respectiv ~1,08 % din traficul total ([Search Engine Land](https://searchengineland.com/llms-referral-traffic-engagement-453798), Conductor). ChatGPT domină, cu 64–92 % în funcție de studiu ([seo-day](https://www.seo-day.de/news/article/chatgpt-commands-92-of-ai-referral-traffic-heres-what-677?lang=en)).
- Vizitatorii veniți din AI convertesc mai bine, după rapoarte de vendor ([DEV/Searchless](https://dev.to/searchless_ai/ai-referral-traffic-benchmark-2026-why-ai-referred-visitors-convert-22-better-than-organic-2k22)).
- Formatele citate des: liste, pagini cu statistici. 44 % din citări vin din prima treime a paginii ([Ahrefs](https://ahrefs.com/blog/llm-citations), [TripleDart](https://www.tripledart.com/ai-seo/geo-statistics-for-b2b-saas)). Implicație: **răspunsul și datele-cheie se pun sus** pe fiecare pagină programatică.

## Idei aplicabile

Idei de pSEO „cu unealtă” pentru proiectele noastre (opinie):

| Idee | Pagini | De ce rezistă la AIO |
|---|---|---|
| Convertor/import extrase ([utilitare RO/MD](../apps/2026-12-01-utilitare-plictisitoare-ro-md.md)) | „import extras [bancă] în [Saga/WinMentor/1C]” → ~20 de bănci × 4 programe | tranzacțional + unealtă funcțională |
| D212 pentru investitori | „cum declari [IBKR/Trading 212/Revolut/XTB] în Declarația unică [an]” + calculator | specific, actualizat anual, cu calcul |
| Calculatoare fiscale RO/MD | „salariu net [suma] lei [an]”, „taxe PFA venit [X]” | calcul, nu text. Pattern Wise |
| Joc / app ([nota despre jocul Android](../apps/2026-12-01-joc-android-reclame-promo-video.md)) | pagini web jucabile pe niveluri/variante | intenție „joacă”, nu „citește” |

Reguli de lucru (opinie):
- Publicat în valuri (50 → 200 → 1.000 de pagini), cu monitorizare în Search Console. Paginile fără impresii după 60–90 de zile se elimină sau se comasează.
- Minimum de valoare unică pe pagină: date sau funcționalitate, nu doar text rescris de LLM.
- Cifra-cheie și răspunsul sus, schema markup unde se aplică (pentru AIO și LLM-uri).
- Sursă de trafic secundară din prima zi (video, comunități), ca site-ul să nu depindă doar de Google.

## Întrebări deschise / următorii pași

- [ ] Cât de des apar AI Overviews / AI Mode la căutările în limba română? (test manual pe 50 de interogări din nișele noastre)
- [ ] Prototip pSEO: 20 de pagini „import extras [bancă] în [program]” și observat indexarea în 90 de zile
