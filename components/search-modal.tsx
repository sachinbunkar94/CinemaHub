'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { searchMovies, getImageUrl, Movie, getGenres } from '@/lib/tmdb';
import { X, Search, Loader2 } from 'lucide-react';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [genres, setGenres] = useState<Record<number, string>>({});
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'rating' | 'date' | 'popularity'>('popularity');
  const searchTimeoutRef = useRef<NodeJS.Timeout>();

  // Load genres
  useEffect(() => {
    async function loadGenres() {
      try {
        const genreList = await getGenres();
        const genreMap = genreList.reduce(
          (acc, g) => {
            acc[g.id] = g.name;
            return acc;
          },
          {} as Record<number, string>
        );
        setGenres(genreMap);
      } catch (error) {
        console.error('Failed to load genres:', error);
      }
    }
    loadGenres();
  }, []);

  // Search with debounce
  const performSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      const searchResults = await searchMovies(searchQuery);
      let filtered = searchResults;

      // Filter by genre if selected
      if (selectedGenre) {
        filtered = filtered.filter((m) => m.genre_ids.includes(selectedGenre));
      }

      // Sort results
      filtered.sort((a, b) => {
        switch (sortBy) {
          case 'rating':
            return b.vote_average - a.vote_average;
          case 'date':
            return new Date(b.release_date).getTime() - new Date(a.release_date).getTime();
          case 'popularity':
          default:
            return b.popularity - a.popularity;
        }
      });

      setResults(filtered);
    } catch (error) {
      console.error('Search failed:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [selectedGenre, sortBy]);

  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      performSearch(query);
    }, 300);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [query, performSearch]);

  if (!open) return null;

  const genreOptions = Object.entries(genres).map(([id, name]) => ({
    id: parseInt(id),
    name,
  }));

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center p-4">
      <div className="w-full max-w-2xl bg-card rounded-lg shadow-2xl mt-20 max-h-[80vh] flex flex-col fade-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold">Search Movies</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters */}
        <div className="px-6 pt-6 pb-4 border-b border-border space-y-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search for movies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                Genre
              </label>
              <select
                value={selectedGenre || ''}
                onChange={(e) => setSelectedGenre(e.target.value ? parseInt(e.target.value) : null)}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All Genres</option>
                {genreOptions.map((genre) => (
                  <option key={genre.id} value={genre.id}>
                    {genre.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'rating' | 'date' | 'popularity')}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="popularity">Popularity</option>
                <option value="rating">Rating</option>
                <option value="date">Release Date</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
          )}

          {!loading && results.length === 0 && query && (
            <div className="text-center py-12 text-muted-foreground">
              <p className="text-lg">No movies found for "{query}"</p>
              <p className="text-sm mt-2">Try searching with different keywords</p>
            </div>
          )}

          {!loading && results.length === 0 && !query && (
            <div className="text-center py-12 text-muted-foreground">
              <p className="text-lg">Start typing to search for movies</p>
            </div>
          )}

          {results.map((movie) => (
            <SearchResultCard key={movie.id} movie={movie} onClose={onClose} />
          ))}
        </div>
      </div>
    </div>
  );
}

function SearchResultCard({ movie, onClose }: { movie: Movie; onClose: () => void }) {
  const posterUrl = getImageUrl(movie.poster_path, 'w200');

  return (
    <Link href={`/movie/${movie.id}`} onClick={onClose}>
      <div className="flex gap-4 p-4 bg-background rounded-lg hover:bg-muted transition-colors cursor-pointer group">
        <div className="flex-shrink-0 w-16 h-24 rounded-lg overflow-hidden bg-card">
          <img
            src={posterUrl}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
          />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {movie.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-2">
            {movie.release_date?.split('-')[0]}
          </p>
          <p className="text-xs text-muted-foreground line-clamp-2">{movie.overview}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-sm font-medium">⭐ {movie.vote_average.toFixed(1)}</span>
            <span className="text-xs text-muted-foreground">({movie.vote_count} votes)</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
