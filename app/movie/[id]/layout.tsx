import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Movie Details - CinemaHub',
  description: 'View detailed information about your favorite movies',
};

export default function MovieLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children;
}
