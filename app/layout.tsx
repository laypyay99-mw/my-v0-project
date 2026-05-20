import type { Metadata } from 'next'
import { Quicksand, Baloo_2 } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css';

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700']
});

const baloo = Baloo_2({
  subsets: ["latin"],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: "Ei Pyae's Art & Project Portfolio",
  description: "A showcase of my paintings and school projects!",
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      }
    ]
  },
  openGraph: {
    title: "Ei Pyae's Art & Project Portfolio",
    description: "A showcase of my paintings and school projects!",
    url: "https://eipyae-art-gallery-2026.web.app",
    siteName: "Ei Pyae Art Gallery",
    images: [
      {
        // 👇 တကယ်လို့ 'About Me' ကပုံကို ပြန်ပြချင်ရင် အောက်က လင့်ခ်နေရာမှာ About Me ပုံလင့်ခ် ပြောင်းထည့်ပေးပါ
        url: "https://i.ibb.co/23TBt3yT/IMG-20181231-214900.jpg", 
        width: 1200,
        height: 630,
        alt: "Ei Pyae Art Gallery Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${quicksand.variable} ${baloo.variable}`}>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}