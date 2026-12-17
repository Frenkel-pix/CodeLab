# CodeLab – Informatică

Website-ul are patru pagini HTML separate:
- index.html – pagina principală și progresul cursului
- editor.html – editorul vizual și cele 15 provocări de programare
- guide.html – ghidul blocurilor
- cybersecurity-ai.html – lecții introductive și jocul Cybersecurity & AI

Fișiere comune:
- assets/styles.css – stilurile și designul comun
- assets/app.js – blocuri, provocări, quiz, XP, insigne și salvarea progresului

## Jocul Cybersecurity & AI
- 8 întrebări afișate pe rând: 4 despre siguranța online și 4 despre inteligența artificială.
- Trei variante de răspuns pentru fiecare întrebare.
- Feedback imediat; răspunsurile greșite pot fi încercate din nou.
- După un răspuns corect apare explicația și se deblochează întrebarea următoare.
- La final apare scorul rundei și numărul de XP câștigate.
- Fiecare întrebare oferă 5 XP o singură dată. La rejucare nu se acordă din nou XP.
- Întrebarea curentă și răspunsurile sunt păstrate după refresh.

## Publicare
Încarcă toate fișierele și folderul assets în aceeași locație pe hosting (de exemplu, rădăcina site-ului GitHub Pages). Păstrează structura folderelor. Pagina principală este index.html. Logo-ul CodeLab duce întotdeauna înapoi la pagina principală Informatică.

## Salvarea progresului
Progresul este salvat în localStorage și este comun celor patru pagini pe același domeniu și în același browser. Nu este sincronizat între dispozitive sau browsere diferite. XP-ul și întrebările deja rezolvate din versiunea anterioară sunt păstrate.

## Recompense
- 10 XP pentru fiecare provocare de programare rezolvată.
- Bonus de 5 XP la fiecare 3 provocări de programare consecutive.
- 5 XP pentru fiecare întrebare nouă rezolvată corect în jocul Cybersecurity & AI.
- Insigne: Începător, Explorator (20 XP), Constructor (50 XP), Expert (100 XP), Maestru (150 XP).
