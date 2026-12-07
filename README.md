# Fishki landing page

`npm run dev` uruchamia stronę lokalnie. Język jest wybierany automatycznie na podstawie ustawień przeglądarki. Bezpośrednie adresy językowe to `/pl` i `/en`.

## Zgłoszenia do zamkniętych testów Androida

- Tabelę `public.android_test_signups` tworzy [skrypt SQL](supabase/android-test-signups.sql). Tabela przechowuje adres używany w Google Play i czas zgłoszenia. Role publiczne nie mają do niej dostępu.
- Serwer landingu odczytuje `ANDROID_TESTERS_SUPABASE_URL` i `ANDROID_TESTERS_SUPABASE_SECRET`. Obie zmienne należy skonfigurować dla właściwego środowiska. Wzór znajduje się w `.env.example`.
- Po zapisie formularz potwierdza przyjęcie zgłoszenia. Osoba obsługująca testy odczytuje zgłoszenia z tabeli, dodaje zaakceptowane adresy w Google Play Console i wysyła instrukcję instalacji. W razie rezygnacji usuwa zgłoszenie zgodnie z polityką prywatności.

W SQL Editor projektu wskazanego przez `ANDROID_TESTERS_SUPABASE_URL` uruchom poniższe zapytanie, aby zobaczyć listę zgłoszeń od najnowszego.

```sql
select email, submitted_at
from public.android_test_signups
order by submitted_at desc, email;
```

## Weryfikacja

```sh
npm test
npm run lint
npm exec -- tsc --noEmit --incremental false
npm run build
```
