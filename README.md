# 🎬 CinemaHub - Movie Discovery App

A modern, dark-themed cinema app built with Next.js 16, React, and TypeScript. Discover, explore, and manage your favorite movies with an intuitive interface and powerful features.

## ✨ Features

### Core Features
- **🎬 Movie Discovery** - Browse trending, top-rated, popular, and upcoming movies
- **🔍 Advanced Search** - Search movies with autocomplete and real-time results
- **🎯 Smart Filters** - Filter by genre, release year, rating, and sort by popularity, rating, or release date
- **📺 Movie Details** - Comprehensive information including cast, crew, budget, box office, and reviews
- **⭐ Popcorn Meter** - Visual rating system with quality indicators (Excellent, Good, Decent, Poor)
- **🍿 Movie Quizzes** - Interactive trivia questions to test your knowledge about movies
- **🎥 Trailer Videos** - Watch official trailers directly from the app
- **📍 Platform Availability** - See where movies are available (Netflix, Prime Video, Disney+, etc.)
- **📝 User Reviews** - Read community reviews and critic ratings
- **📚 Watchlist** - Save your favorite movies for later (no login required)
- **🎪 Recommendations** - Get similar movie suggestions based on your selection
- **🎨 Dark Cinema Theme** - Professional dark design with red/gold accents inspired by classic cinema

### Technical Highlights
- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Smooth Animations** - Scroll animations, transitions, and hover effects
- **Modern UI** - Built with shadcn/ui components and Tailwind CSS
- **LocalStorage Persistence** - Watchlist saves locally without server/auth
- **Free API** - Uses The Movie Database (TMDb) free API

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or pnpm

### Installation

1. Clone the repository or download the code
2. Install dependencies:
```bash
pnpm install
# or
npm install
```

3. Run the development server:
```bash
pnpm dev
# or
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
├── app/
│   ├── page.tsx                 # Home/Landing page
│   ├── layout.tsx               # Root layout with metadata
│   ├── globals.css              # Global styles and animations
│   └── movie/[id]/
│       ├── page.tsx             # Movie details page
│       └── layout.tsx           # Movie layout
├── components/
│   ├── navigation.tsx           # Header navigation
│   ├── hero-banner.tsx          # Featured movie hero section
│   ├── movie-carousel.tsx       # Horizontal movie carousel
│   ├── search-modal.tsx         # Search with filters
│   ├── watchlist.tsx            # Watchlist sidebar
│   ├── movie-quiz.tsx           # Interactive movie quiz
│   └── platform-availability.tsx # Streaming platform links
├── lib/
│   └── tmdb.ts                  # TheMovieDatabase API utilities
└── public/                      # Static assets
```

## 🎨 Design System

### Color Scheme
- **Primary**: #E50914 (Netflix Red)
- **Secondary**: #FFB81C (Gold)
- **Background**: #0F0F0F (Deep Dark)
- **Card**: #1A1A1A (Dark)
- **Border**: #2A2A2A (Dark Gray)
- **Text**: #FFFFFF (White)

### Typography
- **Font**: Geist (sans-serif)
- **Headings**: Bold weights (600-900)
- **Body**: Regular weight (400)

### Animations
- Fade In: Smooth opacity transition
- Slide Up: Enter from bottom with opacity
- Slide Left: Enter from left with opacity
- Scale In: Scale from 0.95 to 1

## 🔗 API Integration

The app uses **The Movie Database (TMDb) API** for all movie data:
- Free public API (no authentication required)
- Endpoints used:
  - Trending movies
  - Top rated movies
  - Popular movies
  - Upcoming releases
  - Movie details
  - Trailers/videos
  - Reviews
  - Similar movies
  - Genres

## 💾 Data Persistence

### Watchlist
- Stored in browser's localStorage
- No server/database required
- No user authentication needed
- Persists across browser sessions

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 📱 Mobile Responsive

- Mobile-first design approach
- Optimized layouts for:
  - Mobile (< 640px)
  - Tablet (640px - 1024px)
  - Desktop (> 1024px)

## 🚦 Performance

- Next.js 16 with optimizations
- Lazy loading for images
- Debounced search
- Smooth scroll behavior
- Minimal bundle size

## 🛠️ Technologies Used

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **API**: The Movie Database (TMDb)
- **Runtime**: React 19

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📞 Support

If you encounter any issues:
1. Check the browser console for error messages
2. Verify your internet connection
3. Clear browser cache and try again
4. Check if the TMDb API is accessible

## 🎬 Future Enhancements

Potential features for future updates:
- User authentication and profiles
- Personal ratings and reviews
- Movie lists/collections
- Social sharing features
- Dark/Light theme toggle
- Multiple language support
- Advanced recommendation algorithm

## 🙏 Acknowledgments

- **The Movie Database (TMDb)** - For providing the free API
- **shadcn/ui** - For beautiful UI components
- **Vercel** - For Next.js and deployment platform

---

**Enjoy exploring movies! 🍿🎬**
