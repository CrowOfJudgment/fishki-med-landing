# Fishki — aktualizacja dokumentów i audyt wydania, 7 listopada 2026

## Wynik i granice weryfikacji

Przygotowano lokalnie nowe polskie i angielskie dokumenty `/privacy`, `/terms`, rozwiniętą stronę `/delete-account`, archiwum wcześniejszych dokumentów i zakończenie oferty preorderu na landingu. W aplikacji dodano osobny odnośnik do standardowej EULA Apple na iOS oraz doprecyzowano anulowanie odnowienia. Nie wykonano publikacji strony, nowego buildu aplikacji ani zmian konfiguracji chmurowej. Działająca strona w chwili audytu nadal zawiera wcześniejsze dokumenty i ofertę preorderu.

To audyt treści, kodu i wskazanej konfiguracji, nie potwierdzenie akceptacji Apple/Google ani całościowej zgodności operacyjnej. Instalowane wcześniej binaria mogą mieć inną konfigurację od obecnego EAS. Nie przetestowano rzeczywistych zakupów, przywrócenia na fizycznych urządzeniach ani usunięcia konta w produkcji.

Właściciel potwierdził dane: Mateusz Buczak, działalność nierejestrowana, ul. Ks. Alojzego Koziełka 106, 44-190 Knurów, support@fishki-med.com. Podał telefon +48 739 068 550; wpisano go do aktualnych dokumentów. Archiwalnych kontraktów nie przepisano nowymi danymi.

## Co zmieniono

- Privacy obejmuje teraz konta i logowanie Apple/Google, identyfikator użytkownika, lokalną bazę i synchronizację materiałów/obrazów/postępów, planowanie, historię nauki i statystyki, płatności sklepowe z RevenueCat, subskrypcje Stripe w przeglądarce, diagnostykę Sentry, stronę i formularze.
- Rozdzielono konkretne cele i podstawy art. 6 RODO, wiadomości obsługowe oraz marketing wymagający uprzedniej zgody. Akceptacja regulaminu i zakup nie zastępują zgody marketingowej.
- Opisano odbiorców wraz z przekazywanymi kategoriami danych i zadaniami; odróżniono podmioty przetwarzające od niezależnych administratorów płatności/logowania. Opisano transfery poza EOG, mechanizmy ochrony i możliwość uzyskania informacji o konkretnym transferze.
- Dodano retencję konta i historii, warunkowy schemat pomiaru produktu 90/365 dni z wyjątkami deduplikacji, kryteria dla wsparcia, rozliczeń i backupów, prawa i termin odpowiedzi na żądania, brak istotnych decyzji z art. 22, ochronę dzieci oraz zakaz danych pacjentów.
- Usuwanie opisuje rzeczywisty siedmiodniowy harmonogram, żądanie bez aplikacji, zakres danych, wyjątki, weryfikację bez hasła i sytuację Apple Private Relay. Wyraźnie wskazano, że konto i subskrypcja to osobne sprawy.
- Regulamin opisuje zawarcie i zakończenie umowy konta, zakres usługi, wymagania techniczne, synchronizację i offline, Premium, zasady płatności/odnowienia/przywracania, Apple/Google/Stripe, reklamację, odstąpienie, zgodność usługi cyfrowej, wymagane aktualizacje, ograniczone przesłanki zmian, ADR i ochronę konsumenta.
- Standardowa EULA Apple jest dodatkowym dokumentem licencyjnym; nie zastępuje regulaminu usługi Fishki ani polityki prywatności. Wspólny ekran zakupu iOS (także wejście przez limit) ma osobny przycisk EULA oraz zachowane przyciski dokumentów Fishki.
- Zakończono aktywną ofertę preorderu: usunięto sekcję, formularz, ceny, przyciski zakupu i promocyjne treści. Zastąpiono je zapisami na bezpłatne aktualności. Lokalny `POST /api/preorders` zwraca 410 bez czytania danych i bez przekazywania żądania do backendu.
- Zachowano archiwalne warunki na `/preorder-terms` z osobnym, widocznym oznaczeniem. Treść dawnych postanowień i nabyte prawa nie zostały zmienione. Strona powrotu ze starszej płatności pozostała dla rozpoczętych wcześniej transakcji.
- Zarchiwizowano poprzednie pliki obu języków, publiczne HTML i poprzedni formularz/obsługę zamówień: `legal/archive/2026-11-07-before-app-legal-update/`. Dodano sumy SHA-256.
- Adresy i dokumenty w treści są klikalne. Usunięto wysyłanie pełnego adresu klikniętego linku do analityki strony, ponieważ mógł zawierać identyfikator płatności lub dane osobowe.

