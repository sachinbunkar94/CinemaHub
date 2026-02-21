'use client';

interface Platform {
  name: string;
  icon: string;
  url: string;
  color: string;
}

interface PlatformAvailabilityProps {
  movieTitle: string;
}

// Popular streaming platforms
const PLATFORMS: Platform[] = [
  {
    name: 'Netflix',
    icon: '🎬',
    url: 'https://www.netflix.com/search',
    color: 'from-red-600 to-red-700',
  },
  {
    name: 'Prime Video',
    icon: '▶️',
    url: 'https://www.primevideo.com',
    color: 'from-blue-600 to-blue-700',
  },
  {
    name: 'Disney+',
    icon: '⭐',
    url: 'https://www.disneyplus.com',
    color: 'from-purple-600 to-purple-700',
  },
  {
    name: 'Hulu',
    icon: '📺',
    url: 'https://www.hulu.com',
    color: 'from-green-600 to-green-700',
  },
  {
    name: 'HBO Max',
    icon: '📽️',
    url: 'https://www.hbomax.com',
    color: 'from-purple-900 to-black',
  },
  {
    name: 'Apple TV+',
    icon: '🍎',
    url: 'https://www.apple.com/appletv',
    color: 'from-gray-700 to-gray-900',
  },
];

export function PlatformAvailability({ movieTitle }: PlatformAvailabilityProps) {
  return (
    <div className="bg-card rounded-lg p-6 border border-border">
      <h3 className="text-lg font-semibold mb-4">Where to Watch</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {PLATFORMS.map((platform) => (
          <a
            key={platform.name}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-4 rounded-lg text-center font-semibold text-white hover:scale-105 transition-transform bg-gradient-to-br ${platform.color}`}
          >
            <div className="text-2xl mb-1">{platform.icon}</div>
            <p className="text-xs">{platform.name}</p>
          </a>
        ))}
      </div>
      <p className="text-xs text-muted-foreground mt-4">
        * Availability may vary by region. Check your local streaming service.
      </p>
    </div>
  );
}
