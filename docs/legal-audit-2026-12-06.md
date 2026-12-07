# Fishki. Przegląd dokumentów po premierze iOS

Stan weryfikacji na 6 grudnia 2026 r. Zakres obejmuje ofertę iOS w polskim App Store, polskie i unijne przepisy oraz podstawowe zasady sprzedaży transgranicznej. Obowiązki w innych krajach zależą od aktywnych storefrontów, warunków sklepu i przepisów państwa konsumenta.

## Punkty odniesienia

- Produkcja. Odczytane publiczne strony `/privacy` i `/terms` nadal opisują etap przed premierą. Polityka wyświetla datę 17.09.2026, a nagłówek kieruje do „Zamów Premium” i sekcji preorderu. Warunki opisują preorder jako funkcję strony. Dostępność interfejsu nie dowodzi możliwości finalizacji płatności. Nie rozpoczęto płatności.
- Landing lokalny. Pracę wykonano na aktualnym branchu `main` w istniejącym katalogu. Zastane zmiany zawierają nowszą wersję dokumentów z 7 listopada, archiwalny preorder i lokalną odpowiedź 410 dla `POST /api/preorders`. Zachowano zastane zmiany. Własne zmiany w katalogu mobilnym lub backendowym nie były potrzebne.
- Aplikacja i backend. Odczyt kodu z aktualnych branchy `develop`. Publiczną dostępność iOS i status testowy Androida przyjęto zgodnie z informacją właściciela. Kod pozwala zweryfikować mechanizmy, a stan wdrożonych migracji, dashboardów dostawców i ustawień sklepu wymaga odrębnego potwierdzenia. Automatyczna kontrola dostępu zablokowała odczyt publicznej karty Apple i panelu App Store Connect. Nie odczytano App Privacy, umów sklepowych dla konta ani danych klientów.

## Dokumenty i integracja

| Dokument | Adres | Zmiana |
| --- | --- | --- |
| Polityka prywatności | `/privacy` | Zaktualizowana treść PL/EN |
| Warunki użytkowania | `/terms` | Zaktualizowana treść PL/EN i nazwany odnośnik do regulaminu zakupów |
| Regulamin zakupów i subskrypcji Fishki Premium | `/premium-terms` | Nowy dokument PL/EN |
| Archiwalny regulamin preorderu | `/preorder-terms` | Zachowana treść historyczna, data i dostęp ze stopki oraz nowych dokumentów |
| Usuwanie konta | `/delete-account` | Zachowana strona, odnośniki z dokumentów |
| Raport | `docs/legal-audit-2026-12-06.md` | Nowy raport audytowy |

Daty nowych wersji odpowiadają 6 grudnia 2026. Wejście w życie powiązano z publikacją oraz, dla warunków umownych, z wymaganymi powiadomieniami i ochroną praw nabytych. Adresy standardowe dobierają język automatycznie według ustawień przeglądarki. Adresy z prefiksem `/pl` wyświetlają dokumenty PL. Linki działają także bez JavaScript jako znaczniki HTML renderowane przez Next.

## Wykaz zmian względem wersji lokalnej z 7 listopada

### Polityka prywatności