## Porównanie privacy z konfiguracją

| Obszar | Dowód | Wniosek i ograniczenie |
| --- | --- | --- |
| Administrator | Potwierdzenie właściciela w rozmowie | Dane i telefon uzupełnione; osobno wymagane dane sprzedawcy w sklepach. |
| Konto | `src/auth/auth-context.tsx`, `social-auth.ts`, `apple-auth.ios.ts` | Supabase Auth, e-mail/hasło, Apple/Google i konto UUID; nie są to wyłącznie dane waitlisty. |
| Synchronizacja | `src/sync`, repozytoria lokalnej bazy, backendowe kontrolery treści | Treści i postępy trafiają do serwera; nie deklarować wyłącznie lokalnego przechowywania ani end-to-end encryption. |
| Zakupy mobilne | `src/billing/purchases.ts`, `premium-checkout.tsx`, backend `plan/SubscriptionService.java` | StoreKit/Play przez RevenueCat identyfikowany UUID konta. Oferta z metadanych sklepu; nie ze stałej ceny w regulaminie. |
| Zakupy przeglądarkowe | `purchases.web.ts`, `SubscriptionController.java`, `SubscriptionService.java` | Stripe Checkout i portal, jeżeli skonfigurowana oferta; odświeżenie uprawnień to nie ta sama operacja co natywne restore sklepu. |
| Sentry | `src/observability/sentry.ts` | `sendDefaultPii=false`, Replay 0, tracing 0, brak screenshot/view hierarchy i breadcrumbs, `beforeSend` sanitizuje. Natywne raporty wymagają osobnego potwierdzenia w faktycznym buildzie. |
| Analityka aplikacji | `entry-runtime.tsx`, `content-facts.ts`, `study-activity.ts` | Wymaga dokładnej wartości `EXPO_PUBLIC_PRODUCT_ANALYTICS_ENABLED=true`; brak flagi oznacza wyłączenie. Statystyki użytkownika są odrębną funkcją. |
| Retencja analityki | Backend `analytics/ProductAnalyticsConfiguration.java`, `ProductAnalyticsRetention.java`; aplikacja `docs/product-analytics-retention-policy-2026-11-06.md` | Schemat 90/365 i minimalne znaczniki; guard wymaga retencji przed włączeniem kolektorów. Sam kod nie dowodzi działającego workera w produkcji. |
| Usunięcie | `AccountController.java`, `MaintenanceJobs.java`, ekran konta | Żądanie planowane po 7 dniach, następnie zadanie okresowe; to nie jest natychmiastowe usunięcie. Nie potwierdzono produkcyjnego wykonania i usunięcia u wszystkich dostawców. |
| Dostawcy strony | `app/layout.tsx`, `components/click-analytics.tsx`, `components/cta.tsx` | Vercel hosting/analityka, Tally; język z nagłówka przeglądarki. Nie deklarować wdrożonego banera zgód, którego nie ma. |

### Odczyt chmury 7 listopada 2026

- Odczytano bieżące EAS `production` narzędziem `eas env:list`: klucze RevenueCat Apple/Google i Sentry są obecne; `EXPO_PUBLIC_PRODUCT_ANALYTICS_ENABLED` nie występuje. W połączeniu z obecnym kodem oznacza to domyślnie wyłączony pomiar produktu dla nowego wydania korzystającego z tej konfiguracji. To nie dowodzi stanu wcześniej zbudowanych binariów. Nie zmieniono zmiennych ani nie opublikowano aktualizacji.
- `eas.json` wybiera `environment=production` i `EXPO_NO_DOTENV=1` dla wydania sklepowego. Lokalny `.env` nie jest dowodem wartości w wydaniu.
- Railway: produkcyjny `fishki-backend-prod` obsługuje domenę `fishki-backend-production.up.railway.app`, która jest wskazana w EAS. W momencie odczytu ostatnie wdrożenie miało status SUCCESS, data 2026-11-07 17:03:52 UTC. Nie odczytywano logów klientów ani danych kont.
- Odczyt zmiennych Railway udostępnił nazwy, bez poufnych wartości. Są nazwy konfiguracji RevenueCat, Sentry, Supabase, Resend i Stripe; brak jawnych flag `FISHKI_*ANALYTICS*`/retencji. W obecnym kodzie domyślne wartości są false. To wskazówka konfiguracyjna, nie pomiar działającej produkcji ani dowód zastosowania wszystkich migracji.
- Klucze i wartości poufne nie zostały zapisane w raporcie ani dokumentach publicznych. Sama obecność kluczy nie dowodzi poprawności produktów, webhooków, zakresu SDK ani testów zakupowych.

