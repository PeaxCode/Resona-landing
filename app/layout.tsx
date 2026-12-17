import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, Newsreader } from 'next/font/google';
import SoundProvider from '@/components/SoundProvider';
import './globals.css';

const hanken = Hanken_Grotesk({
    variable: '--font-hanken',
    subsets: ['latin'],
});

const newsreader = Newsreader({
    variable: '--font-newsreader',
    subsets: ['latin'],
    style: ['italic'],
    weight: ['400', '500'],
});

const title = 'Resona | Focus and calming sound, tuned to you';
const description =
    'Resona is a focus and relaxation soundscape app. Drag one Mood Pad and four live audio stems blend in real time, from deep work in the morning to winding down at night.';

export const metadata: Metadata = {
    title,
    description,
    keywords: [
        'focus sounds',
        'calming sounds',
        'focus music app',
        'relaxing sounds',
        'deep work music',
        'sleep sounds',
        'ambient soundscape',
        'lo-fi focus',
    ],
    openGraph: {
        title,
        description,
        images: ['/brand/app-icon.png'],
        type: 'website',
        siteName: 'Resona',
    },
    twitter: {
        card: 'summary',
        title,
        description,
        images: ['/brand/app-icon.png'],
    },
};

export const viewport: Viewport = {
    themeColor: '#08080c',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html
            lang="en"
            data-mode="focus"
            className={`${hanken.variable} ${newsreader.variable} h-full antialiased`}
            suppressHydrationWarning
        >
            <body className="flex min-h-full flex-col bg-bg font-sans text-text">
                <SoundProvider>{children}</SoundProvider>
            </body>
        </html>
    );
}
