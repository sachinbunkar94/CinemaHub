# CinemaHub - Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CINEHUB APP                                 │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │                      USER BROWSER                              │ │
│  │                                                                │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │ │
│  │  │ Landing Page │  │ Search Modal │  │ Movie Details│         │ │
│  │  │              │  │              │  │              │         │ │
│  │  │ - Hero       │  │ - Search Box │  │ - Full Info  │         │ │
│  │  │ - 4 Carousel │  │ - Filters    │  │ - Trailers   │         │ │
│  │  │ - Real Posts │  │ - Results    │  │ - Reviews    │         │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘         │ │
│  │         ↓                  ↓                  ↓                  │ │
│  │  ┌─────────────────────────────────────────────────────────┐   │ │
│  │  │            React 19 + Next.js 16 Components            │   │ │
│  │  │                                                         │   │ │
│  │  │  HeroBanner | MovieCarousel | SearchModal | Watchlist │   │ │
│  │  └─────────────────────────────────────────────────────────┘   │ │
│  └────────────────────────────────────────────────────────────────┘ │
│                              ↓                                       │
├─────────────────────────────────────────────────────────────────────┤
│                    NEXT.JS API LAYER                                │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │              lib/tmdb.ts - API Client                          │ │
│  │                                                                │ │
│  │  Functions:                                                   │ │
│  │  - getTrendingMovies()                                        │ │
│  │  - getTopRatedMovies()                                        │ │
│  │  - getPopularMovies()                                         │ │
│  │  - getUpcomingMovies()                                        │ │
│  │  - searchMovies()                                             │ │
│  │  - getMovieDetails()                                          │ │
│  │  - getMovieVideos()                                           │ │
│  │  - getMovieReviews()                                          │ │
│  │  - getSimilarMovies()                                         │ │
│  │  - getMovieCredits()                                          │ │
│  │  - getGenres()                                                │ │
│  │  - getImageUrl()                                              │ │
│  └────────────────────────────────────────────────────────────────┘ │
│                              ↓                                       │
├─────────────────────────────────────────────────────────────────────┤
│              ENVIRONMENT VARIABLES (.env.local)                     │
│                                                                      │
│  NEXT_PUBLIC_TMDB_API_KEY=2ab9b473275335574ab31fae46df31be         │
│                              ↓                                       │
├─────────────────────────────────────────────────────────────────────┤
│                    EXTERNAL SERVICES                                │
│                                                                      │
│  ┌──────────────────────────────────┐                              │
│  │  TMDB API (The Movie Database)   │                              │
│  │  https://api.themoviedb.org/3    │                              │
│  │                                  │                              │
│  │  • Movie Data (titles, plots)   │                              │
│  │  • Ratings & Reviews             │                              │
│  │  • Cast & Crew                   │                              │
│  │  • Budget & Box Office           │                              │
│  │  • Trailers (YouTube URLs)       │                              │
│  │  • Similar Movies                │                              │
│  │  • Genres                        │                              │
│  └──────────────────────────────────┘                              │
│           ↓                              ↓                          │
│  ┌──────────────────────────┐  ┌──────────────────────────┐        │
│  │  TMDB Image CDN          │  │  YouTube Trailers        │        │
│  │  image.tmdb.org/t/p/     │  │  youtube.com/embed/      │        │
│  │                          │  │                          │        │
│  │  • Movie Posters         │  │  • Official Trailers     │        │
│  │  • Backdrop Images       │  │  • Clips                 │        │
│  │  • Actor Photos          │  │  • Teasers               │        │
│  │  • Production Company    │  │                          │        │
│  │    Logos                 │  │                          │        │
│  └──────────────────────────┘  └──────────────────────────┘        │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

## Data Flow - Example: Landing Page Load

```
1. User visits http://localhost:3000
                ↓
2. page.tsx loads
                ↓
3. HeroBanner component mounts
                ↓
4. useEffect calls getTrendingMovies('day')
                ↓
5. lib/tmdb.ts makes API call:
   GET /trending/movie/day?api_key=...
                ↓
6. TMDB API returns 20 trending movies with:
   - title
   - poster_path
   - backdrop_path
   - vote_average
   - overview
   - release_date
                ↓
7. Component renders featured movie with:
   - backdrop image from TMDB CDN
   - poster image from TMDB CDN
   - Title, rating, overview
                ↓
8. MovieCarousel components mount (4 of them)
                ↓
9. Each carousel fetches its data:
   - Trending carousel: getTrendingMovies('week')
   - Top Rated: getTopRatedMovies()
   - Popular: getPopularMovies()
   - Upcoming: getUpcomingMovies()
                ↓
10. All carousels display with real posters from TMDB CDN
                ↓
11. Page fully rendered with 60+ real movie posters
```

## Data Flow - Example: User Search

```
1. User clicks Search icon
                ↓
2. SearchModal opens
                ↓
3. useEffect calls getGenres()
                ↓
4. Genre options populated in dropdown
                ↓
5. User types "Dune"
                ↓
6. Debounce timeout (300ms)
                ↓
7. performSearch() called with query="Dune"
                ↓
8. searchMovies("Dune") → GET /search/movie?query=Dune
                ↓
9. TMDB API returns results:
   - Dune (2021)
   - Dune: Part Two (2024)
   - Dune (1984)
   - ... more results
                ↓
10. If genre selected, filter results
                ↓
11. Sort by selected option (rating/date/popularity)
                ↓
12. Display results with real posters from TMDB CDN
                ↓
13. User clicks "Dune: Part Two"
                ↓
14. Navigate to /movie/1234
```

## Data Flow - Example: Movie Details Page