## Decyzja o pomiarze produktu na premierę

Właściciel wybrał: **włączona po przygotowaniu wymaganych zgód i retencji**. Nie jest to zgoda użytkowników aplikacji ani upoważnienie do włączenia zbierania przed spełnieniem warunków.

Obecna polityka opisuje warunkowy, opcjonalny pomiar, kategorie i retencję. Na tym etapie nie zmieniono globalnych przełączników. Przed włączeniem potrzebne są: odrębna informacja i dobrowolna zgoda przed pierwszym zdarzeniem, zapis i odwołanie zgody na poziomie konta, zatrzymanie kolektorów i kolejki po wycofaniu, odróżnienie niezbędnej historii nauki od opcjonalnych pomiarów, działająca retencja oraz aktualizacja deklaracji sklepów. Nie znaleziono kompletnego, produkcyjnie zweryfikowanego przepływu zgody i wycofania. Nie wolno uruchomić samej flagi i traktować publikacji polityki jako zgody.

## Ekran zakupu — wynik

| Wymaganie | Stan |
| --- | --- |
| Co daje Premium | Nagłówek korzyści, PlanOverview i porównanie planów; regulamin wyjaśnia zakres i odróżnia planowane funkcje. |
| Okres i cena | Wybór miesiąc/rok, cena z oferty sklepu, tekst o płatności co miesiąc/12 miesięcy. Gdy cena nie jest dostępna, zakup jest blokowany. |
| Automatyczne odnowienie | Widoczna informacja przed zakupem dla kont Free. Beta jest oznaczona jako pełny dostęp bez subskrypcji. |
| Wyłączenie odnowienia | Dopisano ścieżkę App Store/Google Play; w przeglądarce Zarządzaj subskrypcją. Premium ma istniejącą akcję zarządzania. |
| Przywracanie | Istniejący przycisk dla zalogowanych kont, niezależny od pobrania oferty; wywołuje restore i odświeża uprawnienia. Zweryfikowano testami, nie prawdziwą transakcją. |
| Dokumenty | Fishki terms i privacy; na iOS dodatkowo Apple Standard EULA pod oficjalnym adresem. |

## Otwarte kwestie przed publikacją i premierą

1. **Zgody/retencja pomiaru produktu:** powyższy warunek włączenia nadal jest otwarty. Sprawdzić też zgodę i wypisanie w rzeczywistym osadzonym formularzu Tally oraz kwalifikację prawną uruchomionej analityki strony; brak cookies sam nie przesądza o braku obowiązku zgody.
2. **Retencja u dostawców:** sprawdzić faktyczne okresy logów/Sentry, kopii bazy i storage, Tally, Resend, RevenueCat i Stripe. Dokument używa kryteriów, nie zmyślonych terminów. Zweryfikować umowy powierzenia, lokalizacje i podstawy każdego transferu; nie zakładać automatycznie DPF dla każdego odbiorcy.
3. **Usunięcie konta:** wykonać test od początku do końca obejmujący Auth, dane bazy, obrazy, eksporty i pomiar oraz zgłoszenia usunięcia u usługodawców; przy Sign in with Apple sprawdzić unieważnienie tokenów. Potwierdzić komunikat o terminie, potwierdzenie wykonania, retencję kopii i odtworzenie z ponownym zastosowaniem usunięcia. Siedmiodniowe oczekiwanie wymaga uzasadnienia i odbioru względem wytycznych Apple.
4. **Sklepy i SDK:** uzupełnić App Privacy, Google Data safety, adres `/delete-account`, privacy URL oraz aktualny status sprzedawcy (DSA) z adresem, e-mailem i podanym telefonem. EULA standardowa ma pozostać ustawiona w App Store Connect, jeżeli nie wprowadzono innej umowy; tego panelu nie zweryfikowano. Potwierdzić deklaracje danych w faktycznie wysyłanym buildzie i w natywnych raportach diagnostycznych.
5. **Zakupy:** rzeczywisty test sandbox Apple i Google: cena, okres, odnowienie, anulowanie, restore, przywrócenie po ponownej instalacji i aktywacja konta w backendzie. Klucze i testy z atrapami nie stanowią tego odbioru. Zweryfikować, że ograniczenia i funkcje Premium odpowiadają dostępnemu wydaniu.
6. **Nowe preordery poza landingiem:** zablokowano wejście przez API strony. Backendowy `/v1/preorders` i ewentualne bezpośrednie linki płatnicze to oddzielne wejścia; nie zostały zmienione ani wyłączone w produkcji. Jeśli mają zostać całkowicie zamknięte, wdrożenie musi zablokować tworzenie nowych checkoutów, zachowując webhooki, zwroty i prawa wcześniejszych klientów.
7. **Wcześniejsi klienci i zawiadomienia:** ustalić wersję z rekordu zamówienia, obsłużyć istniejące prawa i trwały nośnik potwierdzenia. Poinformować o istotnych zmianach terms/privacy właściwym kanałem; nie wysyłano wiadomości do użytkowników w tym zadaniu.
8. **Zakres rynku i odbiorców:** audyt koncentruje się na Polsce/UE oraz Apple/Google. Nie sprawdzono wszystkich lokalnych obowiązków każdego kraju dystrybucji, konfiguracji grup wiekowych, deklaracji zdrowotnych sklepu ani ewentualnych obowiązków dostępności. Przed publicznym udostępnianiem treści użytkowników potrzebny będzie osobny przegląd moderacji i DSA.

