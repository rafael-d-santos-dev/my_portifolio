import './globals.css';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Fraunces, JetBrains_Mono } from 'next/font/google';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  style: ['normal', 'italic'],
  axes: ['opsz', 'SOFT'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://my-portifolio-eight-eta.vercel.app'),
  title: 'Rafael Douglas | Freelance Web Designer & Developer',
  description:
    'Explore the portfolio of Rafael Douglas, an aspiring freelance web designer and developer building modern, responsive websites and digital experiences for small businesses. Available for remote projects worldwide.',
  keywords: [
    'web designer',
    'freelance developer',
    'small business websites',
    'responsive web design',
    'Rafael Douglas',
  ],
  openGraph: {
    title: 'Rafael Douglas | Freelance Web Designer & Developer',
    description:
      'Aspiring freelance web designer and developer building modern, responsive websites for small businesses. Available for remote projects worldwide.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rafael Douglas | Freelance Web Designer & Developer',
    description:
      'Aspiring freelance web designer and developer building modern, responsive websites for small businesses. Available for remote projects worldwide.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
