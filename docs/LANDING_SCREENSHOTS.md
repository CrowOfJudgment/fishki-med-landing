# Materiały na stronie Fishki

Strona pokazuje wyłącznie zrzuty i nagrania z działającej aplikacji Fishki na iOS. Wersje polska i angielska mają osobne materiały w `public/images/app-screenshots/landing`. Komponenty wybierają je przez `lib/landing-screenshots.ts`.

## Źródło

Na osobnym symulatorze iPhone Air z iOS 27 uruchomiono lokalną aplikację Fishki Test z pakietem JavaScript z `fishki-app`, gałąź `develop`, wersja `f12e467`. Jako bazę natywną wykorzystano lokalną kompilację symulatorową Fishki Test 1.0.4 (6).

Talie, terminy i postęp są przykładowe. Na symulatorze zapisano talie biologiczne i fiszkę z przygotowanym do tego ćwiczenia rysunkiem komórki. Plan egzaminu z biologii obejmuje 48 i 34 fiszki z dwóch talii. W dniu nagrania aplikacja wybrała 9 powtórek i 6 nowych fiszek. Talię hiszpańską zaimportowano ze schowka.

Tylko w scenie Grup tymczasowa wersja symulatorowa dostarczała przykładowy profil, talie i wydarzenia z pamięci zamiast z serwera. Widoki, gesty i przejścia pochodzą z aplikacji. Nagranie prezentuje interfejs. Nie sprawdza synchronizacji między kontami.

## Ekrany i nagrania

| Widok | Polski | Angielski |
| --- | --- | --- |
| Edytor fiszki obrazkowej | `editor-pl.webp` | `editor-en.webp` |
| Wycinek listy talii | `decks-pl.webp` | `decks-en.webp` |
| Wycinek planu na dziś | `today-pl.webp` | `today-en.webp` |
| Postęp materiału | `progress-pl.webp` | `progress-en.webp` |
| Sesja na dziś | `session-pl.webp` | `session-en.webp` |
| Kalendarz, egzamin i rozpoczęcie nauki | `plan-pl.webp`, `plan-pl.mp4` | `plan-en.webp`, `plan-en.mp4` |
| Podgląd i import ze schowka | `import-pl.webp`, `import-pl.mp4` | `import-en.webp`, `import-en.mp4` |
| Odsłonięcie podpisów na rysunku | `mask-pl.webp`, `mask-pl.mp4` | `mask-en.webp`, `mask-en.mp4` |
| Szybka nauka i ocena gestem | `review-pl.webp`, `review-pl.mp4` | `review-en.webp`, `review-en.mp4` |
| Grupa, talie i wspólne wydarzenia | `groups-pl.webp`, `groups-pl.mp4` | `groups-en.webp`, `groups-en.mp4` |

Pełne ekrany WebP mają 1260 × 2736 px. Każde nagranie ma swój zrzut początkowy. Klipy MP4 wykorzystują H.264, 700 × 1520 px, 30 klatek na sekundę i nie zawierają audio. Pokaz odtwarza widoczny klip do końca, po czym przechodzi do następnego. Przy ograniczeniu ruchu odtwarzanie wymaga naciśnięcia przycisku.

Kod w `public/images/ios-qr.svg` prowadzi bezpośrednio do `APP_STORE_URL` z `lib/site.ts`. Po zmianie adresu aplikacji trzeba wygenerować go ponownie.

Podglądy udostępnianych linków `fishki-share-pl.jpg` i `fishki-share-en.jpg` mają 1200 × 630 px. To zrzuty uproszczonej sekcji otwierającej stronę, z nazwą aplikacji i tekstem w języku linku.
