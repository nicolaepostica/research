# „Utilitare plictisitoare” cu cerere dovedită pentru piața RO/MD

- **Data:** 2026-12-01
- **Sursă:** căutări web din 2026-12-01 și paginile de prețuri ale concurenților (linkuri în text). Pornește de la [pattern-urile din 5 business-uri IT plictisitoare](../startups/2026-11-27-5-businessuri-it-plictisitoare.md)
- **Categorie:** apps
- **Tag-uri:** #saas #micro-saas #contabilitate #e-factura #extrase-bancare #anaf #moldova #bootstrapping

## Rezumat (TL;DR)

- **În RO, cererea pentru utilitarele fiscale e dovedită, dar nișele evidente sunt deja ocupate.** Pentru „extras PDF → Saga” există cel puțin 4 produse (Classify, Quick Importer, CoalaPDF, ConvertorExtrase). Pentru „XML e-Factura → PDF” există un convertor oficial ANAF gratuit și o mulțime de clone gratuite.
- **Prețurile arată cât plătește piața:** Quick Importer cere 60 lei/lună per modul, Classify între 49 și 199 €/lună (cu AI și note contabile), eFacturaSPV între 29 și 349 lei/lună. Clientul care plătește e **contabilul cu mulți clienți**, nu firma mică.
- **Reglementarea e motorul cererii, dar e și instabilă:** e-Factura obligatorie pentru persoanele fizice cu CNP a fost anunțată și apoi retrasă (Legea 88/2026), D406 (SAF-T) pentru firmele mici se depune din 2025, iar în MD obligativitatea e-Factura B2B e disputată.
- **Golul cel mai vizibil e Moldova:** nu am găsit un echivalent Classify/Quick Importer pentru băncile din MD (MAIB, Moldindconbank etc.) și 1C. Există doar procesări 1C neoficiale pe Infostart. E însă o piață mică și se vinde în rusă și română.
- Concluzie (opinie): **nu merită o clonă „PDF → Excel” în RO.** Merită (a) o nișă verticală nedeservită (MD + 1C) sau (b) un unghi pe „contabilul cu 50 de firme”: automatizare în masă, nu conversie unică.

## Note detaliate

### 1. Extrase bancare → contabilitate (RO): piață ocupată

