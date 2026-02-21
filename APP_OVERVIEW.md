# 🎬 CinemaHub - App Overview & Visual Guide

## App Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      CINEMAHUB APP                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │           NAVIGATION (Sticky Header)                 │ │
│  │  Logo  |  Search Icon  |  Watchlist  |  Mobile Menu │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │         HERO BANNER (Featured Movie)                 │ │
│  │  [Backdrop Image]  Info  [Watch Trailer]  [More]    │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  ◄  TRENDING NOW  ►                               │ │
│  │  [Poster] [Poster] [Poster] [Poster] [Poster]    │ │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  ◄  TOP RATED  ►                                 │ │
│  │  [Poster] [Poster] [Poster] [Poster] [Poster]    │ │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  ◄  POPULAR MOVIES  ►                             │ │
│  │  [Poster] [Poster] [Poster] [Poster] [Poster]    │ │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  ◄  UPCOMING RELEASES  ►                          │ │
│  │  [Poster] [Poster] [Poster] [Poster] [Poster]    │ │
│  └──────────────────────────────────────────────────────┘  │
│                                                             │
│  [CTA: Search Now] [CTA: View Watchlist]                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Movie Details Page

```
┌─────────────────────────────────────────────────────────────┐
│  ← Back  |  Movie Title                                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │              HERO SECTION (Backdrop)                │ │
│  │                                                      │ │
│  │  [Poster]  Title      ⭐ 8.5        Tagline       │ │
│  │            Overview...                              │ │
│  │            [Watch Trailer] [Watchlist] [Share]    │ │
│  │            Rating: ⭐ 8.5  |  Year: 2024           │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌──────────────────┬──────────────────────────────────┐   │
│  │   POPCORN        │   WHERE TO WATCH                │   │
│  │   METER          │   🎬Netflix  ▶️Prime  ⭐Disney+ │   │
│  │   🍿 87%         │   📺Hulu  📽️HBO  🍎Apple      │   │
│  │   Excellent      │                                 │   │
│  │   (8.7K votes)   │                                 │   │
│  └──────────────────┴──────────────────────────────────┘   │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │  GENRES          │  LANGUAGES    │  FINANCIAL         │ │
│  │  [Action]        │  English      │  Budget: $200M    │ │
│  │  [Sci-Fi]        │  Spanish      │  Revenue: $800M   │ │
│  │  [Adventure]     │  French       │                   │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │  [🎬 TEST YOUR KNOWLEDGE] - Movie Quiz              │ │
│  │  ✓ Question 1/5  [Progress: ======>        ]       │ │
│  │  "What is the movie about?"                         │ │
│  │  ☐ Option 1  ☐ Option 2  ☐ Option 3  ☐ Option 4  │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │  REVIEWS                                              │ │
│  │  ⭐⭐⭐⭐⭐ By MovieCritic - "Amazing!"            │ │
│  │  ⭐⭐⭐⭐ By JohnDoe - "Very good movie..."        │ │
│  │  ⭐⭐⭐ By MovieFan - "Good but long..."          │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │  MORE LIKE THIS                                       │ │
│  │  [Poster] [Poster] [Poster] [Poster] [Poster]       │ │
│  └───────────────────────────────────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Search Modal

```
┌──────────────────────────────────┐
│  Search Movies               [X] │
├──────────────────────────────────┤
│                                  │
│  🔍 [Type movie name..........]  │
│                                  │
│  Genre ▼       Sort By ▼         │
│  All Genres    Popularity ✓      │
│                                  │
├──────────────────────────────────┤
│                                  │
│  ┌──────────────────────────────┐ │
│  │ [Poster] The Matrix       ✓ │ │
│  │          2024              │ │
│  │          A sci-fi action... │ │
│  │          ⭐ 8.7 (5.2K)      │ │
│  └──────────────────────────────┘ │
│                                  │
│  ┌──────────────────────────────┐ │
│  │ [Poster] Inception        ✓ │ │
│  │          2010              │ │
│  │          A mind-bending... │ │
│  │          ⭐ 8.8 (3.1K)      │ │
│  └──────────────────────────────┘ │
│                                  │
│  (Scroll for more results)        │
│                                  │
└──────────────────────────────────┘
```

## Watchlist Sidebar

```
┌──────────────────────────┐
│ 📌 Watchlist (4)      [X]│
├──────────────────────────┤
│                          │
│  ┌──────────────────┐   │
│  │[M]│ The Matrix   │🗑  │
│  │   │ ⭐ 8.7       │   │
│  │   │ 2024         │   │
│  │   │ Added Jan 20 │   │
│  └──────────────────┘   │
│                          │
│  ┌──────────────────┐   │
│  │[P]│ Inception    │🗑  │
│  │   │ ⭐ 8.8       │   │
│  │   │ 2010         │   │
│  │   │ Added Jan 19 │   │
│  └──────────────────┘   │
│                          │
│  ┌──────────────────┐   │
│  │[I]│ Interstellar │🗑  │
│  │   │ ⭐ 8.6       │   │
│  │   │ 2014         │   │
│  │   │ Added Jan 18 │   │
│  └──────────────────┘   │
│                          │
│  [Clear All]            │
│                          │
└──────────────────────────┘
```

## Component Hierarchy

```
App (page.tsx)
│
├── Navigation
│   ├── Logo/Home Link
│   ├── Search Button
│   ├── Watchlist Button
│   └── Mobile Menu
│
├── HeroBanner
│   ├── Background Image
│   ├── Movie Info
│   ├── Action Buttons
│   └── Rating Display
│
├── MovieCarousel (x4)
│   ├── Title
│   ├── Scroll Container
│   ├── Navigation Arrows
│   └── MovieCard (x6-12)
│       ├── Poster Image
│       ├── Title
│       ├── Year
│       └── Hover Overlay
│
├── SearchModal
│   ├── Search Input
│   ├── Filter Controls
│   │   ├── Genre Dropdown
│   │   └── Sort Dropdown
│   └── Result Cards
│       ├── Poster
│       ├── Title & Year
│       ├── Overview
│       └── Rating
│
├── Watchlist
│   ├── Header
│   ├── Movie Cards
│   │   ├── Poster
│   │   ├── Info
│   │   └── Delete Button
│   ├── Clear Button
│   └── Empty State
│
└── MovieDetailsPage (movie/[id])
    ├── Header
    ├── HeroSection
    │   ├── Backdrop
    │   ├── Poster
    │   ├── Title & Tagline
    │   ├── Stats Grid
    │   ├── Overview
    │   └── Action Buttons
    ├── PopcornMeter
    ├── PlatformAvailability
    ├── Details Grid
    │   ├── Genres
    │   ├── Languages
    │   ├── Financial Info
    │   └── Production Companies
    ├── MovieQuiz
    │   ├── Progress Bar
    │   ├── Question
    │   ├── Answer Options
    │   └── Result Screen
    ├── Reviews Section
    │   ├── Review Cards
    │   └── Read More Links
    └── SimilarMovies
        └── Movie Cards Grid
