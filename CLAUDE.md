# CLAUDE.md — Azonera.pl (strona WWW)

Repozytorium zawiera **wyłącznie stronę internetową** serwera Azonera.pl (OTS, Canary / Real Map 15.x).
Serwer gry (C++/Lua), mapa (OTBM), klient i dane klienta **nie znajdują się w tym repo** — nie twórz ich tu
i nie zakładaj ich struktury bez sprawdzenia w odpowiednim repozytorium.

## Stos technologiczny (stan faktyczny)

- Next.js 16 (App Router) + React 19 + TypeScript 5.9 (`strict`)
- Tailwind CSS 4 (`@tailwindcss/postcss`), framer-motion, lucide-react
- Drizzle ORM 0.45 + **PostgreSQL** (`pg`) — schemat w `src/db/schema.ts`, połączenie w `src/db/index.ts`
- Auth: własne sesje cookie (`azonera_session`), hasła scrypt — `src/lib/auth.ts`

Uwaga: silnik Canary domyślnie używa **MariaDB/MySQL**. Tabele w `src/db/schema.ts` (Postgres) nie są
tabelami silnika. Każda integracja strony z bazą serwera gry (konta, postacie, highscores) wymaga
najpierw audytu schematu Canary i decyzji architektonicznej — nie mapuj tabel „na oko”.

## Komendy

```bash
npm ci               # instalacja zależności (używaj lockfile)
npm run dev          # serwer deweloperski
npm run typecheck    # tsc --noEmit — musi przejść
npm run lint         # eslint — 0 błędów
npm run build        # build produkcyjny (wymaga DATABASE_URL)
npx drizzle-kit generate   # generowanie migracji ze schematu
```

Wymagane zmienne środowiskowe: `DATABASE_URL` (bez niej `src/db/index.ts` rzuca błąd przy imporcie).
Nigdy nie commituj `.env*`.

## Struktura

```
src/app/         # App Router: layout.tsx, page.tsx, robots.ts, sitemap.ts, globals.css
src/components/  # Navbar, Footer, Hero, ParticleBackground (komponenty klienckie)
src/db/          # schema.ts (Drizzle), index.ts (Pool + drizzle)
src/lib/         # auth.ts (sesje/hasła), utils.ts (cn, formatery, stałe)
```

## Zasady pracy

- **Audit first**: przed zmianą znajdź wszystkie powiązane pliki i zależności; nie przepisuj działającego kodu.
- Przed uznaniem zadania za gotowe: `npm run typecheck` + `npm run lint` (+ `npm run build`, gdy zmiana dotyczy routingu/konfiguracji).
- Zmiany schematu bazy tylko przez migracje Drizzle (`drizzle-kit generate`), nigdy `drizzle-kit push` na produkcji.
- Operacje destrukcyjne na bazie (DROP, DELETE bez WHERE, truncate) — tylko po backupie i wyraźnym potwierdzeniu.
- Nie dodawaj fikcyjnych API, endpointów, tabel ani plików — sprawdź, czy istnieją.
- Stosuj istniejące wzorce: `cn()` z `src/lib/utils.ts`, alias importów `@/*`, komponenty `"use client"` tylko tam, gdzie potrzebne.

## Bezpieczeństwo (strona obsługuje konta i coins)

- Żadnych sekretów w kodzie. `drizzle.config.json` zawiera wyłącznie lokalne dane deweloperskie — nie wpisuj tam produkcyjnego URL.
- Każdy endpoint/Server Action zmieniający dane: weryfikacja sesji przez `getCurrentAccount()` + sprawdzenie `role`
  (`player` | `admin`) po stronie serwera. Nigdy nie ufaj danym z klienta (coins, premiumDays, role).
- Porównania hashy/tokenów tylko `timingSafeEqual`; nowe hasła tylko przez `hashPassword()`.
- Operacje na `coins` / sklepie traktuj jako potencjalny wektor exploitów ekonomii (transakcje, blokady, walidacja).

## Znane ryzyka / dług techniczny (do audytu, nie naprawiać „przy okazji”)

- `next.config.ts`: `images.remotePatterns` z `hostname: "**"` — optymalizator obrazów przyjmuje dowolny host.
  Warto zawęzić do faktycznie używanych domen.
- `src/lib/auth.ts` istnieje, ale w `src/app` nie ma jeszcze tras `/account/*`.
- `src/app/layout.tsx:117` — ostrzeżenie ESLint `@next/next/no-page-custom-font`.
- `tsconfig.tsbuildinfo` jest w repo (artefakt builda).

## Czego NIE robić

- Nie instaluj narzędzi/MCP dla silników gier (Unity, Godot, Android) — ten projekt ich nie używa.
- Nie zmieniaj domeny, `metadataBase`, `robots`/`sitemap` bez sprawdzenia wpływu na SEO.
- Nie podbijaj wersji Next/React/Drizzle bez osobnego zadania i pełnego testu builda.
