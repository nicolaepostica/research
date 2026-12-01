# e-Factura: verificare în surse primare (Legea 88/2026 RO și obligativitatea B2B în MD)

- **Data:** 2026-12-01
- **Sursă:** [Legea 88/2026, text oficial ANAF (PDF)](https://static.anaf.ro/static/10/Anaf/legislatie/L_88_2026.pdf). [Proiect de lege MD privind simplificarea legislației fiscale și vamale, 09.2026 (PDF gov.md)](https://gov.md/sites/default/files/media/documents/sedinte-de-guvern/2026-09/NU-599-MF-2026.pdf). Surse secundare în text
- **Categorie:** misc
- **Tag-uri:** #e-factura #anaf #sfs #moldova #legislatie #verificare

> Context: verificări cerute de [nota despre utilitarele plictisitoare RO/MD](../apps/2026-12-01-utilitare-plictisitoare-ro-md.md), unde aveam doar surse secundare.

## Rezumat (TL;DR)

- **RO, confirmat în textul legii:** persoanele care se identifică fiscal prin **CNP nu mai sunt obligate** să folosească RO e-Factura. O pot folosi opțional, prin înscriere în „Registrul RO e-Factura opțional”. Intră în vigoare **la 1 iunie 2026** (prima zi a lunii după publicarea în MO nr. 459 din 29.05.2026). Data de 1 iulie, apărută într-o sursă (Comarch), e greșită.
- **Ce rămâne obligatoriu (RO):** firmele și PFA/II/IF cu cod fiscal (CUI) rămân în sistem. Facturile B2C către persoane fizice fără cod fiscal se emit cu **13 de zero** în locul codului și se transmit în continuare prin sistem.
- **MD, neconfirmat:** **n-am găsit niciun act normativ** care să facă e-Factura obligatorie B2B de la 01.10.2026. Data apare doar în blog-uri de vendori și într-o propunere a unei firme private din tabelul de consultare al unui proiect de lege (09.2026), unde se și menționează că un sistem de tip e-Transport e „inexistent încă în RM”. Sursa care contestă data (Beancount: „no legal act behind it”, 74 de companii pe lista SFS) pare cea corectă, dar trebuie confirmat pe sfs.md.

## Note detaliate

### 1. Legea nr. 88/2026 (RO): ce spune textul

Publicată în MO nr. 459 din 29.05.2026. Aprobă OUG 128/2024 și modifică OUG 120/2021 (art. III). Prevederi relevante:

| Articol modificat (OUG 120/2021) | Conținut |
|---|---|
| art. 10¹ alin. (3) | Livrările către o persoană fizică fără cod fiscal sau care se identifică prin CNP = **B2C**. Dacă nu se identifică prin niciun cod, factura se emite cu **un cod din 13 cifre de zero** |
| art. 10¹ alin. (4) | Furnizorii **transmit** facturile B2C prin sistem, cu excepția beneficiarilor înscriși în Registrul opțional |
| art. 10⁵ alin. (2), (6) | Institutele culturale străine (pe bază de acorduri interguvernamentale) nu sunt obligate. Nici furnizorii lor |
| art. 10⁷ alin. (1) | **Agricultorii persoane fizice în regim special** nu sunt obligați |
| art. 10⁸ | ANAF stabilește prin ordin procedura pentru registrele „opțional”, „executări silite” și „obligatoriu”. Se poate cere **scoaterea din registru**, efectivă din prima zi a lunii următoare |
| **art. 10¹⁰** | **Furnizorii care se identifică prin CNP nu au obligația** art. 5, 9¹, 10 (1) și 10¹ (2). Pot opta pentru sistem, cu înscriere în Registrul opțional |
| art. IV | art. III intră în vigoare **la 1 a lunii următoare publicării** → **01.06.2026**. ANAF modifică procedura prin ordin în 30 de zile (ordinul 1021/2026, după [StartupCafe](https://startupcafe.ro/e-factura-la-drepturi-de-autor-persoanele-fizice-care-lucreaza-pe-cnp-scapa-de-obligatie-presedintele-a-promulgat-legea-100573)) |

Observații:
- PFA-urile au CUI propriu, deci **nu** intră în excepția „CNP”. Dezbaterea din surse („PFA scutite?”) se rezolvă așa: excepția privește **persoanele fizice fără formă de organizare** care facturează pe CNP (de exemplu drepturi de autor, chirii, activități ocazionale). Asta e în linie cu [ContApp](https://contapp.ro/blog/e-factura-pe-cnp/) și [Regnet](https://www.regnet.ro/e-factura-pfa-2026-cine-e-obligat-dupa-legea-88-2026/).
- Termenul de transmitere de 5 zile lucrătoare de la 01.01.2026 (OUG 89/2025) vine din alte surse ([Termene.ro](https://termene.ro/articole/cum-se-transmit-facturile-in-sistemul-e-factura-in-2026)). Nu l-am verificat în textul OUG.

### 2. e-Factura B2B în Moldova

| Afirmație | Sursă | Verdict |
|---|---|---|
| e-Factura obligatorie B2G din 2023 și pentru achizițiile publice din 2021 | [Sovos](https://sovos.com/vat/tax-rules/moldova-e-invoicing/), [VATupdate](https://www.vatupdate.com/2026/01/25/moldova-e-invoicing-key-requirements-timeline-and-transition-to-mandatory-b2b-and-b2g-digital-invoices/) | consens |
| Pilot în ianuarie 2026, B2B obligatoriu din 01.10.2026 | [vatcalc](https://www.vatcalc.com/moldova/moldova-2025-mandatory-e-factura-consultation/), [RTC Suite](https://rtcsuite.com/moldovas-e-factura-the-2026-pivot-from-choice-to-mandate/), [Flick](https://www.flick.network/en-md/e-invoicing-moldova-efactura) | **neconfirmat**. Plan comunicat, fără act găsit |
| B2B rămâne voluntar. Nu există act legal pentru 01.10.2026. Lista SFS de obligați: 74 de companii (03.2026). Proiect de lege consultat în 02–03.2026 | [Beancount](https://beancount.io/blog/2026/10/04/moldova-tax-changes-2026-vat-threshold-e-invoicing-freelancer-guide) | plauzibil, dar sursă secundară |
| În proiectul de lege din 09.2026 (simplificarea legislației fiscale și vamale), „e-Factura obligatorie B2B” apare **doar ca propunere a unei firme private** în tabelul de sinteză al consultării, alături de mențiunea că un sistem tip e-Transport e „inexistent încă în RM” | [gov.md, NU-599-MF-2026](https://gov.md/sites/default/files/media/documents/sedinte-de-guvern/2026-09/NU-599-MF-2026.pdf), p. ~304–305 | sursă primară, dar **nu e o normă** |

**Verificare suplimentară (sfs.md, monitorul.fisc.md):** legis.md a răspuns cu 403, iar servicii.fisc.md e închis din 01.06.2025 (serviciile s-au mutat în „Cabinetul personal” de pe sfs.md). În catalogul e-Factura de pe [monitorul.fisc.md](https://monitorul.fisc.md/catalog/tematic/e-factura/) **nu apare niciun act din 2026 care să introducă obligativitatea generală B2B**. Cele mai recente: Ordinul SFS 121 din 04.03.2026 (ajustări pentru taxarea inversă la energie) și un articol din 20.11.2026 despre actele de predare-primire în e-Factura.

Cum funcționează lista SFS a obligaților ([Monitorul Fiscal](https://monitorul.fisc.md/lista-agentilor-economici-obligati-de-a-utiliza-factura-fiscala-electronica-e-factura-extinsa-/)):
- Baza legală: **Ordinul SFS 124/2019**, completat periodic (de exemplu Ordinul 157/2025 și Ordinul 489/2025, câte +10 firme). Lista avea ~78 de firme înainte de octombrie 2025, deci ~88 după.
- Criterii (Instrucțiunea aprobată prin Ordinul SFS 645/2018): plătitor de TVA, cu risc de neconformare identificat prin analiza de risc, care îndeplinește **cel puțin 3 din 10 criterii**. Exemple: vânzări ≥500.000 lei/lună cu puțin personal sau active, peste 20 % din achiziții de la furnizori care nu confirmă livrările, fondator străin sau neidentificabil, comerț en-gros fără depozit declarat, impozite plătite ≤2 % în ultimii 3 ani.
- Adică lista e un **instrument antifraudă**, nu o obligație generală.

Concluzie: până la o lege sau hotărâre publicată în Monitorul Oficial al RM, B2B în MD e **voluntar**, cu excepția listei SFS. Pentru un produs (de exemplu un import e-Factura → 1C), cererea pe termen scurt vine din firmele de pe listă și din cele care o folosesc voluntar, nu dintr-o obligație generală.

## Idei aplicabile

- **RO:** utilitarele pentru persoane fizice pe CNP (chirii, drepturi de autor) **nu** mai au cerere forțată de e-Factura. Ideile din [nota despre utilitare](../apps/2026-12-01-utilitare-plictisitoare-ro-md.md) care depindeau de asta se elimină.
- **MD:** nu construi un produs pe premisa „B2B obligatoriu din 10.2026”. Mai întâi se confirmă la SFS. Dacă obligația vine (2027?), primele unelte de import e-Factura → 1C vor avea un avantaj, deci e o temă de monitorizat.
- **Video:** „e-Factura pe CNP: ce s-a schimbat de la 1 iunie 2026 (cu textul legii)”. Subiect cu căutări mari, dar concurența de pe site-urile de contabilitate e mare.

## Întrebări deschise / următorii pași

- [ ] MD: verificare directă pe sfs.md / monitorul.gov.md a statutului e-Factura B2B (lege adoptată sau nu)
