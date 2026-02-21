# 🚀 CinemaHub - Quick Start Guide

## Installation & Setup

### 1. Install Dependencies
```bash
pnpm install
# or
npm install
```

### 2. Run Development Server
```bash
pnpm dev
# or
npm run dev
```

### 3. Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🎬 How to Use CinemaHub

### Home Page
1. **Explore Featured Movie** - See the hero banner with a trending movie
2. **Browse Carousels** - Scroll through Trending, Top Rated, Popular, and Upcoming movies
3. **View Features** - Check out what CinemaHub can do

### Searching for Movies
1. Click the **Search** button in the navigation
2. Type a movie name or title
3. **Filter by Genre** - Select a genre from the dropdown
4. **Sort Results** - Choose by popularity, rating, or release date
5. Click a movie to see details

### Movie Details Page
1. **Watch Trailer** - Click "Watch Trailer" button
2. **Save to Watchlist** - Click the bookmark icon
3. **Share Movie** - Click share button to copy link
4. **Take Quiz** - Click "Test Your Knowledge" for fun trivia
5. **Read Reviews** - Scroll to see user reviews
6. **Find Where to Watch** - See streaming platform options
7. **Similar Movies** - Check recommendations

### Managing Your Watchlist
1. Click the **Watchlist** icon in navigation
2. View all saved movies
3. Remove movies by clicking the trash icon
4. Clear all movies with "Clear All" button

---

## ⚡ Key Features

| Feature | How to Use |
|---------|-----------|
| 🔍 Search | Click search icon, type movie name |
| 🎯 Filters | Search modal has genre & sort filters |
| 🍿 Popcorn Meter | Visual rating on movie details page |
| 🎬 Trailers | "Watch Trailer" button on movie page |
| 📚 Watchlist | Bookmark icon saves movies locally |
| 🎯 Quiz | "Test Your Knowledge" on movie page |
| ⭐ Reviews | Scroll down on movie page |
| 📺 Platforms | Where to watch section on movie page |
| 🎪 Similar Movies | "More Like This" at bottom of page |

---

## 🎨 Navigation Guide

### Main Header
- **CinemaHub Logo** - Click to go home
- **Search Icon** - Open search with filters
- **Bookmark Icon** - View your watchlist
- **Menu Icon** (mobile) - Toggle navigation menu

### Home Page Navigation
1. **Trending Now** - Recently trending movies
2. **Top Rated** - Highest rated movies of all time
3. **Popular Movies** - Most viewed right now
4. **Upcoming Releases** - Movies coming soon

### Movie Page
- **Back Arrow** - Return to previous page
- **Learn More** - Scroll down for full details
- **Action Buttons** - Watch, Save, Share

---

## 💾 Data Storage

### Watchlist
- **Stored In** - Your browser's localStorage
- **Synced** - Between all tabs in same browser
- **Persistent** - Stays even after closing the app
- **Private** - Never sent to server

### Clear Watchlist
```javascript
// In browser console:
localStorage.removeItem('watchlist')
```

---

## 🌐 Available Sections

### Featured Section (Hero Banner)
- Shows daily trending movie
- Large backdrop image
- Quick info: Rating, Year
- Action buttons

### Movie Carousels
Each carousel has:
- Smooth horizontal scrolling
- Arrow buttons to scroll left/right
- Movie poster cards
- Rating display on hover

### Search Modal
- Real-time search results
- Genre filter dropdown
- Sort options (popularity/rating/date)
- Detailed result cards with overview

### Watchlist Sidebar
- All saved movies
- Quick rating view
- Remove individual movies
- Clear all option

---

## 🎯 Tips & Tricks

### Search Tips
- Search by **movie title** - "The Matrix"
- Search by **actor name** - "Tom Cruise"
- Search by **year** - "2024"
- Use **genre filter** to narrow results
- **Sort by rating** to find best movies

### Movie Details Tips
- Click **poster image** to view larger
- Click **genre tags** for similar movies
- **Share button** copies link to clipboard
- **Quiz** has 5 questions with instant feedback
- Check **platform availability** to watch now

### Watchlist Tips
- Save movies for **later viewing**
- Movies appear **instantly** after saving
- View **date added** in watchlist
- Movies stay saved **even after closing**

---

## 🐛 Troubleshooting

### Movies Not Loading
- Check your internet connection
- Refresh the page (F5 or Cmd+R)
- Try searching with different keywords
- Clear browser cache

### Watchlist Not Saving
- Enable cookies/localStorage in browser
- Check if localStorage is not full
- Try clearing some data from other sites
- Restart browser

### Search Not Working
- Make sure you have internet connection
- Wait a moment for results to load
- Try simpler search terms
- Check browser console for errors (F12)

### Trailers Not Playing
- Click "Watch Trailer" button
- YouTube will open in new tab
- Check if YouTube is accessible in your region
- Try different movie for comparison

---

## 📱 Mobile Usage

### Responsive Design
- **Mobile** - Optimized for small screens
- **Tablet** - Medium layout
- **Desktop** - Full feature display

### Mobile Navigation
- **Search** - Icon in header
- **Watchlist** - Icon in header
- **Menu** - Hamburger icon for more options
- **Carousels** - Swipe or use arrow buttons

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Esc` | Close modals (search/watchlist) |
| `F5` | Refresh page |
| `F12` | Open developer console |
| `Ctrl+F` | Browser find (search on page) |

---

## 🎬 Next Steps

1. **Explore Home** - Check out featured movies
2. **Try Search** - Find your favorite movies
3. **Save Watchlist** - Build your collection
4. **View Details** - Discover full information
5. **Take Quiz** - Test your movie knowledge
6. **Share Movies** - Tell friends about finds

---

## 📞 Need Help?

- **Browser Console** - Check F12 for error messages
- **Refresh Page** - Often fixes temporary issues
- **Clear Cache** - Ctrl+Shift+Del (Windows) or Cmd+Shift+Del (Mac)
- **Check Internet** - Ensure connected to network

---

## 🎉 Enjoy CinemaHub!

Start discovering amazing movies today! 🍿🎬

**Happy watching!**
