# Desene animate virale făcute cu AI (Claude Code + Remotion + ElevenLabs) și monetizarea prin bannere

- **Data:** 2026-11-27
- **Sursă:** [Вирусные Мультики через Claude принесли мне 1750$](https://www.youtube.com/watch?v=hhGFlBoJ-0o), canalul 🥷SOLOMON, publicat pe 2026-11-24, durată 9:23, limba rusă
- **Transcriere:** [`sources/hhGFlBoJ-0o.ru.txt`](../../sources/hhGFlBoJ-0o.ru.txt) (subtitrare automată YouTube, nu am vizionat video-ul, deci nu am văzut stilul vizual)
- **Categorie:** video
- **Tag-uri:** #ai-video #remotion #claude-code #elevenlabs #shorts #tiktok #monetizare #seriale

> **Atenție la bias:** video-ul e un funnel spre canalul Telegram al autorului (skill, prompturi, „listă de advertiseri verificați”) și spre o comunitate plătită „de trafic”. Cifra de 1.750 $ în 7 zile nu e dovedită în transcriere.

## Rezumat (TL;DR)

- **Formatul viral:** desene animate simple, în stil comic, organizate ca **seriale**. Fiecare episod se oprește în punctul culminant, așa că partea a 4-a strânge tot atâtea vizualizări ca prima.
- **Producția este făcută aproape integral de Claude:** analizează 10–15 clipuri de referință, scrie scenariul, generează vocea prin ElevenLabs și montează animația **prin cod, în Remotion**, apoi își verifică singur cadrele.
- **Cel mai util truc:** pui un cadru din clipul tău lângă un cadru dintr-un clip viral și ceri „compară și apropie-l cât mai mult”.
- **Monetizarea** se face prin „баннерка”: un banner publicitar plasat la mijlocul clipului, plătit per vizualizări. Autorul pretinde **500 $ la un milion de vizualizări**. Sursele din industrie dau cifre mult mai mici (vezi mai jos).
- **Risc major (inferența mea, verificată parțial):** în nișa rusofonă, „баннерка” înseamnă în mare parte reclamă la cazinouri și case de pariuri. Asta încalcă regulile TikTok și poate fi ilegal în multe țări.

## Note detaliate

### De ce merg aceste desene animate

- Animația e simplă, în stil comic. Ce contează e **eroul și povestea**, nu calitatea desenului.
- **Structura de serial:** fiecare episod se termină cu un cliffhanger, iar spectatorul caută singur partea a 2-a, a 3-a, a 4-a.
- **Coperta:** titlul serialului scris mare, numărul părții și eroul cu o emoție vizibilă. Cine vede „partea 4” în profil vrea să înceapă cu partea 1.
- **Cele mai bune teme sunt cele de tipul „tu în locul eroului”:** ce faci dacă te prinde cineva pe stradă, cum ieși dintr-o mașină care se scufundă, cum te porți la un incendiu. Spectatorul se întreabă ce ar face el și urmărește clipul până la capăt.
- **Structura scenariului:**
  1. Hook în prima frază („Dacă te-a prins cineva pe stradă și te trage în mașină, nu te lăsa dus”).
  2. Poveste la persoana I, cu tensiune care crește.
  3. Aluzie la continuare („O săptămână mai târziu, mașina stătea la scara blocului meu. Ce am făcut, în partea a 2-a”).
  4. CTA de tipul „Trimite-i unui prieten”, ca oamenii să distribuie clipul în mesaje private.
- **Greșeala tipică a începătorilor:** îi cer lui Claude „fă-mi un desen animat asemănător” și primesc un fundal întunecat, casete mici și text mărunt, fără erou și fără poveste.

### Workflow-ul în 5 pași

| Pas | Ce faci | Unelte |
|---|---|---|
| 1. Pregătirea | Instalezi Claude Desktop, adaugi skill-ul pentru desene animate (Customize → Skills → Add) și creezi un folder separat pentru proiect | Claude Desktop, un skill (al autorului e pe Telegram) |
| 2. Referințele | Pe TikTok cauți „ИИ-мультики” și dai like la tot, ca să-ți aducă algoritmul concurenții în recomandări. Alegi 10–15 clipuri virale **de același format** (același desen, lungime asemănătoare, cu continuare), le descarci în folderul proiectului și îi ceri lui Claude să analizeze hook-ul, structura și cliffhanger-ul. Claude propune apoi 10 idei de serii | TikTok, un bot Telegram pentru descărcare |
| 3. Scenariul | În Claude Code alegi skill-ul și modelul Opus cu effort mediu. Alegi o idee, iar Claude scrie scenariul după formula extrasă din referințe | Claude Code |
| 4. Vocea | Generezi vocea în ElevenLabs. Autorul spune că poate lucra și Claude în locul tău prin extensia Claude for Chrome. **Ponturi:** îi ceri lui Claude să scurteze toate pauzele mai lungi de 1 s la 0,3 s, pentru un ritm rapid | ElevenLabs, Claude in Chrome |
| 5. Montajul | Încarci vocea în proiect. Claude desenează scenele, personajele și mișcările de cameră **prin cod în Remotion**. Înainte de randare verifică cadrele (personaj ieșit din ecran, obiect peste față, text peste imagine) și le corectează singur. Corecturile le ceri în limbaj natural. **Ultimul pas:** compari cadru cu cadru cu clipul de referință viral | Remotion, Claude Code |

### Monetizarea: „баннерка” (bannerul publicitar)

- **Schema:** pui bannerul advertiserului la mijlocul clipului și îl postezi pe YouTube Shorts, TikTok și Instagram. Advertiserul plătește per 1.000 de vizualizări. Nu ai nevoie de monetizarea oficială YouTube.
- **Cât spune autorul că se câștigă:** 500 $ la 1 milion de vizualizări, deci o serie de 5 clipuri ar aduce 2.500 $.
- **Cum găsești advertiseri:** te uiți în feed ce bannere apar în clipurile altora, îți notezi 5–10 advertiseri și le scrii direct.
- **Riscuri pe care le recunoaște chiar autorul:** găsirea unui advertiser durează săptămâni și unii sunt țepe (strângi 10 milioane de vizualizări și nu primești plata). „Soluția” lui e lista de pe Telegram, adică tot funnel-ul.

## Verificarea afirmațiilor

| Afirmație | Ce am găsit | Concluzie |
|---|---|---|
| Claude poate face video „prin cod” în Remotion | Remotion are [Agent Skills oficiale](https://www.remotion.dev/docs/ai/skills) (`npx skills add remotion-dev/skills`), compatibile cu Claude Code, lansate la începutul lui 2026 | **Adevărat.** Tehnica e reală și reutilizabilă |
| ElevenLabs dă ~10 minute gratuit pe lună | Planul gratuit are 10.000 de credite pe lună, adică ~10 minute de TTS. **Nu permite uz comercial** și cere atribuire. Uzul comercial începe de la planul Starter (~5–6 $/lună) | Adevărat, **cu o omisiune importantă**: pe planul gratuit nu ai voie să monetizezi |
| 500 $ la un milion de vizualizări din bannere | Partnerkin (o publicație din industria de afiliere) dă ~7 $ la un milion pentru gambling rusofon în Shorts și până la ~300 $ la un milion pentru Tier-1. Programul de afiliere 1Win dă 3–4 ruble la 1.000 de vizualizări (~3–4.000 de ruble la un milion) | **Foarte îndoielnic.** Cifra reală e probabil cu unul sau două ordine de mărime mai mică, în funcție de țară |
| Ce sunt de fapt bannerele | Partnerkin descrie explicit plata pentru afișarea bannerelor de **cazinouri și case de pariuri** în YouTube Shorts. Advertiserii recomandă să eviți în subtitrări cuvinte ca „cazino”, ca să nu fie blocate afișările | Autorul nu numește nișa, dar formatul descris corespunde gambling-ului (**inferența mea**) |
| E sigur pentru platforme | TikTok interzice în Community Guidelines conținutul care promovează gambling-ul, iar conținutul sponsorizat trebuie marcat (commercial content disclosure). Reclamele de gambling sunt permise doar ca ads plătite, în piețele unde gambling-ul e legal | **Nu.** Risc de ban de cont, iar în multe jurisdicții reclama la cazinouri nelicențiate e ilegală |

Surse: [Remotion, AI Skills](https://www.remotion.dev/docs/ai/skills) · [Remotion, Skills](https://www.remotion.dev/skills) · [Tella, Remotion + Claude Code](https://www.tella.com/blog/how-to-use-remotion-agent-skills-with-claude-code) · [Dupple, ElevenLabs free](https://dupple.com/learn/is-elevenlabs-free) · [BIGVU, ElevenLabs pricing 2026](https://bigvu.tv/blog/elevenlabs-pricing-2026-plans-credits-commercial-rights-api-costs/) · [Partnerkin, YouTube Shorts și case de pariuri](https://partnerkin.com/blog/articles/youtube-shorts-bookmakers) · [Partnerkin, tag Shorts](https://partnerkin.com/tag/youtube+shorts) · [Lilys AI, câștiguri din bannere](https://lilys.ai/notes/ru/youtube-shorts-monetization-20260112/reels-shorts-tiktok-banner-earnings) · [TikTok, Regulated Commercial Activities](https://www.tiktok.com/community-guidelines/en/regulated-commercial-activities) · [TikTok Ads, Gambling and Games](https://ads.tiktok.com/help/article/tiktok-ads-policy-gambling-and-games) · [TikTok, Branded Content Policy](https://www.tiktok.com/legal/bc-policy?lang=kk)

## Idei aplicabile

**Ce merită preluat (partea legitimă și valoroasă):**
- **Pipeline-ul tehnic:** Claude Code + Remotion skills + ElevenLabs pentru a produce în serie clipuri scurte animate, fără editor video. Merge pentru **propriul conținut**: explicații, educație, promovarea unui produs sau a unei aplicații.
- **Formatul de serial cu cliffhanger** și coperta „Partea N” cu titlu mare și erou emoțional, ca un clip viral să tragă vizualizări pe tot serialul.
- **Teme „tu în locul eroului”**, ușor de adaptat la nișe utile: siguranță personală, prim ajutor, fraude online, situații de criză.
- **Analiza referințelor:** 10–15 clipuri virale de același format → îi ceri lui Claude formula (hook, ritm, punct de oprire) → 10 idei. Se poate face pentru orice nișă.
- **Ponturi de ritm:** pauzele din voce scurtate la 0,3 s, hook-ul în prima frază și „trimite-i unui prieten” la final.
- **Compararea cu un clip viral:** un cadru din clipul tău lângă un cadru de referință, ca Claude să ajusteze luminozitatea, mărimea subtitrărilor și compoziția.

**Monetizare alternativă, fără gambling:**
- Monetizarea oficială: YouTube Partner Program, TikTok Creator Rewards.
- Promovarea propriului produs sau a propriei aplicații în clipuri (se leagă de pattern-ul „produs-vitrină” din [nota despre business-uri plictisitoare](../startups/2026-11-27-5-businessuri-it-plictisitoare.md)).
- Afiliere legală, marcată corect ca conținut comercial.
- Vânzarea serviciului „desene animate AI la cheie” către afaceri locale, cu ElevenLabs pe un plan comercial.

**De evitat:** bannerele de cazinouri și pariuri, mai ales nemarcate. Riscurile sunt banul de cont, problemele legale și advertiserii care nu plătesc.

**Idei de teme video:** vezi [idei de teme](../topics/2026-11-27-idei-desene-animate-ai.md).

## Întrebări deschise / următorii pași

- Testul practic al pipeline-ului: un episod pilot cu Claude Code + Remotion skills, cu măsurat timpul și calitatea.
- Ce rate CPM reale plătesc TikTok Creator Rewards și YouTube Shorts pentru publicul RO/MD în 2026?
- Ce reglementează legea în România și Moldova privind promovarea jocurilor de noroc de către influenceri?
