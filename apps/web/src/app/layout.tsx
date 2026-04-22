import type { Metadata } from 'next';
import { Lexend, Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { ReactQueryProvider } from '@/components/providers/QueryProvider';
import './globals.css';

const lexend = Lexend({
  variable: '--font-lexend',
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Best Academy — Digital Athenaeum',
  description:
    'A world-class A-Level institution dedicated to fostering ambition, academic excellence, and the leaders of tomorrow through the Digital Athenaeum framework.',
  keywords: [
    'Best Academy',
    'A-Level',
    'British Curriculum',
    'Hargeisa',
    'Digital Athenaeum',
    'Academic Excellence',
  ],
  authors: [{ name: 'Best Academy' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lexend.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ReactQueryProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
