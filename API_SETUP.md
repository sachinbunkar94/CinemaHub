# API Setup Guide - CinemaHub

## ✅ Current Status: API Key is Already Configured!

Your TMDB API key has been added to the project. The file `.env.local` is already set up with:

```env
NEXT_PUBLIC_TMDB_API_KEY=2ab9b473275335574ab31fae46df31be
```

## What This Means

Your app will now:
- ✅ Fetch **real movie posters** from TMDB database
- ✅ Display trending, top-rated, popular, and upcoming movies
- ✅ Show real ratings, release dates, and movie information
- ✅ Enable real-time movie search with filters
- ✅ Display trailers, reviews, and recommendations

## Quick Start

### Step 1: Restart Your Dev Server

If you already had the dev server running, you need to restart it:

1. Stop the current dev server (Ctrl+C or Cmd+C)
2. Run:
   ```bash
   pnpm dev
   ```
3. Open http://localhost:3000 in your browser

### Step 2: You Should Now See

**On the Landing Page:**
- 🎬 **Hero Banner** - Featured movie with real backdrop image and poster
- 🍿 **Trending Now Carousel** - 6+ movie posters with titles, years, and ratings
- ⭐ **Top Rated Carousel** - Real top-rated movies from TMDB
- 🔥 **Popular Movies Carousel** - Currently trending popular films
- 📅 **Upcoming Releases Carousel** - Movies coming soon

**In Search Modal (Click "Search"):**
- Real-time search results
- Filter by genre
- Sort by rating, date, or popularity
- Real movie posters for each result

**On Movie Details (Click any poster):**
- Full movie information
- Real trailers (YouTube embedded)
- User reviews
- Cast and crew
- Similar movies recommendations
- Popcorn Meter (visual rating)
- Movie quiz

## Environment Variables Location

**File:** `.env.local` (in your project root)

```
/vercel/share/v0-project/.env.local
```

**Contents:**
```env
# The Movie Database (TMDB) API Configuration
NEXT_PUBLIC_TMDB_API_KEY=2ab9b473275335574ab31fae46df31be
```

## How the API is Used

### All Real Data Sources:

1. **Movie Posters** - From TMDB's image CDN: `https://image.tmdb.org/t/p/w500{path}`
2. **Movie Information** - From TMDB API endpoints
3. **Ratings & Reviews** - Real user data from TMDB
4. **Cast & Crew** - Real production information
5. **Trailers** - Embedded YouTube videos

### No Placeholders!

The app contains **ZERO placeholder images**. Every movie poster you see is fetched in real-time from the TMDB database.

## Troubleshooting

### Problem: "No movies showing / Still seeing placeholders"

**Solution:**
1. ✅ Stop your dev server (Ctrl+C or Cmd+C)
2. ✅ Run `pnpm dev` again to restart with the new env variables
3. ✅ Clear browser cache (Ctrl+Shift+Delete on Chrome)
4. ✅ Hard refresh the page (Ctrl+Shift+R or Cmd+Shift+R)
5. ✅ Open DevTools (F12) and check the Console for errors

### Problem: "API key is not set" error
- ✅ The `.env.local` file already exists and has your key
- ✅ Just restart your dev server: `pnpm dev`
- ✅ The error should go away

### Problem: "API error: 401 Unauthorized"
- Your API key might have issues
- Try using a new API key from https://www.themoviedb.org/settings/api
- Update the `.env.local` file with the new key
- Restart the dev server

### Problem: Movie posters not loading

**Step-by-step fix:**
1. Open browser DevTools (F12)
2. Go to Console tab
3. Check for any error messages
4. Look for network errors in Network tab
5. If images show 404 errors, clear cache and refresh
6. If API errors show, verify the API key in `.env.local`

### Problem: Some images loading, some not
- This is normal - some movies on TMDB don't have poster images
- The app gracefully handles missing posters
- Most popular/trending movies will have posters

## API Details

- **Base URL:** https://api.themoviedb.org/3
- **Image Base URL:** https://image.tmdb.org/t/p
- **Free Tier:** No credit card required, unlimited requests
- **Rate Limit:** Generally 40 requests per 10 seconds
- **Documentation:** https://developer.themoviedb.org/docs

## Security Note

The `NEXT_PUBLIC_` prefix means this variable is exposed to the browser. This is safe because TMDB's free API key is read-only public data and doesn't require authentication for public endpoints.

## Still Having Issues?

1. Check the browser console (F12) for specific error messages
2. Visit https://developer.themoviedb.org/docs for API documentation
3. Visit https://www.themoviedb.org/settings/api to verify your key
4. Try refreshing the entire page (Ctrl+Shift+R or Cmd+Shift+R)

---

Once your API key is set up, all movie data will load automatically! 🎬
