import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'GPS Art MCR — Run your art across Manchester',
  description:
    'Browse and download GPS art routes for Manchester. Trace shapes, symbols and patterns across the streets of Manchester on your next run or ride.',
  keywords: 'GPS art, Manchester, Strava art, running routes, cycling routes, GPX, Garmin',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen bg-[#0a0a0f] text-white antialiased">
        <Navbar />
        <main className="pt-16">{children}</main>
        <footer className="mt-24 border-t border-white/5 py-10 px-4 text-center">
          <p className="text-xs text-gray-600">
            GPS Art MCR &mdash; Manchester, UK &mdash;{' '}
            <a href="https://www.strava.com" target="_blank" rel="noopener" className="hover:text-gray-400 transition-colors">
              Share on Strava
            </a>
          </p>
        </footer>
      </body>
    </html>
  );
}
