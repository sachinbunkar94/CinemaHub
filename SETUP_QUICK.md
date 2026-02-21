# ⚡ Quick Setup (2 Minutes)

## The Problem
Your cinema app needs a **free API key** from TMDB to show real movie posters and data.

## The Solution - 3 Steps

### 1️⃣ Get Your Free API Key
👉 Visit: https://www.themoviedb.org/settings/api
- Click "Generate" button
- Copy your API key

### 2️⃣ Add to Your Project
Create a file called `.env.local` in the project root folder with:

```
NEXT_PUBLIC_TMDB_API_KEY=paste_your_key_here
```

**Replace `paste_your_key_here` with your actual API key from step 1**

### 3️⃣ Restart & Done!
```bash
# Stop the dev server (Ctrl+C)
# Then restart:
pnpm dev
```

## ✅ Verify It Works
- Run: `pnpm verify`
- Open http://localhost:3000
- You should see real movie posters and data!

## 🚀 Still Nothing? Try This
1. **Restart your dev server** - This is usually the fix!
   - Press Ctrl+C to stop
   - Run `pnpm dev` again
2. **Refresh your browser** (Ctrl+Shift+R or Cmd+Shift+R)
3. **Check browser console** (F12) for error messages
4. **Double-check your API key** - Make sure it's copied correctly

## 📚 More Help
- See `API_SETUP.md` for detailed instructions
- See `README.md` for full documentation
- Visit https://developer.themoviedb.org/docs for API docs

---

**That's it! Once API key is set, everything works automatically.** 🎬
