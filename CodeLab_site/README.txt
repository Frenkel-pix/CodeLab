# CodeLab – Informatică

Website cu trei pagini separate:
- `index.html` – pagina principală / parcurs și statistici
- `editor.html` – editorul vizual și provocările
- `guide.html` – ghidul blocurilor

Fișiere comune:
- `assets/styles.css` – designul comun
- `assets/app.js` – provocări, blocuri, XP, serie, insigne și salvarea progresului

## Publicare
Încarcă toate fișierele și folderul `assets` în aceeași locație pe hosting (de exemplu, rădăcina site-ului GitHub Pages). Nu schimba structura folderelor.

Pagina principală este `index.html`. Logo-ul CodeLab duce întotdeauna înapoi la această pagină.

## Salvarea progresului
Progresul se păstrează în `localStorage` al browserului și este comun celor trei pagini pe același domeniu și în același browser. Nu este încă sincronizat între dispozitive sau între browsere diferite. La prima încărcare, versiunea nouă încearcă să preia automat progresul salvat de CodeLab v3, dacă acesta există în același browser și domeniu.

## Recompense
- 10 XP pentru fiecare provocare rezolvată corect.
- Bonus de 5 XP la fiecare 3 provocări consecutive.
- Insigne: Începător, Explorator (20 XP), Constructor (50 XP), Expert (100 XP), Maestru (150 XP).
