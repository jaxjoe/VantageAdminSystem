import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Vantage Admin — Performance Overview',
  description:
    'Vantage Admin performance analytics dashboard for active subscriptions, conversion pipeline, message attribution, and team leaderboard reporting.',
  openGraph: {
    title: 'Vantage Admin — Performance Overview',
    description:
      'Vantage Admin performance analytics dashboard for active subscriptions, conversion pipeline, message attribution, and team leaderboard reporting.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vantage Admin — Performance Overview',
    description:
      'Vantage Admin performance analytics dashboard for active subscriptions, conversion pipeline, message attribution, and team leaderboard reporting.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        className="font-sans bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-indigo-100 selection:text-indigo-900"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
