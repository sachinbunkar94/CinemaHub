'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  getTrendingMovies,
  getTopRatedMovies,
  getPopularMovies,
  getUpcomingMovies,
  getImageUrl,
  Movie,
} from '@/lib/tmdb';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface MovieCarouselProps {
  title: string;
  endpoint: 'trending' | 'top_rated' | 'popular' | 'upcoming';
}

export function MovieCarousel({ title, endpoint }: MovieCarouselProps) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadMovies() {
      try {
        let data: Movie[] = [];
        switch (endpoint) {
          case 'trending':
            data = await getTrendingMovies('week');
            break;
          case 'top_rated':
            data = await getTopRatedMovies();
            break;
          case 'popular':
            data = await getPopularMovies();
            break;
          case 'upcoming':
            data = await getUpcomingMovies();
            break;
        }
        setMovies(data);
        setError(null);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.error(`[v0] Failed to load ${endpoint} movies:`, error);
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, [endpoint]);

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = 400;
    const currentScroll = container.scrollLeft;
    const targetScroll =
      direction === 'left' ? currentScroll - scrollAmount : currentScroll + scrollAmount;

    container.scrollTo({
      left: targetScroll,
      behavior: 'smooth',
    });
  };

  if (error) {
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        <div className="bg-card border border-primary rounded-lg p-4 text-center text-muted-foreground">
          <p className="text-sm">Unable to load {title.toLowerCase()}. Please check your API key configuration.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        <div className="flex gap-4 overflow-x-auto">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex-shrink-0 w-40 h-60 bg-card rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-foreground">{title}</h2>

      <div className="relative group">
        {/* Left Scroll Button */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/50 hover:bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-all"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>

        {/* Carousel Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth-custom pb-2"
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        {/* Right Scroll Button */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/50 hover:bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-all"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
}

function MovieCard({ movie }: { movie: Movie }) {
  const [hovered, setHovered] = useState(false);
  const posterUrl = getImageUrl(movie.poster_path, 'w500');

  return (
    <Link href={`/movie/${movie.id}`}>
      <div
        className="flex-shrink-0 w-40 group cursor-pointer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-card mb-2">
          <img
            src={posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />

          {/* Hover Overlay */}
          {hovered && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center scale-in">
              <div className="text-center space-y-2">
                <p className="text-lg font-bold text-white">View Details</p>
                <p className="text-sm text-secondary">⭐ {movie.vote_average.toFixed(1)}</p>
              </div>
            </div>
          )}
        </div>

        <p className="font-semibold text-sm line-clamp-2 text-foreground group-hover:text-primary transition-colors">
          {movie.title}
        </p>
        <p className="text-xs text-muted-foreground">{movie.release_date?.split('-')[0]}</p>
      </div>
    </Link>
  );
}
