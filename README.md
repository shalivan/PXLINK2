# PXL&INK

Wiki na Hexo i NexT (Muse). Strona główna to chmura tagów. Lista notatek jest pod `/notes/`, a kategorie pod `/categories/`. Wyszukiwanie otwiera też Ctrl+K.

## Edycja w Obsidianie

Otwórz folder `source` jako vault. Pliki Markdown z `_posts` trafiają na stronę. Trzymaj prywatne kopie poza `source`. Katalogi `_COPY_UNPUBLISHED`, `pxl_ink_old` i konfiguracja `.obsidian` są pomijane przez Git.

Przykład pliku `source/_posts/AIR/Reface.md`

```markdown
---
title: ♪ Yamaha Reface
permalink: /reface/
categories: [DTA]
tags: [Audio, Music]
description: Configs
---

[[Music]] · [[Synthesizers|Synths]]
```

Wybieraj unikalne nazwy plików i adresy. Data w nazwie jest zbędna. Zachowanie pola `permalink` pozwala zmienić nazwę pliku bez zmiany adresu. W Obsidianie warto włączyć aktualizowanie linków przy zmianie nazwy.

Skrypt `scripts/wiki.js` odczytuje proste wikilinki po nazwie pliku. Odwołania do nieopublikowanych notatek pokazuje jako tekst. Obrazek `![[foto.png]]` wskazuje na `source/src/foto.png`, a `![[src/hou/foto.png]]` na `source/src/hou/foto.png`. Działają też dotychczasowe ścieżki Markdown i HTML od `/src/`.

## Lokalnie

Z Node.js 24 i npm uruchom w katalogu projektu

```sh
npm ci
npm start
```

Otwórz [localhost:4000](http://localhost:4000/). Polecenie `npm run build` generuje od zera folder `public`. Do podglądu gotowej strony wystarczy serwer HTTP, np. `python -m http.server 4000 --bind 127.0.0.1 --directory public`. Otwarcie HTML przez `file://` nie zapewnia działania wyszukiwarki ani ścieżek od katalogu głównego.

## GitHub Pages

1. Wgraj projekt razem z `.github/workflows/pages.yml` i `package-lock.json` do repozytorium na GitHubie.
2. W **Settings → Pages → Build and deployment → Source** wybierz **GitHub Actions**.
3. Uruchom **Actions → Publish wiki → Run workflow** albo wyślij kolejny commit do `main` lub `master`.

Workflow pobiera adres z ustawień Pages, kompiluje stronę i publikuje wyłącznie `public`. Działa również w podkatalogu repozytorium. Nie wymusza domeny pxl.ink. Adres w `_config.yml` jest używany przy zwykłym lokalnym buildzie.

## Wygląd i menu

Logo prowadzi do chmury tagów. Skróty kategorii edytujesz w `_config.next.yml`. Etykieta RTG prowadzi do kategorii PXL. Na telefonie menu rozwija się po dotknięciu trzech kropek.

Domyślnie strona otwiera się w trybie ciemnym. Przycisk **Light / Dark** zapamiętuje wybór w przeglądarce. Pliki w `theme/` rozszerzają NexT bez zmian w kodzie pakietu npm. Kolory są w `variables.styl` i `styles.styl`. Skrypt `scripts/fonts.js` dołącza do buildu Lato i ikony Font Awesome z lokalnych zależności npm.
