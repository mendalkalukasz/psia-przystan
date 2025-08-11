Psia Przystań — Next.js + Tailwind skeleton
==========================================

Co jest w paczce
- Minimalny projekt Next.js z Tailwind (pliki w /mnt/data/psia-przystan)
- Publiczne obrazy w: public/images/
  - przystan.png (logo, użyte w header)
  - mockup_full.png (pełna makieta)
  - hero.jpg (wyciągnięte z makiety, użyte jako hero)
  - gallery1.jpg .. gallery6.jpg (miniatury do galerii)
- Proste komponenty w src/components/
  - Header, Hero, About, Services, Reservation (atrapa formularza i kalendarza), Gallery, Footer
- tailwind.config.js, postcss.config.js, package.json

Uruchomienie lokalne
1. Zainstaluj Node.js (v16+ recommended) i npm/yarn.
2. Otwórz terminal i przejdź do katalogu projektu:
   cd /workspace/psia-przystan   (lub tam gdzie wypakujesz ZIP)
3. Zainstaluj zależności:
   npm install
4. Uruchom serwer deweloperski:
   npm run dev
5. Otwórz w przeglądarce: http://localhost:3000

Gdzie zamienić zdjęcia / teksty
- Logo: public/images/przystan.png
- Pełna makieta / źródło: public/images/mockup_full.png
- Hero: public/images/hero.jpg
- Galeria: public/images/gallery1.jpg .. gallery6.jpg
- Teksty: komponenty znajdują się w src/components/*.js (np. About.js, Hero.js).
- Strona główna to pages/index.js — możesz tam zmienić kolejność sekcji i treści.

Fonty
- W projekcie użyłem Google Fonts: Poppins (nagłówki) + Inter (tekst).
  Linki do fontów są zaimportowane w pages/_app.js poprzez globalny CSS (src/styles/globals.css).
  Jeśli chcesz inne fonty, edytuj import w src/styles/globals.css i tailwind.config.js (rodzina fontów).

Gotowe do dalszego rozwijania
- To szkielet z atrapami formularza i kalendarza (bez logiki).
- Kolejne kroki: konfiguracja CMS, backend, form handling, interaktywny kalendarz, hosting.

Plik ZIP
- Projekt został zapakowany do: /mnt/data/psia-przystan.zip