| Sekcja | Zmiana i przyczyna |
| --- | --- |
| 1. Administrator | Zachowano dane uprzednio potwierdzone przez właściciela. Zaktualizowano zakres o publiczny iOS i wersje testowe oraz rozliczenia historyczne. Usunięto sugestię aktywnej publicznej aplikacji przeglądarkowej. |
| 2. Dane i źródła | Pozostawiono Apple i Google oraz Private Relay. Dodano obsługę hasła, potwierdzenia adresu i resetu w Supabase Auth. Rozróżniono plik źródłowy od danych uzyskanych z importu i materiałów synchronizowanych. Wskazano maski, FSRS i planner, kategorie danych zakupowych, źródła pośrednie i obowiązek z art. 14 RODO. |
| 3. Podstawy | Zachowano rozróżnienie umowy, obowiązku prawnego, uzasadnionych interesów i zgody oraz odrębność marketingu i obsługi konta. |
| 4. Analityka i diagnostyka | Usunięto zapowiedź analityki na premierę. Opisano decyzje użytkownika, miejsce wycofania, zakres zdarzeń, skutki dla przyszłego pomiaru i osobne prawo do usunięcia. Zgodnie z założeniem właściciela wskazano możliwość wykorzystania historii zakupów Premium po udzieleniu zgody na analitykę. Sam zapis nie potwierdza włączenia tego pomiaru w produkcji. Zachowano oznaczenie diagnostyki Sentry i dodano niezależność logów bezpieczeństwa. Uzupełniono cel i podstawę analityki strony. |
| 5. Dostawcy | Doprecyzowano podział Apple i Google pomiędzy logowanie i płatności, testowe Google Play oraz historię Stripe i PayByLink. Tally opisano jako dostawcę wcześniejszego formularza. Zgłoszenie do testów Androida trafia przez API landingu do Supabase. Polityka wskazuje adres e-mail, datę zgłoszenia i możliwe przekazanie adresu do Google Play w celu nadania dostępu. Doprecyzowano rozdzielenie podwykonawców od niezależnych administratorów. Usunięto opis bieżącej oferty Stripe w przeglądarce, której publicznej dostępności nie potwierdzono. |
| 6. Transfery | Zachowano rozdział V RODO, DPF wyłącznie dla właściwie certyfikowanych odbiorców, SCC, ewentualne środki dodatkowe i kontakt w sprawie kopii zabezpieczeń. Faktyczna podstawa każdego dostawcy nadal wymaga potwierdzenia. |
| 7. Retencja | Doprecyzowano progi kosza, możliwość dłuższego przechowywania technicznych śladów obrazów i synchronizacji oraz historię odpowiedzi odłączoną od fiszki, lecz nadal przypisaną do konta. Zachowano 90/365 dni jako progi kwalifikowania danych analitycznych do czyszczenia. Usunięto obietnicę przywracania kopii z ponownym stosowaniem żądań jako istniejącej procedury. |
| 8. Pamięć i powiadomienia | Doprecyzowano lokalne planowanie przypomnień i rolę systemu, krótkotrwały identyfikator Vercel oraz zapis decyzji o analityce strony w pamięci przeglądarki. |
| 9. Usuwanie | Zachowano żądanie z aplikacji i strony, harmonogram siedmiu dni, zakres danych, odpowiedź w terminie RODO i wyjątki. Wyraźnie odróżniono subskrypcję Apple i testowe zakupy Androida od konta. Dodano odnośnik do regulaminu zakupów. |
| 10. Prawa i profilowanie | Zachowano prawa RODO i skargę do Prezesa UODO. Doprecyzowano wejścia i skutek profilowania FSRS oraz planera i brak decyzji z art. 22 w tym procesie. |
| 11–12. Małoletni, cudze dane i zmiany | Doprecyzowano próg 16 lat w Polsce dla zgody w warunkach art. 8 RODO oraz obowiązki w odniesieniu do danych innych osób. Zachowano zakaz identyfikowalnych danych pacjentów, rozróżnienie synchronizacji od E2EE i zasady aktualizacji polityki. |

### Warunki użytkowania

| Sekcja | Zmiana i przyczyna |
| --- | --- |
| 1–2. Operator, status i wymagania | Zachowano dane usługodawcy. Dodano publiczny App Store i status testowy Androida, opis FSRS i funkcji aplikacji. Usunięto przeglądarkę jako wymaganie dla publicznej aplikacji, pozostawiając ją dla strony. Doprecyzowano wymagania internetowe i zakres lokalnego offline. Zachowano opis synchronizacji. |
| 3. Konto | Zachowano zawarcie umowy przy utworzeniu konta, możliwość zakończenia i osobne usuwanie konta. Uzupełniono zasady reprezentacji małoletnich i zgody według Kodeksu cywilnego. |
| 4. Free, Premium i preorder | Przebudowano sekcję do opisu planów i odesłania do nowej podstrony zakupów. Przeniesiono szczegóły publicznej sprzedaży, odnowień, restore i zwrotów. Usunięto z oferty publicznej Google Play i niesprawdzony Stripe web. Zachowano prawa związane z preorderem na warunkach zamówienia z odnośnikiem do archiwum. |
| 5–6. Materiały i edukacja | Zachowano prawa użytkownika, techniczną licencję Fishki, zakaz danych pacjentów i nadużyć, charakter edukacyjny, brak porady medycznej i gwarantowanego wyniku. Dodano jednoznaczny zakaz treści bezprawnych oraz kontakt w sprawie naruszeń. |
| 7–8. Dostarczenie, zgodność i odstąpienie | Zachowano aktualizacje i odpowiedzialność ustawową. Dodano tryb przy niedostarczeniu, odpowiedzialność za okres ciągłej usługi płatnej oraz 14 dni na należny zwrot z powodu niezgodności. Zachowano prawo odstąpienia od umów z Fishki i przeniesiono zakupowy formularz, rozliczenie świadczenia rozpoczętego wcześniej i wyjątki do regulaminu Premium. |
| 9. Dostępność, blokady i zakończenie | Zachowano przesłanki zmian, regułę informacji na trwałym nośniku i ustawowe prawo rozwiązania w 30 dni. Doprecyzowano proporcjonalność i podstawy ograniczenia lub rozwiązania, uprzedzenie, sytuację pilną, wyjaśnienia i zaskarżenie przez kontakt. Dodano odzyskanie treści w zakresie ustawowym i odpowiedzialność na zasadach umowy i prawa. |
| 10–12. Reklamacje, spory, EULA i aktualizacje | Doprecyzowano trwały nośnik i skutek braku odpowiedzi w 14 dni. Zachowano ADR, prawo właściwe i sądy właściwe według przepisów. Dodano ECK dla spraw transgranicznych. Zachowano standardową EULA Apple i odróżniono ją od umowy o usługę i od transakcji sklepowej. Zachowano zasadę powiadomień i brak zmian wstecz. |

