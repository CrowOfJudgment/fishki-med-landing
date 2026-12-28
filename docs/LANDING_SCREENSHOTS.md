# Materiały na stronie Fishki

Strona pokazuje wyłącznie zrzuty i nagrania z działającej aplikacji Fishki na iOS. Wersje polska i angielska mają osobne materiały w `public/images/app-screenshots/landing`. Komponenty wybierają je przez `lib/landing-screenshots.ts`.

## Źródło

28 grudnia 2026 r. na osobnym symulatorze iPhone 17 Pro Max z iOS 27 uruchomiono lokalną kompilację Fishki Test 1.0.6. Źródłem interfejsu była lokalna wersja `fishki-app` z gałęzi `develop` z bieżącymi zmianami na bazie `61b2e1b`.

Talie, terminy i postęp są przykładowe. Plan do egzaminu za 12 dni obejmuje 82 fiszki z biologii komórki i genetyki. Dzisiejsza sesja obejmuje 9 powtórek i 6 nowych fiszek. Zajmuje około 5 minut. W edytorze i powtórkach wykorzystano schemat komórki z materiałów Fishki oraz ilustracje jeziora z aplikacji.

W tymczasowej wersji aplikacji dostarczono lokalne dane planu, grupy i listę ośmiu zwrotów do importu ze schowka. Ekrany, gesty, podgląd importu i zapis talii pochodzą z aplikacji. Nagrania prezentują interfejs. Nie sprawdzają synchronizacji między kontami ani uprawnień systemowego schowka.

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

Pełne ekrany WebP mają 1320 × 2868 px. Obrazy startowe pochodzą z pierwszych klatek filmów. Klipy MP4 wykorzystują H.264, mają 660 × 1434 px i 30 klatek na sekundę oraz nie zawierają audio. Pokaz odtwarza widoczny klip do końca, po czym przechodzi do następnego. Przy ograniczeniu ruchu odtwarzanie wymaga naciśnięcia przycisku.

Kod w `public/images/ios-qr.svg` prowadzi bezpośrednio do `APP_STORE_URL` z `lib/site.ts`. Po zmianie adresu aplikacji trzeba wygenerować go ponownie.

Podglądy udostępnianych linków `fishki-share-pl.jpg` i `fishki-share-en.jpg` mają 1200 × 630 px. To zrzuty uproszczonej sekcji otwierającej stronę, z nazwą aplikacji i tekstem w języku linku.