```

## Data Flow

```
┌──────────────────┐
│  User Actions    │
├──────────────────┤
│ • Click Search   │
│ • Type Query     │
│ • Select Genre   │
│ • Sort Results   │
│ • Click Movie    │
│ • Save Watchlist │
│ • Take Quiz      │
└─────────┬────────┘
          │
          ▼
┌──────────────────────────┐
│  Event Handlers          │
│  (React State)           │
├──────────────────────────┤
│ • searchOpen: boolean    │
│ • query: string          │
│ • results: Movie[]       │
│ • selectedGenre: number  │
│ • sortBy: string         │
│ • inWatchlist: boolean   │
│ • quizState: object      │
└─────────┬────────────────┘
          │
          ▼
┌──────────────────────────┐
│  API Calls               │
│  (TMDb API)              │
├──────────────────────────┤
│ • searchMovies()         │
│ • getMovieDetails()      │
│ • getMovieVideos()       │
│ • getMovieReviews()      │
│ • getSimilarMovies()     │
│ • getGenres()            │
│ • getTrendingMovies()    │
└─────────┬────────────────┘
          │
          ▼
┌──────────────────────────┐
│  Local Storage           │
│  (Browser)               │
├──────────────────────────┤
│ • watchlist (JSON)       │
│ • Last search           │
│ • User preferences      │
└──────────────────────────┘
```

## Feature Interaction Map

```
┌─────────────────────────────────────────────────────────┐
│                    FEATURE INTERACTION                   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Home Page                                             │
│  ├── View Hero Banner ──→ Learn More ──→ Movie Page   │
│  ├── Browse Carousels ──→ Click Poster ──→ Movie Page │
│  ├── Click Search ──→ Search Modal                    │
│  │   ├── Type Query ──→ Real-time Results            │
│  │   ├── Filter Genre ──→ Filtered Results           │
│  │   ├── Sort Results ──→ Sorted Results             │
│  │   └── Click Movie ──→ Movie Page                  │
│  └── Click Watchlist ──→ Watchlist Sidebar           │
│      ├── View Movies ──→ Movie Page                  │
│      ├── Remove Movie ──→ Update Watchlist           │
│      └── Clear All ──→ Empty Watchlist               │
│                                                         │
│  Movie Page                                            │
│  ├── Watch Trailer ──→ YouTube                        │
│  ├── Save Watchlist ──→ LocalStorage                  │
│  ├── Share Movie ──→ Copy Link                        │
│  ├── Take Quiz ──→ Answer Questions ──→ Results      │
│  ├── Read Reviews ──→ Expand Reviews                  │
│  ├── View Platforms ──→ Streaming Sites              │
│  └── Similar Movies ──→ Click ──→ Movie Page         │
│                                                         │
│  Navigation (All Pages)                               │
│  ├── Logo ──→ Home Page                              │
│  ├── Search ──→ Search Modal                          │
│  └── Watchlist ──→ Watchlist Sidebar                 │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Responsive Layout Breakdown

### Mobile (< 640px)
```
┌──────────────────┐
│ Logo 🔍 📌 ≡    │
├──────────────────┤
│   HERO BANNER    │
│   (Full Width)   │
├──────────────────┤
│  CAROUSEL (2col) │
│  [P1] [P2]       │
│  [P3] [P4]       │
└──────────────────┘
```

### Tablet (640px - 1024px)
```
┌─────────────────────┐
│ Logo  Search  📌 ≡ │
├─────────────────────┤
│    HERO BANNER      │
│    (Full Width)     │
├─────────────────────┤
│ CAROUSEL (3col)     │
│ [P1] [P2] [P3]      │
│ [P4] [P5] [P6]      │
└─────────────────────┘
```

### Desktop (> 1024px)
```
┌──────────────────────────────────┐
│ Logo  [Search] [Watchlist]       │
├──────────────────────────────────┤
│        HERO BANNER               │
│        (Full Width)              │
├──────────────────────────────────┤
│ ◄ CAROUSEL (6col)              ► │
│ [P1][P2][P3][P4][P5][P6][P7]   │
└──────────────────────────────────┘
```

---

This visual guide should help you understand the app structure, component layout, data flow, and responsive behavior!

**Happy exploring! 🎬🍿**