```
1. User clicks movie poster
                ↓
2. Navigate to /movie/[id]/page.tsx
                ↓
3. Dynamic route captures movie ID
                ↓
4. Multiple API calls in parallel:
   
   ├─ getMovieDetails(id)
   │   └─ GET /movie/{id}
   │       ↓ Returns full movie object
   │
   ├─ getMovieVideos(id)
   │   └─ GET /movie/{id}/videos
   │       ↓ Returns trailer URLs
   │
   ├─ getMovieReviews(id)
   │   └─ GET /movie/{id}/reviews
   │       ↓ Returns user reviews
   │
   ├─ getMovieCredits(id)
   │   └─ GET /movie/{id}/credits
   │       ↓ Returns cast & crew
   │
   └─ getSimilarMovies(id)
       └─ GET /movie/{id}/similar
           ↓ Returns similar movies
                ↓
5. All data loaded
                ↓
6. Page renders with:
   - Real poster image (TMDB CDN)
   - Real backdrop image (TMDB CDN)
   - Full movie information
   - Embedded YouTube trailer
   - User reviews
   - Cast photos (from TMDB CDN)
   - Similar movies with posters
   - Popcorn meter rating
   - Movie quiz questions
   - Platform availability
                ↓
7. All images loaded from TMDB CDN
```

## Component Hierarchy

```
app/page.tsx (Home)
├── Navigation
├── HeroBanner
│   └── getTrendingMovies() → TMDB API
├── MovieCarousel (Trending)
│   ├── getTrendingMovies() → TMDB API
│   └── MovieCard × 20
│       └── getImageUrl() → TMDB CDN
├── MovieCarousel (Top Rated)
│   ├── getTopRatedMovies() → TMDB API
│   └── MovieCard × 20
├── MovieCarousel (Popular)
│   ├── getPopularMovies() → TMDB API
│   └── MovieCard × 20
├── MovieCarousel (Upcoming)
│   ├── getUpcomingMovies() → TMDB API
│   └── MovieCard × 20
├── SearchModal
│   ├── getGenres() → TMDB API
│   ├── searchMovies() → TMDB API
│   └── MovieCard × results
└── Watchlist

app/movie/[id]/page.tsx (Details)
├── Navigation
├── HeroBanner (movie backdrop)
├── Movie Info Section
│   ├── getMovieDetails() → TMDB API
│   ├── getMovieCredits() → TMDB API
│   └── Images → TMDB CDN
├── Trailer Section
│   ├── getMovieVideos() → TMDB API
│   └── YouTube Embed
├── Reviews Section
│   └── getMovieReviews() → TMDB API
├── Popcorn Meter
├── PlatformAvailability
├── MovieQuiz
├── MovieCarousel (Similar)
│   ├── getSimilarMovies() → TMDB API
│   └── MovieCard × 20
└── Recommendations
```

## API Integration Points

### HeroBanner.tsx
```
→ getTrendingMovies('day')
→ getImageUrl(backdrop_path, 'original')
```

### MovieCarousel.tsx
```
→ getTrendingMovies('week')
→ getTopRatedMovies()
→ getPopularMovies()
→ getUpcomingMovies()
→ getImageUrl(poster_path, 'w500')
```

### SearchModal.tsx
```
→ getGenres()
→ searchMovies(query)
→ getImageUrl(poster_path, 'w500')
```

### Movie Details Page
```
→ getMovieDetails(id)
→ getMovieVideos(id)
→ getMovieReviews(id)
→ getMovieCredits(id)
→ getSimilarMovies(id)
→ getImageUrl() for all images
```

## Environment Setup

```
.env.local
│
├─ NEXT_PUBLIC_TMDB_API_KEY
│  └─ Used in: lib/tmdb.ts
│     └─ Passed to: All TMDB API calls
│        └─ Authorization: API Key v3 Auth
```

## Styling & Theme

```
app/globals.css
│
├─ Dark Cinema Theme Colors
│  ├─ Background: #0F0F0F (deep dark)
│  ├─ Primary: #E50914 (Netflix red)
│  ├─ Secondary: #FFB81C (gold)
│  ├─ Card: #1A1A1A (slightly lighter)
│  └─ Border: #2A2A2A (subtle divider)
│
├─ Animations
│  ├─ fadeIn (opacity transition)
│  ├─ slideUp (vertical slide)
│  ├─ slideInLeft (horizontal slide)
│  └─ scaleIn (scale transition)
│
├─ Utilities
│  ├─ glow-primary (red glow effect)
│  ├─ gradient-primary (red-orange gradient)
│  ├─ text-glow (text shadow)
│  └─ scrollbar-hide (hidden scrollbar)
```

## Image CDN Flow

```
TMDB Database
    ↓
poster_path = "/8uwiczhzQeXU4fNbRRlDL9TlW0n.jpg"
    ↓
getImageUrl(poster_path, 'w500')
    ↓
Returns: "https://image.tmdb.org/t/p/w500/8uwiczhzQeXU4fNbRRlDL9TlW0n.jpg"
    ↓
<img src="{url}" alt="Movie Title" />
    ↓
Browser loads image from TMDB CDN
    ↓
Real poster displayed on page
```

## Real Data Guarantee

Every piece of data displayed:
```
Movie Title ──→ TMDB Database
Poster ──────→ TMDB CDN
Rating ──────→ TMDB User Data
Reviews ─────→ TMDB Community
Cast/Crew ───→ TMDB Production Info
Trailers ────→ YouTube API
Budget ──────→ TMDB Film Data
Box Office ──→ TMDB Box Office Data
```

All data is **100% real** and **fetched in real-time** from authoritative sources.

