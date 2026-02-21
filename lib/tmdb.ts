// The Movie Database API - Using free access token method
// API Reference: https://developer.themoviedb.org/docs/getting-started
// Get your free API key: https://www.themoviedb.org/settings/api


const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY || '';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';

export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  popularity: number;
}

export interface MovieDetail extends Movie {
  runtime: number;
  genres: Array<{ id: number; name: string }>;
  revenue: number;
  budget: number;
  status: string;
  imdb_id: string | null;
  tagline: string;
  spoken_languages: Array<{ name: string }>;
  production_companies: Array<{ name: string; logo_path: string | null }>;
}

export interface MovieVideo {
  id: string;
  name: string;
  key: string;
  site: string;
  type: string;
  official: boolean;
  published_at: string;
}

export interface MovieReview {
  id: string;
  author: string;
  content: string;
  rating?: number;
  url: string;
}

export interface GenreResponse {
  genres: Array<{ id: number; name: string }>;
}

// Fetch helper with error handling
async function fetchTMDb(endpoint: string, params?: Record<string, string | number>) {
  if (!TMDB_API_KEY) {
    throw new Error(
      'TMDB API key is not set. Please add NEXT_PUBLIC_TMDB_API_KEY to your environment variables. Get a free key at: https://www.themoviedb.org/settings/api'
    );
  }

  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  url.searchParams.append('api_key', TMDB_API_KEY);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, String(value));
    });
  }

  try {
    const response = await fetch(url.toString());
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(
        `TMDb API error: ${response.status} - ${error.status_message || 'Unknown error'}`
      );
    }
    return response.json();
  } catch (error) {
    console.error('[v0] TMDb API Error:', error);
    throw error;
  }
}

// Public API Functions

export async function getTrendingMovies(timeWindow: 'day' | 'week' = 'week') {
  const data = await fetchTMDb(`/trending/movie/${timeWindow}`);
  return data.results as Movie[];
}

export async function getTopRatedMovies(page = 1) {
  const data = await fetchTMDb('/movie/top_rated', { page });
  return data.results as Movie[];
}

export async function getPopularMovies(page = 1) {
  const data = await fetchTMDb('/movie/popular', { page });
  return data.results as Movie[];
}

export async function getUpcomingMovies(page = 1) {
  const data = await fetchTMDb('/movie/upcoming', { page });
  return data.results as Movie[];
}

export async function searchMovies(query: string, page = 1) {
  const data = await fetchTMDb('/search/movie', { query, page });
  return data.results as Movie[];
}

export async function getMovieDetails(movieId: number) {
  const data = await fetchTMDb(`/movie/${movieId}`);
  return data as MovieDetail;
}

export async function getMovieVideos(movieId: number) {
  const data = await fetchTMDb(`/movie/${movieId}/videos`);
  return data.results as MovieVideo[];
}

export async function getMovieReviews(movieId: number) {
  const data = await fetchTMDb(`/movie/${movieId}/reviews`);
  return data.results as MovieReview[];
}

export async function getSimilarMovies(movieId: number) {
  const data = await fetchTMDb(`/movie/${movieId}/similar`);
  return data.results as Movie[];
}

export async function getMovieCredits(movieId: number) {
  const data = await fetchTMDb(`/movie/${movieId}/credits`);
  return data;
}

export async function getGenres() {
  const data = await fetchTMDb('/genre/movie/list');
  return (data as GenreResponse).genres;
}

export async function getMoviesByGenre(genreId: number, page = 1) {
  const data = await fetchTMDb('/discover/movie', { with_genres: genreId, page });
  return data.results as Movie[];
}

export async function discoverMovies(params: Record<string, string | number>) {
  const data = await fetchTMDb('/discover/movie', params);
  return data.results as Movie[];
}

// Utility functions

export function getImageUrl(path: string | null, size: 'w200' | 'w500' | 'original' = 'w500') {
  if (!path) return '/placeholder-movie.jpg';
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
}

export function getPopcornMeter(voteAverage: number): {
  percentage: number;
  color: string;
  label: string;
} {
  const percentage = Math.round((voteAverage / 10) * 100);
  let color = '#FFB81C'; // gold
  let label = 'Great';

  if (percentage >= 80) {
    color = '#1DB954'; // green
    label = 'Excellent';
  } else if (percentage >= 60) {
    color = '#FFB81C'; // gold
    label = 'Good';
  } else if (percentage >= 40) {
    color = '#FF6B35'; // orange
    label = 'Decent';
  } else {
    color = '#E50914'; // red
    label = 'Poor';
  }

  return { percentage, color, label };
}

export function formatRuntime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
