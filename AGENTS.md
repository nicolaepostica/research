# AGENTS.md

Instrucțiuni pentru agenții AI (Claude Code, Codex etc.) care lucrează în acest repository.

## Scopul proiectului

Repository dedicat **research-ului**, nu codului de producție. Temele acoperite:

- **Aplicații**: cum se construiește o aplicație, stack-uri, arhitectură, MVP, monetizare.
- **Startupuri**: studii de caz, pattern-uri ale startupurilor de succes.
- **Marketing**: strategii, canale, funnel-uri, branding.
- **Video și content**: idei și teme pentru video, scenarii, formate, unelte (inclusiv AI pentru animație/video).
- **Social media management**: planificare, programare, analiză, creștere pe platforme.
- **Alte teme**: orice subiect nou adăugat în `TODO.md`.

## Punctul de start: `TODO.md`

`TODO.md` este coada de lucru. Fiecare linie este o sarcină de research, de obicei un link plus o scurtă descriere.

Fluxul de lucru:

1. Citește `TODO.md` și alege primul element neprocesat (sau pe cel cerut de utilizator).
2. Fă research-ul și salvează rezultatul ca notă în folderul potrivit (vezi structura de mai jos).
3. Marchează elementul în `TODO.md` ca rezolvat, cu link către notă:
   `- [x] <link> - <descriere> → [notă](research/startups/2026-11-27-pattern-uri-startupuri.md)`
4. Dacă research-ul generează idei sau întrebări noi, adaugă-le ca elemente noi `- [ ]` în `TODO.md`.

Nu șterge elementele din `TODO.md`; doar le bifezi.

## Structura folderelor

Creează folderele când e nevoie de ele, nu dinainte:

```
TODO.md                 # coada de sarcini
AGENTS.md               # acest fișier
README.md               # tabel cu repo-uri/unelte Claude Code studiate (skills, plugins, CLI-uri)
SECURITY_AUDIT_REPORT.md # audit de securitate al acelor repo-uri
repos/                  # clone locale ale repo-urilor auditate (ignorat de git)
research/
  apps/                 # dezvoltare de aplicații
  startups/             # studii de caz, pattern-uri
  marketing/
  video/                # producție video, unelte, animație AI
  content/              # strategie de content, formate
  social-media/         # management rețele sociale
  topics/               # idei de teme pentru video și content
  misc/                 # orice nu se încadrează în categoriile de mai sus
sources/                # transcrieri, extrase brute (opțional)
```

Numele fișierelor: `YYYY-MM-DD-slug-scurt.md`, cu litere mici și cratime.

## Șablon pentru o notă de research

```markdown
# Titlu

- **Data:** YYYY-MM-DD
- **Sursă:** <link(uri)>
- **Categorie:** apps | startups | marketing | video | content | social-media | topics | misc
- **Tag-uri:** #tag1 #tag2

## Rezumat (TL;DR)
3–5 puncte cu ideile principale.

## Note detaliate
Conținutul structurat pe secțiuni.

## Idei aplicabile
Ce putem folosi concret: idei de video, de aplicație, tactici de marketing.

## Întrebări deschise / următorii pași
Lucruri de verificat → se adaugă și în TODO.md.
```

## Reguli de lucru

- **Limba**: notele se scriu în română, cu diacritice corecte. Termenii tehnici și numele proprii rămân în original.
- **Surse**: fiecare afirmație importantă are o sursă (link). Separă clar faptele de opiniile și ipotezele tale.
- **Nu inventa**: dacă nu poți accesa o sursă (de exemplu, un video fără transcriere), spune asta explicit în notă. Nu rezuma un conținut pe care nu l-ai citit.
- **Video YouTube**: agentul nu poate viziona video. Folosește transcrierea (de exemplu `yt-dlp --write-auto-subs --skip-download --sub-langs "ro,en,ru" <url>`), descrierea și comentariile. Salvează transcrierile brute în `sources/`, dacă sunt utile.
- **Actualitate**: notează data research-ului. Prețurile, uneltele și statisticile se schimbă repede, așa că le verifici cu căutări recente.
- **Concizie**: preferă liste și tabele în loc de text lung. Secțiunea „Idei aplicabile” este cea mai valoroasă.
- **Idei de teme pentru video**: le strângi în `research/topics/`, cu titlu propus, unghi/hook, public-țintă și sursa inspirației.

## Git

- Commit-uri mici, câte unul pentru fiecare notă sau sarcină finalizată, de exemplu `research: pattern-uri startupuri de succes`.
- Nu face commit la fișiere mari (video, audio). Transcrierile text sunt în regulă.
