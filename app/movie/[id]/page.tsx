'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  getMovieDetails,
  getMovieVideos,
  getMovieReviews,
  getSimilarMovies,
  getImageUrl,
  formatRuntime,
  getPopcornMeter,
  Movie,
  MovieDetail,
  MovieVideo,
} from '@/lib/tmdb';
import { ChevronLeft, Play, BookmarkIcon, Share2, Calendar, Clock, DollarSign, Badge } from 'lucide-react';
import { MovieCarousel } from '@/components/movie-carousel';
import { MovieQuiz } from '@/components/movie-quiz';
import { PlatformAvailability } from '@/components/platform-availability';

export default function MovieDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const movieId = parseInt(params.id as string);

  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [videos, setVideos] = useState<MovieVideo[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);

  // Load movie details
  useEffect(() => {
    async function loadMovieData() {
      try {
        const [movieData, videosData, reviewsData] = await Promise.all([
          getMovieDetails(movieId),
          getMovieVideos(movieId),
          getMovieReviews(movieId),
        ]);

        setMovie(movieData);
        setVideos(videosData);
        setReviews(reviewsData);

        // Check if in watchlist
        const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
        setInWatchlist(watchlist.some((m: any) => m.id === movieId));
      } catch (error) {
        console.error('Failed to load movie details:', error);
      } finally {
        setLoading(false);
      }
    }

    loadMovieData();
  }, [movieId]);

  const toggleWatchlist = () => {
    const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');

    if (inWatchlist) {
      const updated = watchlist.filter((m: any) => m.id !== movieId);
      localStorage.setItem('watchlist', JSON.stringify(updated));
    } else {
      if (movie) {
        watchlist.push({
          id: movie.id,
          title: movie.title,
          poster_path: movie.poster_path,
          vote_average: movie.vote_average,
          release_date: movie.release_date,
          addedAt: Date.now(),
        });
        localStorage.setItem('watchlist', JSON.stringify(watchlist));
      }
    }
    setInWatchlist(!inWatchlist);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="h-96 bg-card animate-pulse" />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-bold mb-4">Movie not found</p>
          <Link href="/" className="text-primary hover:text-primary/90">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const backdropUrl = getImageUrl(movie.backdrop_path, 'original');
  const posterUrl = getImageUrl(movie.poster_path, 'w500');
  const trailerVideo = videos.find(
    (v) => v.type === 'Trailer' && v.official && v.site === 'YouTube'
  );
  const popcornMeter = getPopcornMeter(movie.vote_average);

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-card rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold line-clamp-1">{movie.title}</h1>
        </div>
      </div>

      {/* Hero Section */}
      <div
        className="relative w-full h-96 md:h-[500px] overflow-hidden"
        style={{
          backgroundImage: `url(${backdropUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-40 pb-12 z-20">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="flex-shrink-0">
            <div className="w-48 h-72 rounded-lg overflow-hidden shadow-2xl glow-primary-lg">
              <img src={posterUrl} alt={movie.title} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 pt-8 text-white space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2 text-pretty">{movie.title}</h1>
              {movie.tagline && <p className="text-lg text-secondary italic">{movie.tagline}</p>}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-black/40 backdrop-blur p-3 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Rating</p>
                <p className="text-xl font-bold">⭐ {movie.vote_average.toFixed(1)}</p>
              </div>
              <div className="bg-black/40 backdrop-blur p-3 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Release</p>
                <p className="text-sm font-bold">{movie.release_date?.split('-')[0]}</p>
              </div>
              <div className="bg-black/40 backdrop-blur p-3 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Runtime</p>
                <p className="text-sm font-bold">{formatRuntime(movie.runtime)}</p>
              </div>
              <div className="bg-black/40 backdrop-blur p-3 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Votes</p>
                <p className="text-sm font-bold">{(movie.vote_count / 1000).toFixed(1)}K</p>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Overview</h3>
              <p className="text-gray-300 leading-relaxed text-pretty">{movie.overview}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-4">
              {trailerVideo && (
                <a
                  href={`https://www.youtube.com/watch?v=${trailerVideo.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold transition-all hover:glow-primary"
                >
                  <Play className="w-4 h-4" />
                  Watch Trailer
                </a>
              )}

              <button
                onClick={toggleWatchlist}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                  inWatchlist
                    ? 'bg-secondary text-black hover:bg-secondary/90'
                    : 'bg-black/40 text-white hover:bg-black/60 border border-white/20'
                }`}
              >
                <BookmarkIcon className="w-4 h-4" />
                {inWatchlist ? 'Saved' : 'Watchlist'}
              </button>

              <button
                onClick={() => {
                  navigator.share({
                    title: movie.title,
                    text: `Check out ${movie.title} on CinemaHub!`,
                    url: window.location.href,
                  }).catch(() => {
                    navigator.clipboard.writeText(window.location.href);
                  });
                }}
                className="flex items-center gap-2 px-6 py-3 bg-black/40 hover:bg-black/60 text-white rounded-lg font-semibold transition-all border border-white/20"
              >
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Popcorn Meter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-card rounded-lg p-6 border border-border">
            <h3 className="text-lg font-semibold mb-4">Popcorn Meter</h3>
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold" style={{ backgroundColor: popcornMeter.color }}>
                🍿
              </div>
              <div>
                <p className="text-2xl font-bold">{popcornMeter.percentage}%</p>
                <p className="text-lg text-muted-foreground">{popcornMeter.label}</p>
                <p className="text-sm text-muted-foreground mt-2">{movie.vote_count} votes</p>
              </div>
            </div>
          </div>
          
          <PlatformAvailability movieTitle={movie.title} />
        </div>
      </div>

      {/* Details Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Genres */}
            {movie.genres.length > 0 && (
              <div className="bg-card rounded-lg p-6 border border-border">
                <h3 className="text-lg font-semibold mb-4">Genres</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Spoken Languages */}
            {movie.spoken_languages.length > 0 && (
              <div className="bg-card rounded-lg p-6 border border-border">
                <h3 className="text-lg font-semibold mb-4">Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.spoken_languages.map((lang) => (
                    <span key={lang.name} className="text-sm text-muted-foreground">
                      {lang.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Budget & Revenue */}
            {(movie.budget > 0 || movie.revenue > 0) && (
              <div className="bg-card rounded-lg p-6 border border-border space-y-4">
                <h3 className="text-lg font-semibold">Financial</h3>
                {movie.budget > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Budget</span>
                    <span className="font-semibold">${(movie.budget / 1000000).toFixed(1)}M</span>
                  </div>
                )}
                {movie.revenue > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Revenue</span>
                    <span className="font-semibold">${(movie.revenue / 1000000).toFixed(1)}M</span>
                  </div>
                )}
              </div>
            )}

            {/* Production Companies */}
            {movie.production_companies.length > 0 && (
              <div className="bg-card rounded-lg p-6 border border-border">
                <h3 className="text-lg font-semibold mb-4">Production</h3>
                <div className="space-y-2">
                  {movie.production_companies.map((company) => (
                    <p key={company.name} className="text-sm text-muted-foreground">
                      {company.name}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Movie Quiz Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => setShowQuiz(!showQuiz)}
          className="w-full px-6 py-3 bg-gradient-primary hover:opacity-90 text-white rounded-lg font-semibold transition-all flex items-center justify-between"
        >
          <span>🎬 Test Your Knowledge</span>
          <Badge className="bg-secondary text-black">Movie Quiz</Badge>
        </button>
        {showQuiz && <MovieQuiz movieTitle={movie.title} movieId={movie.id} />}
      </div>

      {/* Reviews */}
      {reviews.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h2 className="text-2xl font-bold mb-6">Reviews ({reviews.length})</h2>
          <div className="grid gap-4">
            {reviews.slice(0, 5).map((review) => (
              <div key={review.id} className="bg-card rounded-lg p-6 border border-border">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold">{review.author}</h4>
                  {review.author_details?.rating && (
                    <span className="text-sm font-bold text-secondary">
                      ⭐ {review.author_details.rating}/10
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground line-clamp-4">{review.content}</p>
                <a
                  href={review.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/90 text-sm mt-3 inline-block"
                >
                  Read Full Review →
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Similar Movies */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SimilarMovies movieId={movieId} />
      </div>
    </main>
  );
}

function SimilarMovies({ movieId }: { movieId: number }) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSimilar() {
      try {
        const similar = await getSimilarMovies(movieId);
        setMovies(similar.slice(0, 6));
      } catch (error) {
        console.error('Failed to load similar movies:', error);
      } finally {
        setLoading(false);
      }
    }

    loadSimilar();
  }, [movieId]);

  if (loading) return null;

  if (movies.length === 0) return null;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">More Like This</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {movies.map((movie) => (
          <Link key={movie.id} href={`/movie/${movie.id}`}>
            <div className="group cursor-pointer">
              <div className="aspect-[2/3] overflow-hidden rounded-lg bg-card mb-2">
                <img
                  src={getImageUrl(movie.poster_path, 'w500')}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                />
              </div>
              <p className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                {movie.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
