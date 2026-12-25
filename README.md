<div align="center">

# Movie Explorer

**Browse, rate and collect films.** An Angular 20 single-page app with Firebase auth, a guest mode, and a light/dark theme that follows the system.

[![Angular](https://img.shields.io/badge/Angular-20-DD0031?style=flat-square&logo=angular&logoColor=white)](https://angular.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?style=flat-square&logo=reactivex&logoColor=white)](https://rxjs.dev/)
[![Tests](https://img.shields.io/badge/Jasmine%20%2B%20Karma-tested-8A4182?style=flat-square&logo=jasmine&logoColor=white)](https://jasmine.github.io/)

</div>

<br/>

![Discover](assets/screenshots/search.png)

<br/>

## What it does

Sign in, or skip it entirely and **browse as a guest**. Search the catalogue by title, director, genre or actor; narrow it by genre, rating band and year; sort by rating, year or title. Open a film for its cast, runtime and trailer, leave a star rating and a written review, and keep what you like in favourites and watchlists.

Nothing is behind a wall except your own data. The guest path exists so someone can see the app working without creating an account first.

<br/>

<table>
<tr>
<td width="50%"><img src="assets/screenshots/detail.png"/><br/><sub><b>Film detail</b> — composed from seven sub-components: hero, info, cast, related titles, review modal, user reviews, trailer modal.</sub></td>
<td width="50%"><img src="assets/screenshots/favorites.png"/><br/><sub><b>Favourites</b> — persisted locally, so a guest keeps their list between visits.</sub></td>
</tr>
</table>

<br/>

## Architecture

```mermaid
graph TD
    A[App shell] --> B[Router]
    B -->|guestGuard| C[Login · Register]
    B -->|authGuard| D[Search]
    B -->|authGuard| E[Film detail]
    B -->|authGuard| F[Favourites]

    D --> G[Shared components]
    E --> G
    F --> G
    G --> G1["movie-card · search-bar · movie-filters<br/>star-rating · theme-toggle · loading-spinner<br/>error-message · header · footer"]

    D --> H[Core services]
    E --> H
    F --> H
    H --> H1[AuthService]
    H --> H2[MovieService]
    H --> H3[ReviewsService]
    H --> H4[WatchlistsService]
    H --> H5[FavoritesService]
    H --> H6[ThemeService]
    H --> H7[VideoService]

    H1 --> I[(Firebase Auth)]
    H5 --> J[(localStorage)]
```

Every route is lazy-loaded with `loadComponent`, so each page is its own bundle rather than one monolith. The production build confirms it:

```
chunk-NFIVMB7R.js   movie-detail    47.24 kB
chunk-OPLITTTE.js   search          24.54 kB
chunk-ACDHD3B2.js   register         7.91 kB
chunk-SKFOF6L2.js   login            6.09 kB
chunk-WFANIW76.js   favorites        4.57 kB
```

### Access

`authGuard` admits a signed-in user **or** a guest; `guestGuard` keeps signed-in users off the auth pages while still letting a guest reach them to create a real account. Signing in clears the guest flag automatically.

<br/>

<table>
<tr>
<td width="50%"><img src="assets/screenshots/login.png"/><br/><sub><b>Sign in</b> — email, Google, or straight through as a guest.</sub></td>
<td width="50%">

### Design system

One token file drives the whole interface — palette, spacing, radii, easing — with a dark and a light set behind `[data-theme]`.

| | |
|---|---|
| Icons | One set, 24px grid, 1.75 stroke, `currentColor` |
| Easing | `cubic-bezier(0.23, 1, 0.32, 1)` |
| Motion | Under 300ms; exits faster than entrances |
| Press | `scale(0.97)` on every pressable element |
| Hover | Gated behind `@media (hover: hover)` |
| Numerals | Tabular, so ratings don't jitter |

Selection colour, caret, focus rings and scrollbars are themed rather than left to the browser. `prefers-reduced-motion` keeps colour and opacity while dropping movement.

</td>
</tr>
</table>

<br/>

## Project structure

```
src/app/
├── core/
│   ├── guards/        authGuard · guestGuard
│   └── services/      auth · movie · reviews · watchlists
│                      favorites · theme · video
├── components/        9 reusable components
├── pages/
│   ├── login/  register/  search/  favorites/
│   └── movie-detail/
│       └── components/   7 detail sub-components
├── shared/icon.ts     the icon set
└── models/            Movie · Review · Watchlist
```

<br/>

## Testing

Every component, service and guard ships with a `.spec.ts` beside it.

```bash
npm test
```

<br/>

## Running locally

**Prerequisites:** Node.js 20+, and a Firebase project with Email/Password and Google sign-in enabled.

```bash
git clone https://github.com/BILAL0SAAD/movie-explorer.git
cd movie-explorer
npm install
```

Put your Firebase web config in `src/environments/environment.ts`, then:

```bash
npm start     # http://localhost:4200
npm run build # production build
```

> **On the Firebase key** — a web API key identifies a project rather than authorising it, so it ships in the client either way. Restrict it by HTTP referrer in the Google Cloud console and lock your Firestore rules down; don't rely on it being secret.

<br/>

## Notes

The catalogue is a curated local dataset, so the app runs with no third-party API key. Poster artwork is served from TMDB's public image CDN; when that host is unreachable the card renders a locally generated SVG placeholder carrying the film's title, rather than failing to a second remote service.

<br/>

<div align="center">

Built by **[MHD Bilal Saad](https://github.com/BILAL0SAAD)**

</div>
