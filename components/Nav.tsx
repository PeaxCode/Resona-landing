'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import ModeSwitch from '@/components/ModeSwitch';
import { NAV_LINKS } from '@/lib/content';

export default function Nav() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
                scrolled ? 'border-b border-divider bg-bg/70 backdrop-blur-xl' : 'border-b border-transparent'
            }`}
        >
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
                <a href="#top" className="flex items-center gap-2.5">
                    <Image src="/brand/logo-mark.png" alt="" width={28} height={28} className="h-7 w-7" />
                    <span className="text-sm font-bold tracking-[0.28em] text-text">RESONA</span>
                </a>

                <nav className="hidden items-center gap-8 lg:flex">
                    {NAV_LINKS.map((link) => (
                        <a key={link.href} href={link.href} className="text-sm text-text/60 transition-colors hover:text-text">
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <div className={`hidden transition-opacity duration-500 md:block ${scrolled ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
                        <ModeSwitch size="sm" />
                    </div>
                    <a
                        href="#download"
                        className="whitespace-nowrap rounded-full bg-text px-4 py-2 text-sm font-semibold text-bg transition-transform hover:scale-[1.03] sm:px-5"
                    >
                        Get the app
                    </a>
                </div>
            </div>
        </header>
    );
}
