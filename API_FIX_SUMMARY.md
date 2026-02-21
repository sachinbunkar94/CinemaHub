# API Configuration Fixed! 🎬

## What Was Wrong
The app had a placeholder API key that couldn't fetch real movie data.

## What's Fixed
✅ **API now uses environment variables** - Uses `NEXT_PUBLIC_TMDB_API_KEY`  
✅ **Better error messages** - Clear instructions when API key is missing  
✅ **Error handling** - Graceful fallbacks when API fails  
✅ **Setup guides** - Multiple documentation files  
✅ **Verification script** - Check your setup with `pnpm verify`

## Files Created/Updated

### Documentation
- **`SETUP_QUICK.md`** - 2-minute quick start (start here!)
- **`API_SETUP.md`** - Detailed setup instructions
- **`.env.example`** - Template for environment variables

### Code Fixes
- **`lib/tmdb.ts`** - Now uses environment variable + error handling
- **`components/hero-banner.tsx`** - Shows friendly error messages
- **`components/movie-carousel.tsx`** - Error display for failed loads

### Tools
- **`scripts/verify-setup.js`** - Verify your API key setup
- **`package.json`** - Added `pnpm verify` command

## How to Get Movie Posters Working

### Step 1: Get Free API Key
```
👉 https://www.themoviedb.org/settings/api
```

### Step 2: Add to Project
Create `.env.local` in project root:
```
NEXT_PUBLIC_TMDB_API_KEY=your_key_here
```

### Step 3: Restart Dev Server
```bash
pnpm dev
```

### Step 4: Verify
Open http://localhost:3000 - You should see real movie posters!

Or run:
```bash
pnpm verify
```

## What Happens Now

### With API Key ✅
- Movie posters load in all carousels
- Hero banner shows featured movie with backdrop image
- Search returns real results
- Movie details page shows ratings and reviews
- Quiz, watchlist, and all features work

### Without API Key ❌
- Friendly error message appears
- Direct link to get API key
- Clear instructions on setup
- No broken images or console errors

## Technical Details

**Environment Variable:** `NEXT_PUBLIC_TMDB_API_KEY`
- Prefix `NEXT_PUBLIC_` makes it available to browser (safe for read-only API)
- Used in all API calls to authenticate requests
- Can be added locally (.env.local) or in Vercel dashboard

**API Source:** The Movie Database (TMDB)
- Free tier, no credit card required
- Unlimited requests for personal projects
- Official movie data

## Deployment

### Local Development
```bash
1. Create .env.local with your API key
2. Run: pnpm dev
3. Open: http://localhost:3000
```

### Deploy to Vercel
```bash
1. Push your code to GitHub
2. Connect to Vercel project
3. Add NEXT_PUBLIC_TMDB_API_KEY in Environment Variables
4. Deploy!
```

### Deploy Elsewhere
Add `NEXT_PUBLIC_TMDB_API_KEY` environment variable to:
- Netlify: Settings → Environment variables
- Railway: Variables section
- Render: Environment section
- Docker: ENV instruction
- Any hosting platform

## Testing

Check if setup is working:
```bash
pnpm verify
```

This script checks:
- If `.env.local` exists
- If API key is configured
- If key looks valid

## Questions?

1. **"Where do I get the API key?"** → https://www.themoviedb.org/settings/api
2. **"How long does it take?"** → 2 minutes!
3. **"Do I need a credit card?"** → No, completely free
4. **"Can I share the API key?"** → It's read-only, but best to keep it private
5. **"What if the key doesn't work?"** → Generate a new one from TMDB settings

## Security Note

The `NEXT_PUBLIC_` prefix means the API key is exposed to the browser. This is safe because:
- TMDB API key is read-only (can't modify data)
- Limited to public movie information
- No authentication required for endpoints we use
- Rate limiting prevents abuse

---

**Everything is set up! Just add your API key and you're ready to go!** 🚀
