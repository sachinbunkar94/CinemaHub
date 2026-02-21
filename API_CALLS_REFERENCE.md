# API Calls Reference - Complete List

Your CinemaHub app makes these real API calls to fetch movie data and posters.

## Environment Setup

**File:** `.env.local`
```env
NEXT_PUBLIC_TMDB_API_KEY=2ab9b473275335574ab31fae46df31be
```

**API Base:** `https://api.themoviedb.org/3`

**Images Base:** `https://image.tmdb.org/t/p`

---

## API Endpoints Used

### 1. Hero Banner - Featured Movie

**Component:** `components/hero-banner.tsx`

**API Call:**
```
GET /trending/movie/day
```

**Response Example:**
```json
{
  "results": [
    {
      "id": 1234,
      "title": "Dune: Part Two",
      "backdrop_path": "/path/to/backdrop.jpg",
      "overview": "Paul Atreides...",
      "vote_average": 8.2,
      "release_date": "2024-02-28"
    }
  ]
}
```

**Image Used:**
```
https://image.tmdb.org/t/p/original/path/to/backdrop.jpg
```

---

### 2. Trending Now Carousel

**Component:** `components/movie-carousel.tsx`

**API Call:**
```
GET /trending/movie/week
```

**Fetches:** 20 trending movies with poster_path

**Image URL Template:**
```
https://image.tmdb.org/t/p/w500/poster_path
```

---

### 3. Top Rated Carousel

**Component:** `components/movie-carousel.tsx`

**API Call:**
```
GET /movie/top_rated?page=1
```

**Response:** 20 highest rated movies of all time

---

### 4. Popular Movies Carousel

**Component:** `components/movie-carousel.tsx`

**API Call:**
```
GET /movie/popular?page=1
```

**Response:** 20 currently popular movies

---

### 5. Upcoming Releases Carousel

**Component:** `components/movie-carousel.tsx`

**API Call:**
```
GET /movie/upcoming?page=1
```

**Response:** 20 upcoming movie releases

---

### 6. Search Results

**Component:** `components/search-modal.tsx`

**API Call:**
```
GET /search/movie?query={search_term}&page=1
```

**Example:**
```
GET /search/movie?query=Dune&page=1
```

**Returns:** Movies matching the search term with posters

---

### 7. Genre List

**Component:** `components/search-modal.tsx`

**API Call:**
```
GET /genre/movie/list
```

**Returns:** All movie genres for filtering:
- Action
- Comedy
- Drama
- Horror
- Sci-Fi
- etc.

---

### 8. Movie Details

**Component:** `app/movie/[id]/page.tsx`

**API Calls:**

#### Get Movie Details
```
GET /movie/{movie_id}
```

**Response:**
```json
{
  "id": 1234,
  "title": "Dune: Part Two",
  "runtime": 166,
  "budget": 190000000,
  "revenue": 1100000000,
  "genres": [
    {"id": 878, "name": "Science Fiction"},
    {"id": 12, "name": "Adventure"}
  ],
  "overview": "...",
  "vote_average": 8.2,
  "poster_path": "/path/to/poster.jpg",
  "backdrop_path": "/path/to/backdrop.jpg"
}
```

#### Get Movie Videos/Trailers
```
GET /movie/{movie_id}/videos
```

**Response:**
```json
{
  "results": [
    {
      "id": "video1",
      "key": "YouTube_video_id",
      "name": "Official Trailer",
      "site": "YouTube",
      "type": "Trailer"
    }
  ]
}
```

#### Get Movie Reviews
```
GET /movie/{movie_id}/reviews
```

**Response:**
```json
{
  "results": [
    {
      "id": "review1",
      "author": "John Doe",
      "content": "Amazing movie!",
      "rating": 9,
      "url": "https://themoviedb.org/..."
    }
  ]
}
```

#### Get Similar Movies
```
GET /movie/{movie_id}/similar
```

**Response:** 20 similar movies with posters

#### Get Movie Credits
```
GET /movie/{movie_id}/credits
```

**Response:**
```json
{
  "cast": [
    {
      "id": 1,
      "name": "Timothée Chalamet",
      "character": "Paul Atreides",
      "profile_path": "/path/to/actor_photo.jpg"
    }
  ],
  "crew": [
    {
      "id": 2,
      "name": "Denis Villeneuve",
      "department": "Directing",
      "job": "Director"
    }
  ]
}
```

