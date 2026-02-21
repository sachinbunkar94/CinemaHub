import { AlertCircle, ExternalLink } from 'lucide-react';

export function APIErrorBoundary() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-card border-2 border-primary rounded-lg p-8 space-y-6">
        <div className="flex gap-4">
          <AlertCircle className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
          <div className="space-y-3 flex-1">
            <h2 className="text-2xl font-bold text-foreground">API Key Not Configured</h2>
            <p className="text-muted-foreground">
              CinemaHub needs your TMDB API key to fetch movie data. It takes just 2 minutes to set up!
            </p>
          </div>
        </div>

        <div className="bg-background rounded-lg p-4 space-y-3">
          <h3 className="font-semibold text-foreground">Quick Setup (3 Steps)</h3>
          <ol className="space-y-2 text-sm">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">1</span>
              <span className="text-muted-foreground">
                Go to <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex gap-1 items-center">
                  TMDB Settings <ExternalLink className="w-3 h-3" />
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">2</span>
              <span className="text-muted-foreground">
                Click "Generate" under "API Key (v3 auth)" and copy your key
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">3</span>
              <span className="text-muted-foreground">
                Create a <code className="bg-card px-2 py-1 rounded text-secondary">.env.local</code> file in your project root with:
              </span>
            </li>
          </ol>

          <div className="bg-card border border-border rounded p-3 font-mono text-sm text-secondary mt-4">
            <div>NEXT_PUBLIC_TMDB_API_KEY=your_api_key_here</div>
          </div>

          <p className="text-xs text-muted-foreground pt-2">
            💡 Restart your dev server after adding the .env.local file
          </p>
        </div>

        <div className="flex gap-3">
          <a
            href="https://www.themoviedb.org/settings/api"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold transition-colors inline-flex items-center gap-2"
          >
            Get API Key <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="/API_SETUP.md"
            className="px-4 py-2 bg-card hover:bg-muted text-foreground border border-border rounded-lg font-semibold transition-colors"
          >
            View Full Guide
          </a>
        </div>

        <div className="bg-background/50 border border-border rounded-lg p-4 text-sm text-muted-foreground space-y-2">
          <p className="font-semibold text-foreground">Why do I need this?</p>
          <p>
            TMDB API provides real movie data including posters, ratings, reviews, and recommendations. The free tier requires no credit card and has unlimited requests.
          </p>
        </div>
      </div>
    </div>
  );
}
