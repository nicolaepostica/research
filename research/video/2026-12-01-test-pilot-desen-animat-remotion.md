# Test practic: episod pilot de desen animat cu Claude Code + Remotion + ElevenLabs

- **Data:** 2026-12-01
- **Sursă:** experiment propriu. Cod sursă în [`sources/pilot-teapa-ep1/`](../../sources/pilot-teapa-ep1/). Video-ul (4,1 MB) nu e în repo, conform regulii fără fișiere mari
- **Categorie:** video
- **Tag-uri:** #remotion #elevenlabs #claude-code #animatie #experiment #shorts

> Verifică ipotezele din [nota despre desene animate AI](2026-11-27-desene-animate-ai-claude-remotion.md). Subiectul vine din seria #2 „Țeapa” din [ideile de teme](../topics/2026-11-27-idei-desene-animate-ai.md).

## Rezumat (TL;DR)

- **A mers din prima încercare:** episodul „Țeapa – Ep. 1: Apelul de la «bancă»” are **34 s**, e vertical 1080×1920 la 30 fps, cu **3 voci în română** (narator, escroc, bunica), 2 personaje vectoriale originale cu gura animată pe replici, subtitrări tip „mașină de scris”, SMS animat, ecran STOP și listă de sfaturi.
- **Timp:** ~4 minute de ceas pentru tot pipeline-ul, din care instalarea Remotion ~30 s, vocile ~20 s, randarea **42 s**. La asta se adaugă timpul de scriere a codului de către agent: un singur fișier `Episode.tsx` de ~200 de linii.
- **Cost:** **0 $**, pe planul gratuit ElevenLabs (442 din 10.000 de caractere pe lună). Pe un plan plătit, ~450 de caractere costă câțiva cenți. Remotion e gratuit pentru persoane fizice și echipe mici (vezi licența).
- **Calitatea vocii:** transcrierea automată (ElevenLabs Scribe) a recunoscut româna cu probabilitate 1,0 și a redat textul **aproape identic**. Doar „unu” a devenit „1” și câteva semne de punctuație diferă, deci pronunția e inteligibilă. Nu am putut asculta subiectiv intonația sau emoția.
- **Calitatea vizuală (din cadre):** curată, stil „flat”, lizibilă pe mobil. Limite: animație simplă (fără mers sau gesturi), fața bunicii e parțial acoperită de caseta de subtitrare în scena apelului, iar stilul e „explicativ”, nu „cinematic”. Pentru un serial cu emoție ar trebui planuri generate video (vezi [uneltele pentru personaj consistent](2026-12-01-personaj-ai-consistent-unelte.md)).

## Note detaliate

### Pipeline folosit

| Pas | Unealtă | Detalii |
|---|---|---|
| Script | Claude Code | 6 replici (442 de caractere), structură hook → conflict → STOP → sfaturi → cliffhanger |
| Voci | ElevenLabs `eleven_multilingual_v2`, `language_code=ro` | vocile Daniel (narator), Callum (escroc), Lily (bunica). Durata fiecărui MP3 citită cu ffprobe → sincronizare automată |
| Animație | Remotion 4.0.290 + React 18 | personaje SVG desenate în cod, gura animată când personajul vorbește, `spring()` pentru apariții, tranziții pe scene |
| Randare | `remotion render` (Chrome headless descărcat automat) | 1027 de cadre în 42 s (concurrency 4) |
| Verificare | ffmpeg (planșă de cadre) + ElevenLabs Scribe (STT) | QA automat, fără să privească un om |

### Probleme întâlnite

- Mediul nu avea npm. L-am descărcat ca tarball în scratchpad (rezolvat în ~10 s).
- Fontul specificat (DejaVu Sans) nu era instalat → am trecut pe Noto Sans. **Lecție:** pentru serie, fontul se include în proiect (`@remotion/google-fonts` sau fișier local).
- Subtitrarea acoperă partea de jos a personajului. Se rezolvă cu layout dedicat (personaj mai sus, subtitrare mai mică).

### Ce confirmă și ce nu

| Ipoteză (din nota originală) | Rezultat |
|---|---|
| „Claude Code + Remotion poate face un desen animat fără animator” | ✅ pentru stilul explicativ / motion graphics |
| Cost aproape zero | ✅ 0 $ pe planul gratuit, cenți pe planul plătit |
| Calitate comparabilă cu desenele animate „reale” | ❌ animația e simplă. Pentru emoție și mișcare e nevoie de video generat (Kling etc.) sau de un animator |
| Româna în TTS e utilizabilă | ✅ inteligibilă (STT o redă aproape perfect). Naturalețea trebuie ascultată de un om |
| Producție în serie | ✅ șablonul e reutilizabil: un episod nou = alt `lines.json` + scenele specifice |

## Idei aplicabile

1. **Formatul „Țeapa” e gata de serie:** fiecare episod = o schemă de fraudă (colet, investiții, „nepotul la necaz”, OLX). Cu șablonul existent, un episod nou cere în principal script + 1–2 scene noi.
2. **Variantă hibrid:** păstrăm Remotion pentru subtitrări, STOP-uri, liste, branding, iar planurile cu personajul le generăm cu Kling/Hailuo. Cost estimat <20 $/episod (vezi [nota despre unelte](2026-12-01-personaj-ai-consistent-unelte.md)).
3. **Video meta:** „Am făcut un desen animat în 4 minute cu AI, iată codul” (ideea #5 din [ideile de teme](../topics/2026-11-27-idei-desene-animate-ai.md)), cu planșa de cadre și costul real (0 $).
4. **Următorul pas înainte de publicare:** ascultare umană a vocilor, font inclus în proiect, layout fără suprapuneri, apoi test pe TikTok/Shorts (retenție la 3 s).

## Întrebări deschise / următorii pași

- [ ] Ascultare și ajustare a vocilor (intonație, emoție) + publicare de test a episodului 1 pe Shorts/TikTok (retenție, comentarii)