### Regulamin zakupów i subskrypcji

1. Ustalono zakres iOS i rozdzielono dostawcę Fishki, podmiot sklepu wskazany przy zakupie, polskiego zarejestrowanego sprzedawcę Apple i RevenueCat.
2. Opisano wariant miesięczny i roczny, dostęp do funkcji, różnicę względem Free, cenę z interfejsu Apple, walutę i podatki.
3. Opisano warunki zakupu i moment aktywacji po potwierdzeniu sklepu i weryfikacji. Wskazano transakcje oczekujące.
4. Uregulowano odnowienie, termin i instrukcję wyłączenia, przyszłe podwyżki i wymaganą zgodę. Próby i promocje opisano warunkowo według informacji wyświetlanej przez Apple.
5. Odróżniono konto Apple od konta Fishki i ich adresy e-mail. Opisano wiele urządzeń, restore i ścieżkę wsparcia przy konflikcie kont.
6. Opisano konsekwencje wygaśnięcia, zwrotu i usunięcia konta, utrzymanie zapisanych danych po wygaśnięciu i ograniczenia planu Free, w tym dostęp do części wydarzeń.
7. Rozdzielono reklamacje rozliczeń Apple od reklamacji dostarczenia i zgodności Fishki, wyjaśniono uprawnienia i dodano oficjalną ścieżkę wniosku o zwrot Apple.
8. Odróżniono ustawowe odstąpienie od wyłączenia odnowienia. Opisano termin od zawarcia umowy i korzystniejszy termin w polskich warunkach Apple, przedłużenie przy braku ustawowej informacji, zwrot, proporcjonalne rozliczenie i warunki utraty prawa. Samo odblokowanie dostępu nie jest podstawą do pozbawienia prawa odstąpienia od trwającej usługi.
9. Dodano dobrowolny wzór oświadczenia z adresatem zależnym od strony umowy. Zidentyfikowano funkcję odstąpienia opisaną przez Apple i ręczną ścieżkę pisemną.
10. Zachowano prawa preorderu i jego brak automatycznego przekształcenia. Dodano dopuszczalne przesłanki zmian, obowiązek powiadomienia i ochronę przy zakończeniu oferty.

## Wymagania prawne i źródła

