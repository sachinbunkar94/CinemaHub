'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, BookmarkIcon, Menu, X } from 'lucide-react';

interface NavigationProps {
  onSearchClick: () => void;
  onWatchlistClick: () => void;
}

export function Navigation({ onSearchClick, onWatchlistClick }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded bg-primary flex items-center justify-center group-hover:glow-primary transition-all">
              <span className="text-primary-foreground font-bold text-lg">🎬</span>
            </div>
            <span className="font-bold text-xl hidden sm:inline text-primary">CinemaHub</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={onSearchClick}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card hover:bg-muted transition-colors group"
            >
              <Search className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">Search Movies</span>
            </button>

            <button
              onClick={onWatchlistClick}
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-card transition-colors group"
            >
              <BookmarkIcon className="w-4 h-4 text-muted-foreground group-hover:text-secondary transition-colors" />
              <span className="text-sm hidden sm:inline text-muted-foreground group-hover:text-foreground transition-colors">Watchlist</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={onSearchClick}
              className="p-2 hover:bg-card rounded-lg transition-colors"
            >
              <Search className="w-5 h-5 text-primary" />
            </button>
            <button
              onClick={onWatchlistClick}
              className="p-2 hover:bg-card rounded-lg transition-colors"
            >
              <BookmarkIcon className="w-5 h-5 text-secondary" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:bg-card rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-2 fade-in">
            <button
              onClick={() => {
                onSearchClick();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2 hover:bg-card rounded-lg transition-colors"
            >
              Search Movies
            </button>
            <button
              onClick={() => {
                onWatchlistClick();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2 hover:bg-card rounded-lg transition-colors"
            >
              Watchlist
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
