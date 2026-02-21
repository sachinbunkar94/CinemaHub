'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getTrendingMovies, getImageUrl, Movie } from '@/lib/tmdb';
import { Play, Info, AlertCircle, ExternalLink } from 'lucide-react';

export function HeroBanner() {
  const [featuredMovie, setFeaturedMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadFeaturedMovie() {
      try {
        const movies = await getTrendingMovies('day');
        const movieWithBackdrop = movies.find((m) => m.backdrop_path) || movies[0];
        setFeaturedMovie(movieWithBackdrop);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.error('[v0] Failed to load featured movie:', error);
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    }

    loadFeaturedMovie();
  }, []);

  if (error) {
    return (
      <div className="w-full rounded-lg mx-4 mt-4 bg-card border-2 border-primary p-8 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-primary mx-auto" />
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-foreground">API Key Required</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {error.includes('API key') ? error : 'Unable to load movies. Make sure your TMDB API key is configured.'}
          </p>
        </div>
        <a
          href="https://www.themoviedb.org/settings/api"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold transition-colors"
        >
          Get API Key <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  if (loading || !featuredMovie) {
    return (
      <div className="w-full h-96 bg-gradient-to-r from-card to-background rounded-lg mx-4 mt-4 animate-pulse" />
    );
  }

  const backdropUrl = getImageUrl(featuredMovie.backdrop_path, 'original');

  return (
    <div
      className="relative w-full h-96 md:h-[500px] overflow-hidden rounded-lg mx-4 mt-4"
      style={{
        backgroundImage: `url(${backdropUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

      {/* Parallax Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 gap-4 fade-in">
        <div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 text-pretty leading-tight">
            {featuredMovie.title}
          </h1>
          <p className="text-sm text-secondary font-medium">Featured Movie</p>
        </div>

        <p className="text-gray-200 text-sm md:text-base max-w-2xl line-clamp-3">
          {featuredMovie.overview}
        </p>

        <div className="flex gap-4 pt-4">
          <Link
            href={`/movie/${featuredMovie.id}`}
            className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-all hover:glow-primary"
          >
            <Info className="w-4 h-4" />
            <span>Learn More</span>
          </Link>
          <a
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(featuredMovie.title + ' trailer')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-lg font-semibold backdrop-blur transition-all"
          >
            <Play className="w-4 h-4" />
            <span>Watch Trailer</span>
          </a>
        </div>

        <div className="flex gap-6 text-sm text-gray-300 pt-2">
          <div>⭐ {featuredMovie.vote_average.toFixed(1)}/10</div>
          <div>📅 {featuredMovie.release_date?.split('-')[0]}</div>
        </div>
      </div>
    </div>
  );
}
