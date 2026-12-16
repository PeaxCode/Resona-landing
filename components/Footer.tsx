import Image from 'next/image';
import { LEGAL_LINKS, NAV_LINKS } from '@/lib/content';

export default function Footer() {
    return (
        <footer className="border-t border-divider pb-24">
            <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-14 sm:px-8 md:flex-row md:items-start md:justify-between">
                <div className="max-w-xs">
                    <div className="flex items-center gap-2.5">
                        <Image src="/brand/logo-mark.png" alt="" width={24} height={24} className="h-6 w-6" />
                        <span className="font-bold tracking-[0.25em]">RESONA</span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-text/50">
                        Focus and calming soundscapes, mixed live and tuned to how you want to feel.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-12 text-sm">
                    <div>
                        <p className="font-semibold text-text/80">Explore</p>
                        <ul className="mt-4 space-y-3 text-text/50">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href} className="hover:text-text">
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <p className="font-semibold text-text/80">Legal</p>
                        <ul className="mt-4 space-y-3 text-text/50">
                            <li>
                                <a href={LEGAL_LINKS.privacy} target="_blank" rel="noreferrer" className="hover:text-text">
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a href={LEGAL_LINKS.terms} target="_blank" rel="noreferrer" className="hover:text-text">
                                    Terms of Service
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="mx-auto max-w-7xl px-5 text-xs text-text/35 sm:px-8">© {new Date().getFullYear()} Resona. All rights reserved.</div>
        </footer>
    );
}