| Produs | Ce face | Preț (din pagina oficială, 2026-12-01) | Bănci / software |
|---|---|---|---|
| [Classify.ro](https://classify.ro/import-extras-bancar-saga) | PDF/CSV/bon → note contabile propuse cu AI → Saga (conector sau DBF/XLSX) | Free 50 pag./lună · Starter 49 €/lună (500 pag., 15 clienți) · Pro 99 € · Business 199 € (fără TVA) | BT, UniCredit, Libra, Revolut direct, restul prin AI. **Doar Saga** |
| [Quick Importer](https://www.quickimporter.ro/import-extrase-bancare-pdf-mt940) | PDF/CSV → MT940 | 60 lei/lună sau 610 lei/an per modul. Demo de 14 zile | ~20 de bănci (BT, BRD, ING, BCR, CEC, Raiffeisen, Revolut, Wise, Trezorerie…). Saga, WinMentor, Ciel Focus. Fără extrase scanate |
| [CoalaPDF](https://coalapdf.ro/extras-bancar-excel) | PDF → CSV/MT940, procesare în browser | gratuit cu reclame (prețuri neafișate) | 9+ bănci RO + Revolut/Wise. Saga, Nexus |
| [ConvertorExtrase.ro](https://www.convertorextrase.ro/) | PDF → Excel/CSV, pe credite | nu s-a încărcat pagina de pachete | ING, BT, BRD, Raiffeisen, Revolut, BCR |

Observații:
- E exact pattern-ul [Bank Statement Converter](../startups/2026-11-27-5-businessuri-it-plictisitoare.md), dar adaptat local la **formatul de import al programului de contabilitate** (MT940/DBF pentru Saga). Valoarea vine din integrarea cu Saga, nu din conversia PDF → Excel.
- Diferențierea e deja în desfășurare: Classify trece de la conversie la **propuneri de note contabile cu AI**, ceea ce justifică un preț de ~10 ori mai mare.

### 2. e-Factura (RO): gratuit la bază, se plătește automatizarea

- **XML → PDF:** convertor oficial ANAF ([anaf.ro/uploadxml](https://www.anaf.ro/uploadxml/)), plus clone gratuite: [iSPV](https://ispv.ro/factura-xml-in-pdf), [efacturaspv.ro](https://efacturaspv.ro/en/tools/xml-to-pdf), [aprip7m](https://aprip7m.com/ro/deschide-factura-xml-efactura/). Nu e loc pentru un produs plătit aici. Rămâne doar ca lead magnet sau unealtă SEO.
- **Se plătește descărcarea automată din SPV, arhivarea și gestiunea multi-firmă:** [eFacturaSPV](https://efacturaspv.ro/) cere 29 lei/lună (Pro, 5 firme), 149 lei/lună (contabili, 40 de CUI-uri) și 349 lei/lună (80+ CUI-uri). SmartBill, Oblio și FGO acoperă și ele facturile primite.
- **Reglementare:** B2C prin e-Factura se aplică din 01.01.2025 (OUG 138/2024), cu excepții. Obligația pentru persoanele fizice cu CNP de la 01.06.2026 a fost **eliminată** prin Legea 88/2026, după surse secundare, neverificat în textul legii ([Capital](https://www.capital.ro/e-factura-devine-obligatorie-pentru-noi-categorii-de-romani-ce-persoane-fizice-risca-amenzi-de-10-000-de-lei.html), [ContApp](https://contapp.ro/blog/e-factura/), [Fiscalitatea](https://www.fiscalitatea.ro/e-factura-4-exceptii-de-la-e-factura-in-relatia-b2c-24510/)). Lecție: un produs construit pe o obligație viitoare poate rămâne fără piață peste noapte.

### 3. Alte obligații ANAF care generează cerere

| Obligație | Stare | Unelte existente | Oportunitate (opinie) |
|---|---|---|---|
| D406 / SAF-T firme mici | obligatoriu din 2025, termene lunare/trimestriale. Mijloacele fixe se raportează în 2026 ([Fiscalitatea](https://www.fiscalitatea.ro/termene-saf-t-2026-24629/), [ContabilulManager](https://contabilul.manager.ro/a/29174/termen-depunere-declaratia-saf-t-pentru-contribuabilii-mici-neplatitori-de-tva.html)) | generat de ERP (Saga, SmartBill, Nextup), validat cu DUKIntegrator ([Alfasign](https://alfasign.ro/ghid-saf-t-2025-contabili/)) | mică: e legat de ERP. Eventual un **validator/explicator de erori D406** pentru contabili |
| Declarația unică (D212) pentru PFA/chirii/investiții | anual, 25 mai. CAS 25 %, CASS 10 %, praguri în salarii minime ([ContApp](https://contapp.ro/blog/studiu-de-caz-sistem-real/), [ANAF ghid](https://www.anaf.ro/declaratii/Ghid_Precompletare_Declaratie_Unica_D212_2026._v1.pdf)) | calculatoare gratuite (ContApp, Folositor), D212 gratuit la [Startco](https://startco.ro/declaratia-unica-pfa) (lead magnet pentru servicii) | medie: nișe ca **„D212 pentru investitori cu broker străin”** (IBKR, Trading 212, Revolut → câștiguri de capital), sezonier, SEO puternic în martie–mai |

### 4. Moldova: gol vizibil, piață mică

- **MAIB** exportă extrasele în DBF/CSV/TXT, inclusiv în formatele „CSV-1C” și „DBF-1C” ([structura export maib business](https://www.maib.md/files/2025/Persoane%20Juridice/instructiuni/new_Structura_export_DBF_CSV_TXT_maib_business.pdf), [BankFlex help](https://corporate.maib.md/bankflexcb/(S(a0bnnmqh4vlqcx5bjt2242y5))/html/CIBHelp_EN_V1.1.html)). Deci, pentru MAIB, conversia PDF nu e problema principală. Problema e **maparea și contarea în 1C** (configurațiile moldovenești).
- Pe Infostart există procesări 1C neoficiale, plătite, pentru MAIB ([1](https://infostart.ru/1c/tools/1976485), [2](https://infostart.ru/1c/tools/1977977)). Asta arată că **cererea există și că oamenii plătesc**, dar piața e fragmentată.
- **Moldindconbank** și alte bănci: nu am găsit specificații de export. Trebuie verificat.
- **e-Factura MD:** obligatorie pentru achizițiile publice din 2021 și B2G din 2023. Pentru B2B, unele surse indică 01.10.2026, iar altele spun că **nu există un act legal** și că lista SFS de utilizatori obligați are 74 de companii ([Beancount](https://beancount.io/blog/2026/10/04/moldova-tax-changes-2026-vat-threshold-e-invoicing-freelancer-guide), [RTC Suite](https://rtcsuite.com/moldovas-e-factura-the-2026-pivot-from-choice-to-mandate/), [VATupdate](https://www.vatupdate.com/2026/01/30/moldovas-2026-e-invoicing-mandate-from-local-compliance-to-european-digital-integration)). Neclar, trebuie verificat la SFS.

### 5. Ce spun prețurile despre clientul-țintă

- Planurile Classify și eFacturaSPV sunt structurate **pe număr de clienți/CUI-uri** (15 / 150 / 300 de clienți, 40 / 80+ de CUI-uri). Clientul real e **biroul de contabilitate**, care preia costul pentru zeci de firme.
- Calcul propriu (ipoteză): un contabil cu 40 de firme × 1–3 extrase/lună × 2–5 pagini ≈ 80–600 de pagini/lună, adică exact intervalul Starter–Pro de la Classify (49–99 €/lună). Pentru 1.000 €/lună sunt suficiente **~10–20 de birouri de contabilitate**, nu mii de utilizatori.
- Canal de vânzare (opinie, în linie cu pattern-ul Wavve): **outreach direct la contabili.** Datele lor sunt publice (CECCAR, grupuri de Facebook ale contabililor, forumuri). SEO pe „import extras [bancă] în Saga” e deja ocupat de concurenți.

## Idei aplicabile

1. **„Classify pentru Moldova”:** import extrase MAIB / Moldindconbank / Victoriabank / OTP MD → 1C (configurații MD), cu propuneri de articole contabile prin AI. Validare: 10 interviuri cu contabili din Chișinău și o pagină de landing în ro/ru înainte de cod.
2. **Un modul pentru contabilii cu multe firme**, nu pentru firma individuală: un dashboard „ce extrase lipsesc, ce facturi SPV nu sunt contate, ce termene D406 vin”. Se vinde pe CUI-uri, ca eFacturaSPV.
3. **D212 pentru investitori cu broker străin:** import rapoarte IBKR / Trading 212 / Revolut → câștiguri și dividende convertite la cursul BNR → valori gata de completat în D212. Sezonier (martie–mai), cu SEO și conținut video („cum declari acțiunile din Revolut”). E un subiect bun și pentru video, vezi mai jos.
4. **Unelte gratuite ca lead magnet** (pattern-ul Tally/„Made with”): validator XML e-Factura sau D406 cu explicarea erorilor în limbaj omenesc. Aduc trafic SEO de la contabili, care apoi pot cumpăra produsul principal.
5. **Idei de video:**
   - „Cum declari profitul din Revolut/Trading 212 în Declarația unică (exemplu real)”: public investitori RO, vârf de căutări în aprilie–mai.
   - „Am găsit 4 firme românești care fac bani dintr-un convertor PDF. Iată cum”: meta-conținut despre business-uri plictisitoare, continuare a [notei originale](../startups/2026-11-27-5-businessuri-it-plictisitoare.md).

## Întrebări deschise / următorii pași

- [ ] Interviuri cu 5–10 contabili din MD: cum importă azi extrasele în 1C, cât timp pierd, cât ar plăti
- [ ] e-Factura B2B Moldova: există un act normativ pentru obligativitate? (sursă primară SFS/MF)
- [ ] D212 pentru investitori cu broker străin: ce unelte există deja (RO) și cât costă?
- [ ] Verificat textul Legii 88/2026 privind scutirea persoanelor fizice cu CNP de la e-Factura
