# Google Play Families: restricții la reclame și IAP pentru jocurile pentru copii

- **Data:** 2026-12-01
- **Sursă:** paginile oficiale Google Play (linkuri în text). Nu am găsit modificări specifice din 2026: se verifică pagina live înainte de publicare
- **Categorie:** apps
- **Tag-uri:** #google-play #families #admob #copii #coppa #politici

> Context: [nota despre jocul Android cu reclame](2026-12-01-joc-android-reclame-promo-video.md).

## Rezumat (TL;DR)

- **Publicul-țintă se declară obligatoriu** în Play Console (grupe de vârstă) înainte de publicare. Dacă include copii (<13 ani), se aplică **Families Policy**.
- **Reclamele către copii sau către utilizatori cu vârstă necunoscută** se servesc doar prin **SDK-uri de reclame auto-certificate pentru Families** (AdMob are versiuni certificate). Reclamele trebuie să fie **nepersonalizate** și adecvate vârstei, iar dezvoltatorul răspunde de conținutul lor.
- **Public mixt** (copii + adulți) cere un **age screen neutru**, iar copiii văd doar reclame nepersonalizate.
- **IAP** în aplicațiile pentru copii trebuie să fie conforme cu Families Policy (fără presiune pe copii pentru achiziții). Dezvoltatorul răspunde și de asta.
- **Implicație (opinie):** un joc pentru copii are **eCPM mult mai mic** (doar reclame nepersonalizate și certificate) și mai mult risc de respingere. **Recomand ținta 13+ / „general”**, cu un stil vizual care nu atrage în mod special copiii (Google judecă și după aspectul aplicației).

## Note detaliate

| Regulă | Ce cere | Sursă |
|---|---|---|
| Families Policy (general) | aplicațiile care vizează copii respectă cerințele de conținut, reclame, date și IAP | [Families policy](https://support.google.com/googleplay/android-developer/answer/9893335) |
| Self-Certified Ads SDK | aplicațiile din Families care arată reclame copiilor sau utilizatorilor cu vârstă necunoscută folosesc **doar** SDK-uri auto-certificate | [Families Self-Certified Ads SDK Policy](https://support.google.com/googleplay/android-developer/answer/12918983) |
| Public mixt | age screen neutru. Copiii: doar reclame nepersonalizate | [Families policy](https://support.google.com/googleplay/android-developer/answer/9893335) |
| Target audience | selecție obligatorie a grupelor de vârstă în Play Console | idem |
| Ad ID | restricții la folosirea Advertising ID pentru copii | [Play: Ad ID](https://play.google.com/about/monetization-ads/ads/ad-id) |
| Ad Manager / AdMob | dacă selectezi doar grupe de copii, se servesc reclame conforme Families, dar obligațiile legale (COPPA, GDPR-K) rămân | [Ad Manager policies](https://support.google.com/admanager/answer/9467073) |
| Actualizări | lista de schimbări de politică | [Policy updates](https://support.google.com/googleplay/android-developer/answer/14550832) |

### Ce înseamnă pentru monetizare (opinie)

- **Fără reclame personalizate → eCPM semnificativ mai mic.** Peste asta vine eCPM-ul deja mic pentru RO/MD ([nota despre venitul pe vizualizare](../social-media/2026-12-01-venit-pe-vizualizare-ro-md.md)).
- **Rewarded video** rămâne posibil, dar cu SDK certificat și conținut verificat.
- **GDPR:** în UE, pentru reclame personalizate e nevoie oricum de un CMP (consimțământ). Pentru copii, consimțământul parental complică lucrurile mult.

## Idei aplicabile

1. **Primul joc: public-țintă 13+** (sau 18+ dacă e cazul), fără personaje sau stil „pentru copii”. Evită Families Policy și păstrează reclamele personalizate (cu consimțământ GDPR).
2. Dacă vreodată facem un joc educativ pentru copii, **monetizarea se face prin plată unică sau abonament pentru părinți**, nu prin reclame.
3. Checklist de lansare: target audience, Data safety form, CMP pentru UE (Google UMP SDK), politică de confidențialitate.

## Întrebări deschise / următorii pași

- (fără sarcini noi)
