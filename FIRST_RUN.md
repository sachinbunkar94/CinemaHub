# First Run - Important! 🎬

## What Happened
You started the CinemaHub app! But you need to add an API key to see real movie posters.

## Don't Worry, It's Easy!

This will take **2 minutes** and requires no coding.

## Right Now

Open the app in your browser:
```
http://localhost:3000
```

You'll see a helpful message explaining what to do. Or follow the quick steps below.

## The 3-Step Setup

### 1. Get Your Free API Key
- Go to: **https://www.themoviedb.org/settings/api**
- Sign up (free, no credit card)
- Click "Generate" button
- Copy your API key

### 2. Create `.env.local` File
In your project root folder, create a new file named: `.env.local`

Add this line:
```
NEXT_PUBLIC_TMDB_API_KEY=paste_your_key_here
```

Replace `paste_your_key_here` with your actual API key from step 1.

### 3. Restart Dev Server
Stop your dev server and run it again:
```bash
# Stop: Press Ctrl+C
# Start: pnpm dev
```

## Check It Works
Refresh your browser - You should now see:
- Real movie posters
- Featured movie in banner
- All 4 carousels with movies
- Working search

## You're Done! 🎉

The app will automatically:
- Fetch trending movies
- Load movie posters
- Show ratings and reviews
- Allow searches
- Everything works!

## Files to Read

If you need more help:
1. **GET_STARTED.txt** - Visual quick start guide
2. **SETUP_QUICK.md** - 2-minute setup
3. **API_SETUP.md** - Detailed instructions
4. **API_FIX_SUMMARY.md** - Technical details

## Questions?

**Q: Do I need a credit card?**
A: No! TMDB API is completely free.

**Q: Is my API key secure?**
A: Yes, it's read-only and only accesses public movie data.

**Q: What if I mess up?**
A: Just generate a new API key and try again!

**Q: Can I use a different API?**
A: TMDB is free and has great data. We recommend it!

---

**Ready? Start with step 1 above!** 👆