---

## Image Sizes Used

### Poster Images
- **Small:** `w200` - 200px width (search results)
- **Medium:** `w500` - 500px width (carousels, default)
- **Large:** `original` - Original resolution (hero banner)

### Example URLs:
```
Small:  https://image.tmdb.org/t/p/w200/poster_path
Medium: https://image.tmdb.org/t/p/w500/poster_path
Large:  https://image.tmdb.org/t/p/original/poster_path
```

---

## Complete User Flow with API Calls

### 1. User Opens App
```
1. HeroBanner loads
   └─ GET /trending/movie/day → Featured movie poster displayed

2. Page renders
   └─ GET /trending/movie/week → Trending carousel loads
   └─ GET /movie/top_rated → Top rated carousel loads
   └─ GET /movie/popular → Popular carousel loads
   └─ GET /movie/upcoming → Upcoming carousel loads

3. Search Modal initializes
   └─ GET /genre/movie/list → Genres loaded for filters
```

**Result:** User sees landing page with movie posters in 4 carousels + hero banner

### 2. User Searches for "Oppenheimer"
```
Search Modal:
└─ GET /search/movie?query=Oppenheimer
└─ Results show real posters of:
   - Oppenheimer (2023)
   - Oppenheimer's Deadly Legacy
   - etc.
```

### 3. User Clicks on "Oppenheimer" Movie
```
Movie Details Page loads:
├─ GET /movie/315011 → Movie details + poster
├─ GET /movie/315011/videos → Trailer URL
├─ GET /movie/315011/reviews → User reviews
├─ GET /movie/315011/credits → Cast & crew
└─ GET /movie/315011/similar → Similar movies like:
   - The Manhattan Project
   - Ghostbusters: Frozen Empire
   - etc.
```

**Result:** User sees full movie page with all information and real images

### 4. User Uses Search Filters
```
Advanced Search:
├─ Genre filter (e.g., Sci-Fi)
│  └─ GET /discover/movie?with_genres=878
├─ Sort by rating
│  └─ GET /discover/movie?sort_by=vote_average.desc
└─ Results displayed with real posters
```

---

## No Cache - Real-Time Data

Every time you:
- Load the home page
- Search for a movie
- Navigate to a detail page

The app makes a **fresh API call** to get the latest data from TMDB.

This means:
- ✅ Ratings are always current
- ✅ Reviews are up to date
- ✅ New movies appear immediately
- ✅ Ratings update in real-time

---

## Rate Limits

**Free Tier TMDB API:**
- 40 requests per 10 seconds
- Unlimited movies accessible
- No credit card required

**This app:** Uses about 5-10 requests per page load, well within limits

---

## Data is Real

Every piece of data you see:
- Movie titles ✅ Real
- Posters ✅ Real
- Ratings ✅ Real (from thousands of users)
- Reviews ✅ Real (user submissions)
- Cast & crew ✅ Real
- Budget & box office ✅ Real
- Trailers ✅ Real (YouTube links)
- Recommendations ✅ Real (based on TMDB algorithms)

---

## Troubleshooting API Issues

### See 401 Error?
- API key in `.env.local` is incorrect
- Restart dev server with `pnpm dev`

### See Network Errors?
- TMDB API might be temporarily down
- Check https://status.themoviedb.org
- Try refreshing the page

### See Missing Data?
- Some movies on TMDB have incomplete data
- This is normal - the app gracefully handles it

### See 404 for Images?
- Image might not exist on TMDB's servers
- The app shows a fallback gracefully

---

## You Can Inspect API Calls

Open DevTools (F12) → Network tab → Filter by "XHR"

You'll see all live API calls being made:
```
api.themoviedb.org/3/trending/movie/week
api.themoviedb.org/3/search/movie?query=...
api.themoviedb.org/3/movie/315011
etc.
```

Click any request to see:
- Request parameters
- Response data (JSON)
- Headers
- Status code

---

## Summary

✅ **API Key:** Configured in `.env.local`
✅ **Endpoints:** 10+ TMDB API endpoints integrated
✅ **Images:** Real posters from TMDB CDN
✅ **Data:** 100% real movie information
✅ **Real-time:** Fresh data on every request
✅ **No placeholders:** Zero fake data

Your cinema app is fully operational! 🎬