| Źródło | Zakres sprawdzenia |
| --- | --- |
| [RODO](https://eur-lex.europa.eu/legal-content/PL/TXT/?uri=CELEX:32016R0679) | Art. 5–9, 12–22, 28 i 44–49. Podstawy, zgoda, źródła, odbiorcy, terminy i kryteria retencji, prawa i skarga, automatyzacja, dane szczególne, transfery. |
| [Ustawa o prawach konsumenta, Dz.U. 2026 poz. 1244](https://eli.gov.pl/eli/DU/2026/1244/ogl) | Art. 7a, 12, 17, 21, 27–38, 43h–43q i załącznik nr 2. Informacje i cena, zamówienie z obowiązkiem zapłaty, potwierdzenie, odstąpienie i wzór, reklamacje, usługi cyfrowe i aktualizacje, zmiany, odzyskanie treści. |
| [Dyrektywa 2019/770](https://eur-lex.europa.eu/eli/dir/2019/770/oj) i [wdrożenie dyrektywy 2023/2673, UOKiK](https://uokik.gov.pl/bip/implementacja-dyrektywy-parlamentu-europejskiego-i-rady-ue-2023-2673) | Dostarczenie i zgodność usług cyfrowych, zmiany ciągłej usługi oraz odrębna funkcja odstąpienia przewidziana dla umów zawieranych online. Polski tekst jednolity i warunki Apple oceniono oddzielnie. Sprawdzić stan wdrożenia w rynkach, gdzie Fishki jest sprzedawcą i udostępnia własny checkout. |
| [Ustawa o świadczeniu usług drogą elektroniczną](https://eli.gov.pl/eli/DU/2024/1513/ogl) | Art. 5 i 8. Dane usługodawcy, udostępnienie regulaminu, rodzaj i zakres usługi, wymagania techniczne, zakaz bezprawnych treści, zawarcie i zakończenie, reklamacja. |
| [Prawo komunikacji elektronicznej](https://eli.gov.pl/eli/DU/2024/1221/ogl) | Art. 398–399. Uprzednia zgoda na marketing i technologie nieobjęte wyjątkiem niezbędności. |
| [Kodeks cywilny](https://eli.gov.pl/eli/DU/2026/795/ogl) | Art. 12–20, 384–385³, 471 i 473. Zdolność do czynności prawnych, dostępność wzorca, klauzule niedozwolone i odpowiedzialność. |
| [Rzym I](https://eur-lex.europa.eu/eli/reg/2008/593/oj), [Bruksela I bis](https://eur-lex.europa.eu/eli/reg/2012/1215/oj), [UOKiK ADR](https://polubowne.uokik.gov.pl), [ECK](https://konsument.gov.pl), [rozporządzenie 2024/3228](https://eur-lex.europa.eu/eli/reg/2024/3228/oj/eng) | Prawo konsumenta w kraju zwykłego pobytu w zakresie właściwym dla umowy, jurysdykcja, mediacja i pomoc transgraniczna. Europejską platformę ODR zlikwidowano. |
| [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/), [Apple Subscriptions](https://developer.apple.com/app-store/subscriptions/), [ceny subskrypcji](https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-pricing-for-auto-renewable-subscriptions/) | 3.1.1–3.1.2 i 5.1.1. Zakup w App Store, ciągła wartość, wielourządzeniowość, ceny, odnowienie, restore, informacja o ofercie i linki. |
| [Polskie Apple Media Services Terms](https://www.apple.com/legal/internet-services/itunes/pl/terms.html), [anulowanie](https://support.apple.com/pl-pl/118428), [zwroty](https://support.apple.com/pl-pl/118223) | Role, sprzedawca w PL, rozliczenie, sklepowy tryb odstąpienia i zwrot, automatyczne odnowienie i wyłączenie. |
| [Apple Standard EULA](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) i [minimalne warunki własnej EULA](https://www.apple.com/legal/internet-services/itunes/dev/minterms/) | Dokumenty zakładają standardową EULA, zgodnie z linkiem w aplikacji. Minimalne warunki własnej EULA mają zastosowanie po jej wprowadzeniu. Wybór w App Store Connect wymaga potwierdzenia. |
| [Usuwanie konta Apple](https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion), [App Privacy](https://developer.apple.com/app-store/app-privacy-details/), [DSA](https://eur-lex.europa.eu/eli/reg/2022/2065/oj/eng), [status sprzedawcy w App Store](https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements/) | Usuwanie i potwierdzanie wykonania, odwołanie tokenów Apple, odrębne zarządzanie subskrypcją, deklaracje danych aplikacji i SDK, identyfikacja sprzedawcy. |
| [Działalność nierejestrowana](https://biznes.gov.pl/pl/portal/00115), [wymagania dostępności](https://eli.gov.pl/eli/DU/2024/731/ogl), [Vercel Web Analytics](https://vercel.com/docs/analytics/privacy-policy) | Aktualność statusu, ewentualna kwalifikacja usługi i zwolnienie mikroprzedsiębiorcy, metodologia krótkotrwałego identyfikatora analityki strony. |

## Rozbieżności, ryzyka i prace poza zakresem zmian dokumentów

| Priorytet | Ustalenie i dowód | Zalecenie |
| --- | --- | --- |
| Wysoki · landing i backend | Produkcja wciąż prezentuje preorder i dokumenty przedpremierowe. W lokalnym landingu jest już blokada `POST /api/preorders`, lecz w kodzie backendu `preorder/PreorderController.java` nadal istnieje tworzenie nowych checkoutów. Czy produkcja akceptuje nowe transakcje, pozostaje niezweryfikowane. | Przy publikacji sprawdzić, czy nowe zakupy preorderu są zamknięte także na backendzie i w starszych linkach. Zachować webhooki, potwierdzenia i obsługę zwrotów wcześniejszych klientów. |
| Wysoki · prawa nabyte | Archiwum wiąże 12-miesięczne prawo z publiczną premierą. Migracja przyznaje miesiąc bonusowy, a `private.activate_preorder_premium(launch_time)` musi otrzymać datę i nie została znaleziona jako automatyczne wywołanie. Brak dowodu wykonania w produkcji. | Potwierdzić właściwą datę według zapisów danego zamówienia, aktywację, czas grantu z bonusem i gotowość obsługi gwarancji zwrotu. Nie skracać trwających uprawnień. |
| Wysoki · marketing i urządzenie | Lokalny landing montuje Vercel Web Analytics dopiero po włączeniu analityki w stopce. Zdarzenia wysyłki formularza przekazują typ zdarzenia i sekcję. Formularz testów w wersji lokalnej używa własnego API. | Osobno potwierdzić zachowanie wdrożonej strony, obsługę wcześniejszych zgód w Tally i okres faktycznego przechowywania zgłoszeń testowych. |
| Wysoki · dostawcy i RODO | Nie potwierdzono DPA, faktycznych regionów, podprocesorów, podstaw każdego transferu i okresów kopii/logów. Retencja 90/365 dni i czyszczenie kosza wynikają z migracji/zadań, bez odczytu produkcyjnego wykonania. | Zestawić dostawców i kraje z DPA, SCC/DPF oraz konfiguracją retencji. Potwierdzić produkcyjny worker i zakres kasowania, także kolejki i podsumowania. Udokumentować podstawę zachowania wcześniejszych danych analitycznych po wycofaniu. |
| Wysoki · kasowanie konta | `account/AccountController.java` wyznacza termin po 7 dniach, a `ops/MaintenanceJobs.java` usuwa eksporty i wywołuje usunięcie w Supabase Auth. Brak potwierdzenia odwołania tokenów Sign in with Apple, powiadomienia o wykonaniu, kompletnego usunięcia u dostawców, obsługi backupów i zachowania danych archiwalnych w prawnie wymaganym zakresie. | Wykonać test syntetycznego konta obejmujący Auth, prywatne obrazy, eksporty, RevenueCat, analitykę, backupy oraz odwołanie tokenów Apple. Sprawdzić informację o subskrypcji w momencie usuwania i potwierdzenie wykonania. Udokumentować cel siedmiodniowego terminu. |
| Wysoki · App Store Connect | App Privacy, EULA, status sprzedawcy DSA, aktywne kraje, oferta i ceny, Family Sharing, konfiguracja promocji oraz okresu karencji są niepotwierdzone. Sentry JS wyłącza Replay, śledzenie wydajności i domyślne PII. Byłyby błędem automatyczne wnioski o natywnych raportach lub danych SDK na podstawie samego ustawienia JS. | Porównać ustawienia i aktualny binarny build z tabelą RODO. Sprawdzić kategorie związanego z kontem identyfikatora, historii zakupów, treści użytkownika, interakcji i diagnostyki, a także Privacy Policy URL i standardową EULA. |
| Wysoki · małoletni | Opisano wymagania prawne, ale nie znaleziono w rejestracji udokumentowanego mechanizmu weryfikacji wieku lub zgody przedstawiciela dla opcjonalnego przetwarzania. Ocena wieku Apple sama nie potwierdza zgody wymaganej przez art. 8 RODO. | Potwierdzić docelowe ograniczenia wieku i spójność deklaracji sklepu. Jeżeli młodsi użytkownicy korzystają z aplikacji, ustalić skuteczną ścieżkę zgód lub wyłączyć analitykę wymagającą zgody dla tej grupy. |
| Średni · paywall i rejestracja | Mobilny przycisk „Warunki subskrypcji” kieruje do `/terms`, skąd po publikacji będzie odnośnik do `/premium-terms`. Brak bezpośredniego linku w checkout oraz brak potwierdzenia ekranów z warunkami przy rejestracji i trwałego nośnika dla umowy/zmian, poza standardową ścieżką Apple dla zakupu. | Skierować przycisk bezpośrednio do `/premium-terms` w kolejnym wydaniu i zweryfikować prezentację właściwej wersji warunków przed zawarciem umowy, potwierdzenie oraz powiadomienia. |
| Średni · restore i downgrades | `billing/purchases.ts` identyfikuje użytkownika w RevenueCat przez UUID i używa StoreKit do restore. `plan/SubscriptionService.java` korzysta z uprawnienia RevenueCat oraz ewentualnej karencji. Polityka transferów w RevenueCat i full flow po usunięciu konta wymagają potwierdzenia. Ekrany planera pokazują blokady w Free, gdy wyczerpano uprawnienia. | Zweryfikować restore na tym samym koncie na dwóch urządzeniach, konflikt z innym kontem, usunięcie aktywnego konta, zwrot, wygaśnięcie oraz eksport i dostęp do materiałów po downgrade. |
| Średni · Stripe i regiony | Backend i build web zawierają integrację Stripe. Publicznej oferty web nie potwierdzono i nie opisano jej jako aktywnej. Regulamin Apple opisuje podmiot dla Polski i odsyła do informacji transakcyjnej dla innych krajów. | Potwierdzić aktywne kanały i kraje. Przed aktywacją odrębnej sprzedaży web przygotować warunki danego checkoutu oraz zweryfikować funkcję odstąpienia na rynkach, na których jest wymagana. |
| Średni · organizacja | Zastane dane operatora były potwierdzone 7 listopada. Zmiana skali przychodów lub statusu może wpłynąć na prawdziwość danych po premierze. Ustawowa zgodność, reklamacje, ADR, trwały nośnik i eksport wymagają procedur niezależnych od publikacji tekstu. | Potwierdzić status, tytuł sprzedawcy i dane kontaktowe. Ustalić w firmie obsługę 14 dni, zwrotów, eksportu, incydentów, powiadomień i dowodów doręczeń. |
| Średni · zakres kwalifikacji | Karta społeczności w kodzie pokazuje zapowiedź. Sam model przechowywania prywatnych materiałów wymaga odrębnej oceny DSA, jeśli stanowi hosting w rozumieniu rozporządzenia. Zakaz danych pacjentów nie jest dowodem, że takie materiały technicznie nie trafią do aplikacji. | Potwierdzić klasyfikację modelu, ustalić procedurę zgłoszeń bezprawnych materiałów i danych szczególnych, sprawdzić normy dostępności i możliwe zwolnienie przed szerszą sprzedażą lub publikacją materiałów. |

## Potwierdzenia właściciela i gotowość

1. Czy firma nadal działa w podanej formie, a adres, telefon i e-mail aktualnie odpowiadają danym publicznym i danym sprzedawcy Apple.
2. Jaka jest data i wersja release’u iOS, lista storefrontów, status publicznej wersji web, warianty i ewentualne promocje lub Family Sharing. Czy aktywne produkty używają spodziewanego ustawienia odtwarzania i transferów oraz standardowej EULA.
3. Czy w produkcji działają zbieranie po zgodzie, retencja, usuwanie oraz procesy u dostawców. Czy App Privacy odzwierciedla wydany build i SDK.
4. Jakie są rzeczywiste okresy logów, danych dostawców i backupów, regiony, listy dalszych dostawców, DPA i mechanizmy transferu. Czy wcześniejsze dane z Tally są nadal przechowywane i jaki okres stosuje się do zgłoszeń testowych.
5. Czy wyeliminowano nowe zakupy preorderu poza lokalnym landingiem i wykonano aktywację oraz obsługę obowiązujących grantów. Czy inna wersja regulaminu wiąże konkretnych starszych klientów.
6. Czy działają procesy dla osób małoletnich, reklamacji, ścieżki zwrotu i odstąpienia w polskim storefront, odzyskania treści, powiadomień i danych szczególnych osób trzecich.

| Dokument | Gotowość |
| --- | --- |
| Polityka prywatności | Technicznie gotowa w PL/EN. Publikacja po potwierdzeniu dostawców, retencji, rzeczywistych przepływów i App Privacy. |
| Warunki użytkowania | Technicznie gotowe w PL/EN. Publikacja po potwierdzeniu danych operatora, statusu kanałów, zgodności ustawień Apple i obsługi powiadomień oraz praw nabytych. |
| Regulamin Premium | Technicznie gotowy w PL/EN. Publikacja po weryfikacji transakcji polskiego storefrontu i konfiguracji rzeczywistego checkoutu, EULA, restore oraz statusu preorderu. |

Sprawdzenia techniczne obejmują produkcyjny build Next, testy repozytorium i sprawdzenie renderowania tras dokumentów w obu językach, statusów 200 i odnośników. Niczego nie wdrożono ani nie commitowano.
