<div align="center">

# 🎬 Movie Explorer

**A movie discovery app built with Angular 20 — search, rate, review and curate watchlists.**

[![Angular](https://img.shields.io/badge/Angular-20-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?style=for-the-badge&logo=reactivex&logoColor=white)](https://rxjs.dev/)
[![Tests](https://img.shields.io/badge/Tests-Jasmine%20%2B%20Karma-8A4182?style=for-the-badge&logo=jasmine&logoColor=white)](https://jasmine.github.io/)

</div>

---

## Overview

Movie Explorer is a single-page application for browsing and organising films. Users sign in with Firebase, search and filter a catalogue, open a detail page with trailers and related titles, leave star ratings and written reviews, and build personal favourites and watchlists.

It was built to practise modern Angular properly — **standalone components, lazy-loaded routes, route guards, and a test file beside every component and service**.

---

## Features

| | Feature | Detail |
|---|---|---|
| 🔐 | **Authentication** | Email/password sign-in and registration through Firebase Auth, with `authGuard` protecting content routes and `guestGuard` keeping signed-in users off the login page |
| 🔎 | **Search & filter** | Live search with a dedicated filter component — by genre, year and rating |
| 🎥 | **Movie detail** | Composed from seven sub-components: hero, info section, related titles, review modal, video modal, user reviews and header |
| ⭐ | **Ratings & reviews** | Custom star-rating component; users write, edit and read reviews |
| ❤️ | **Favourites & watchlists** | Persisted per user |
| 🌓 | **Light / dark theme** | Theme service with a toggle component, preference persisted |
| 📱 | **PWA-ready** | Web app manifest included |

---

## Architecture

```mermaid
graph TD
    A[App Shell] --> B[Router — lazy loaded]
    B --> C[Login / Register]
    B --> D[Search]
    B --> E[Movie Detail]
    B --> F[Favourites]

    C -.guestGuard.-> B
    D -.authGuard.-> B
    E -.authGuard.-> B
    F -.authGuard.-> B

    D --> G[Shared Components]
    E --> G
    F --> G
    G --> G1[movie-card · search-bar · movie-filters<br/>star-rating · theme-toggle · loading-spinner]

    D --> H[Core Services]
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
```

Every route is lazy-loaded with `loadComponent`, so each page ships as its own bundle rather than one monolith.

---

## Project structure

```
src/app/
├── core/
│   ├── guards/        authGuard, guestGuard
│   └── services/      auth · movie · reviews · watchlists
│                      favorites · theme · video
├── components/        10 reusable UI components
├── pages/
│   ├── login/  register/  search/  favorites/
│   └── movie-detail/
│       └── components/   7 detail-page sub-components
└── models/            Movie · Review · Watchlist
```

---

## Testing

Every component, service and guard ships with a `.spec.ts` beside it — Jasmine specs run through Karma.

```bash
npm test
```

---

## Running locally

**Prerequisites:** Node.js 20+ and a Firebase project with Email/Password auth enabled.

```bash
git clone https://github.com/BILAL0SAAD/movie-explorer.git
cd movie-explorer
npm install
```

Add your Firebase web config to `src/environments/environment.ts`, then:

```bash
npm start
```

The app runs at `http://localhost:4200`.

```bash
npm run build     # production build
```

---

## Notes

The movie catalogue is a curated local dataset rather than a live API, so the app runs without a third-party API key. Poster artwork is served from TMDB's public image CDN.

---

<div align="center">

Built by **[MHD Bilal Saad](https://github.com/BILAL0SAAD)**

</div>
