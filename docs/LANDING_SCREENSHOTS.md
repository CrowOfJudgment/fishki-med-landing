# Ekrany Fishki na stronie

W pokazie znajdują się wyłącznie zrzuty i nagrania z działającej aplikacji. Mapowanie ekranów jest w `lib/landing-screenshots.ts`. Źródła graficzne znajdują się w `public/images/app-screenshots`.

## Nagranie z iOS

Na osobnym symulatorze iPhone Air z iOS 27 nagrano dwa przejścia przez „Inteligentne powtórki”. Lokalną wersję Fishki Test uruchomiono z pakietem JavaScript z gałęzi develop aplikacji (`dca3afe`), bez logowania. Talia zawiera osiem przykładowych fiszek z hiszpańskiego zaimportowanych ze schowka. Nagranie pokazuje odsłonięcie odpowiedzi i ocenę dwóch kart przesunięciem w prawo. Wszystkie widoczne gesty, podpowiedzi i animacje pochodzą z aplikacji iOS.

- Polska wersja używa `review-pl.mp4`, `review-pl.webp` i `deck-pl.webp`.
- Angielska wersja używa `review-en.mp4`, `review-en.webp` i `deck-en.webp`.

Wideo trwa około 9 sekund. Pliki MP4 mają 700 × 1520 px, 30 klatek na sekundę i nie zawierają audio. Pełne ekrany WebP mają 1260 × 2736 px. Odtwarzanie zależy od widoczności pokazu i preferencji ograniczenia ruchu. Przyciski pozwalają zatrzymać pokaz oraz wybrać jeden z widoków.

## Pozostałe widoki

Obie wersje językowe korzystają również z dostarczonych w repozytorium zrzutów po angielsku. Podpisy są lokalizowane.

- Edytor fiszki korzysta z `editor-current.webp`.
- Fiszka z luką pokazuje `cloze-question.png` oraz `cloze-answer.png`.
- Planer egzaminów pokazuje `exam-calendar.png` i `exam-details.png`.
- Przykład FSRS używa `smart-review-current.webp` i `smart-review-swipe.webp` z tej samej sesji Cell Biology.
- Maskowanie podpisów na ilustracji serca widać w `image-occlusion-editor.webp`. Ten ekran otwiera też stronę.

Wycinki w głównej kompozycji to `study-decks.webp` i `study-consistency.webp`. W sekcji planu i postępów znajdują się `today-plan.webp`, `study-mode.webp`, `study-effectiveness.webp` oraz `memory-status.webp`. Wyniki dotyczą przykładowej nauki.

Kod w `public/images/ios-qr.svg` prowadzi bezpośrednio do `APP_STORE_URL` z `lib/site.ts`. Po zmianie adresu aplikacji trzeba wygenerować go ponownie.

Podglądy udostępnianych linków `fishki-share-pl.jpg` i `fishki-share-en.jpg` mają 1200 × 630 px. To zrzuty uproszczonej sekcji otwierającej stronę, z nazwą aplikacji i tekstem w języku linku.
