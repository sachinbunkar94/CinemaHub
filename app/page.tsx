'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Navigation } from '@/components/navigation';
import { HeroBanner } from '@/components/hero-banner';
import { MovieCarousel } from '@/components/movie-carousel';
import { SearchModal } from '@/components/search-modal';
import { Watchlist } from '@/components/watchlist';
import { Sparkles, Filter, Film, Popcorn, Zap, Award } from 'lucide-react';

export default function Home() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [watchlistOpen, setWatchlistOpen] = useState(false);

  return (
    <main className="min-h-screen bg-background">
      <Navigation onSearchClick={() => setSearchOpen(true)} onWatchlistClick={() => setWatchlistOpen(true)} />
      
      <HeroBanner />

      <div className="space-y-16 px-4 py-12 md:px-8">
        {/* Features Overview */}
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-pretty">Discover, Explore & Enjoy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-card rounded-lg p-6 border border-border hover:border-primary transition-colors group">
              <Sparkles className="w-8 h-8 text-secondary mb-3 group-hover:text-primary transition-colors" />
              <h3 className="font-semibold mb-2">Trending Movies</h3>
              <p className="text-sm text-muted-foreground">
                Stay updated with the latest trending movies updated daily
              </p>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border hover:border-primary transition-colors group">
              <Filter className="w-8 h-8 text-secondary mb-3 group-hover:text-primary transition-colors" />
              <h3 className="font-semibold mb-2">Smart Search & Filters</h3>
              <p className="text-sm text-muted-foreground">
                Advanced search with genre, rating, and release date filters
              </p>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border hover:border-primary transition-colors group">
              <Popcorn className="w-8 h-8 text-secondary mb-3 group-hover:text-primary transition-colors" />
              <h3 className="font-semibold mb-2">Popcorn Meter</h3>
              <p className="text-sm text-muted-foreground">
                Visual rating system showing movie quality at a glance
              </p>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border hover:border-primary transition-colors group">
              <Film className="w-8 h-8 text-secondary mb-3 group-hover:text-primary transition-colors" />
              <h3 className="font-semibold mb-2">Movie Details</h3>
              <p className="text-sm text-muted-foreground">
                Comprehensive info: cast, crew, budget, box office & reviews
              </p>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border hover:border-primary transition-colors group">
              <Zap className="w-8 h-8 text-secondary mb-3 group-hover:text-primary transition-colors" />
              <h3 className="font-semibold mb-2">Movie Quiz</h3>
              <p className="text-sm text-muted-foreground">
                Test your knowledge with interactive movie trivia questions
              </p>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border hover:border-primary transition-colors group">
              <Award className="w-8 h-8 text-secondary mb-3 group-hover:text-primary transition-colors" />
              <h3 className="font-semibold mb-2">Watchlist</h3>
              <p className="text-sm text-muted-foreground">
                Save your favorite movies to watch later (no login needed)
              </p>
            </div>
          </div>
        </div>

        <MovieCarousel title="Trending Now" endpoint="trending" />
        <MovieCarousel title="Top Rated" endpoint="top_rated" />
        <MovieCarousel title="Popular Movies" endpoint="popular" />
        <MovieCarousel title="Upcoming Releases" endpoint="upcoming" />

        {/* Call to Action */}
        <div className="max-w-4xl mx-auto bg-gradient-primary rounded-lg p-8 text-center text-white space-y-4">
          <h2 className="text-3xl font-bold">Ready to Explore?</h2>
          <p className="text-lg opacity-90">
            Start searching for your favorite movies and build your personal watchlist
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => setSearchOpen(true)}
              className="px-6 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Search Now
            </button>
            <button
              onClick={() => setWatchlistOpen(true)}
              className="px-6 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              View Watchlist
            </button>
          </div>
        </div>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <Watchlist open={watchlistOpen} onClose={() => setWatchlistOpen(false)} />
    </main>
  );
}
