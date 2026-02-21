'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, Trash2, BookmarkIcon } from 'lucide-react';
import { getImageUrl } from '@/lib/tmdb';

interface WatchlistMovie {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date: string;
  addedAt: number;
}

interface WatchlistProps {
  open: boolean;
  onClose: () => void;
}

export function Watchlist({ open, onClose }: WatchlistProps) {
  const [movies, setMovies] = useState<WatchlistMovie[]>([]);

  // Load from localStorage
  useEffect(() => {
    if (open) {
      const stored = localStorage.getItem('watchlist');
      if (stored) {
        try {
          setMovies(JSON.parse(stored));
        } catch (error) {
          console.error('Failed to parse watchlist:', error);
        }
      }
    }
  }, [open]);

  const removeMovie = (movieId: number) => {
    const updated = movies.filter((m) => m.id !== movieId);
    setMovies(updated);
    localStorage.setItem('watchlist', JSON.stringify(updated));
  };

  const clearAll = () => {
    setMovies([]);
    localStorage.removeItem('watchlist');
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-end">
      <div className="w-full max-w-md bg-card h-full flex flex-col shadow-2xl fade-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-2">
            <BookmarkIcon className="w-5 h-5 text-secondary" />
            <h2 className="text-xl font-bold">Watchlist ({movies.length})</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {movies.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-center p-6">
            <div>
              <BookmarkIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">Your watchlist is empty</p>
              <p className="text-sm text-muted-foreground mt-2">
                Save movies to watch them later
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {movies.map((movie) => (
                <WatchlistCard
                  key={movie.id}
                  movie={movie}
                  onRemove={() => removeMovie(movie.id)}
                />
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-border p-4 space-y-3">
              <button
                onClick={clearAll}
                className="w-full px-4 py-2 bg-destructive/10 hover:bg-destructive/20 text-destructive rounded-lg transition-colors font-medium text-sm"
              >
                Clear All
              </button>
            </div>
          </>
        )}
      </div>

      {/* Click outside to close */}
      <div className="flex-1" onClick={onClose} />
    </div>
  );
}

function WatchlistCard({ movie, onRemove }: { movie: WatchlistMovie; onRemove: () => void }) {
  const posterUrl = getImageUrl(movie.poster_path, 'w200');
  const addedDate = new Date(movie.addedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="p-3 bg-background rounded-lg hover:bg-muted transition-colors group">
      <div className="flex gap-3 mb-2">
        <Link href={`/movie/${movie.id}`} className="flex-shrink-0">
          <div className="w-12 h-16 rounded overflow-hidden bg-card">
            <img
              src={posterUrl}
              alt={movie.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform"
            />
          </div>
        </Link>

        <div className="flex-1 min-w-0">
          <Link href={`/movie/${movie.id}`}>
            <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {movie.title}
            </h3>
          </Link>
          <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
            <span>⭐ {movie.vote_average.toFixed(1)}</span>
            <span>{movie.release_date?.split('-')[0]}</span>
          </div>
          <p className="text-xs text-muted-foreground/70 mt-1">Added {addedDate}</p>
        </div>

        <button
          onClick={onRemove}
          className="flex-shrink-0 p-1.5 hover:bg-destructive/10 rounded transition-colors text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