## Źródła sprawdzone w dniu audytu

- [Apple App Review Guidelines, m.in. 3.1.2 i 5.1.1](https://developer.apple.com/app-store/review/guidelines/)
- [Apple — usunięcie konta](https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion)
- [Apple Standard EULA](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/)
- [Apple — dane sprzedawcy w UE / DSA](https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements)
- [Google Play — User Data](https://support.google.com/googleplay/android-developer/answer/10144311)
- [Google Play — usunięcie konta, w tym ścieżka przez e-mail](https://support.google.com/googleplay/android-developer/answer/13327111)
- [RODO, m.in. art. 6, 12–22, 28 i rozdział V](https://eur-lex.europa.eu/eli/reg/2016/679)
- [Ustawa o prawach konsumenta — tekst jednolity](https://eli.gov.pl/api/acts/DU/2024/1796/text.html)
- [UOKiK — odstąpienie od umowy](https://prawakonsumenta.uokik.gov.pl/prawo-odstapienia-od-umowy/)
- [UOKiK — szczególne zasady usług i treści cyfrowych](https://prawakonsumenta.uokik.gov.pl/prawo-odstapienia-od-umowy/umowy-szczegolne/)
- [Dyrektywa 2019/770 — zgodność i zmiany usług cyfrowych](https://eur-lex.europa.eu/eli/dir/2019/770/oj)
- [Prawo komunikacji elektronicznej, art. 398–399](https://isap.sejm.gov.pl/isap.nsf/download.xsp/WDU20240001221/U/D20241221Lj.pdf)
- [Likwidacja platformy ODR — rozporządzenie 2024/3228](https://eur-lex.europa.eu/eli/reg/2024/3228)
- [Vercel — Web Analytics, prywatność i krótkotrwały identyfikator](https://vercel.com/docs/analytics/privacy-policy)

Nie kopiowano standardowej EULA do regulaminu Fishki ani nie dodawano nieaktualnego odnośnika do zamkniętej platformy ODR.

## Sprawdzenia techniczne

- Landing: 18/18 testów, produkcyjny `next build`, kontrola typów i lint zmienionych plików — poprawnie.
- Lokalny serwer: 12 odpowiedzi stron w PL/EN (home, privacy, terms, delete-account, archiwalny preorder i starsza strona powrotu z płatności) oraz `POST /api/preorders` z odpowiedzią 410 — 13/13 kontroli.
- Przeglądarka: sprawdzono czytelność privacy, ścieżki i linki usunięcia konta, oznaczenie archiwum oraz brak formularza i odnośników zakupowych na home. Końcowa kontrola HTTP obejmuje także późniejsze uzupełnienia telefonu i zakresu Premium. Nie oceniano layoutu na fizycznym telefonie.
- Aplikacja: po 28/28 testów iOS i Android w obszarze checkoutu, funkcji zakupów i linków; kontrola typów aplikacji, lint i formatowanie zmienionych plików — poprawnie. Test potwierdza działający cel EULA na iOS i zachowanie terms/privacy; nie jest rzeczywistym zakupem sklepowym.
- Zweryfikowano dokładną zgodność czterech archiwizowanych JSON-ów z wersją sprzed zadania oraz wszystkie sumy SHA-256.
- Nie wprowadzono zmian backendu ani zdalnych konfiguracji. Wcześniejsze zmiany innych zadań w aplikacji zachowano; niniejsze zadanie zmienia tekst o anulowaniu i link EULA z testami w tym obszarze.
