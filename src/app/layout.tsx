import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

import './globals.css';
import { StoreProvider } from '@/store/StoreProvider';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Voima Proposal Builder',
  description: 'Create professional proposals with ease',
  icons: {
    icon: [
      { url: '/logo_192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/logo_128x128.png', sizes: '128x128', type: 'image/png' },
      { url: '/logo_96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/logo_64x64.png', sizes: '64x64', type: 'image/png' },
      { url: '/logo_48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/logo_32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/logo_192x192.png', sizes: '192x192', type: 'image/png' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <head>
        <link rel='apple-touch-icon' href='/logo_192x192.png' />
        <link rel='manifest' href='/manifest.json' />
        <meta name='theme-color' content='#3b82f6' />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
