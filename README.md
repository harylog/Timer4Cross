# Timer4Cross

Oryginalny timer treningowy dostępny w przeglądarce. Aplikacja obsługuje interwały HIIT i Tabatę, własne treningi z opcjonalną fazą przygotowania, presety, sygnały dźwiękowe, historię oraz synchronizację danych między urządzeniami. Moduł WOD udostępnia katalog treningów filtrowany według partii ciała i sprzętu; nazwy WOD są po angielsku, a formaty z ustalonym czasem uruchamiają odliczanie, EMOM lub interwały, zaś treningi „na czas” — stoper. Katalog zawiera 40 autorskich propozycji dodanych w `0003_more_wods.sql` i jest przechowywany w tabeli D1 `wod_catalog`.

## Uruchomienie lokalne

Wymagany jest Node.js 20 lub nowszy.

```sh
npm install
npm run dev
```

`npm run dev` starts the Vite frontend. To exercise account login and D1-backed sync locally, build the app and run the Cloudflare Pages runtime:

```sh
npm run build
npx wrangler d1 migrations apply timer4cross-db --local --force
npx wrangler pages dev dist
```

Testy i produkcyjny build:

```sh
npm test
npm run build
```

## Cloudflare Pages i D1

API oraz sesje są obsługiwane przez Cloudflare Pages Functions. Utwórz bazę D1, wpisz jej identyfikator w `wrangler.toml`, a następnie zastosuj migrację:

```sh
npx wrangler login
npx wrangler d1 create timer4cross-db
# Wpisz database_id z wyniku do wrangler.toml
npx wrangler d1 migrations apply timer4cross-db --remote
npm run build
# Utwórz projekt Pages tylko przy pierwszym wdrożeniu
npx wrangler pages project create timer4cross --production-branch main
npx wrangler pages deploy dist
```

Wartość `database_id` z wyniku tworzenia bazy należy wpisać w `wrangler.toml` przed migracją i wdrożeniem. W Cloudflare Pages ustaw katalog builda na `dist`; powiązanie D1 musi używać nazwy `DB`.

Konta używają nazwy użytkownika i 4-cyfrowego PIN-u. Rejestracja ma limit 240 prób na adres IP w oknie 24 godzin. PIN jest przechowywany jako hash PBKDF2, logowanie ma limit nieudanych prób, a sesja jest przechowywana w ciasteczku `HttpOnly`, `Secure`, `SameSite=Lax`. PIN nie jest odpowiedni do ochrony wrażliwych danych. Nie ma odzyskiwania PIN-u przez e-mail.