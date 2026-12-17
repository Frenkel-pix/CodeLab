# CodeLab – Informatică

Website cu patru pagini HTML separate:
- `index.html` – pagina principală / parcurs și statistici
- `editor.html` – editorul vizual și cele 15 provocări
- `guide.html` – ghidul blocurilor
- `cybersecurity-ai.html` – teorie simplă și quiz despre siguranță online și AI

Fișiere comune:
- `assets/styles.css` – designul comun
- `assets/app.js` – navigare, blocuri, progres, XP, insigne și salvare

## Publicare
Încarcă toate fișierele și folderul `assets` în aceeași locație pe hosting (de exemplu, rădăcina site-ului GitHub Pages). Nu schimba structura folderelor. Pagina principală este `index.html`. Logo-ul CodeLab duce întotdeauna înapoi la pagina principală Informatică.

## Salvarea progresului
Progresul este salvat în `localStorage` și este comun celor patru pagini pe același domeniu și în același browser. La prima încărcare, versiunea nouă încearcă să preia progresul salvat de CodeLab v3 dacă acesta există în același browser și domeniu. Progresul nu este sincronizat între dispozitive sau browsere.

## Recompense
- 10 XP pentru fiecare provocare de programare rezolvată.
- Bonus de 5 XP la fiecare 3 provocări de programare consecutive.
- 5 XP pentru fiecare răspuns corect la quiz-ul Cybersecurity & AI (6 întrebări).
- Insigne: Începător, Explorator (20 XP), Constructor (50 XP), Expert (100 XP), Maestru (150 XP).
