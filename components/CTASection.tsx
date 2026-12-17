import AuroraBackground from '@/components/AuroraBackground';
import { AppleIcon, PlayStoreIcon } from '@/components/icons';
import Reveal from '@/components/Reveal';
import { LEGAL_LINKS } from '@/lib/content';

const STORES = [
    { label: 'App Store', Icon: AppleIcon },
    { label: 'Google Play', Icon: PlayStoreIcon },
];

export default function CTASection() {
    return (
        <section id="download" className="relative scroll-mt-16 overflow-hidden border-t border-divider">
            <AuroraBackground />
            <div className="grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" />

            <Reveal className="relative mx-auto max-w-4xl px-5 py-32 text-center sm:px-8 sm:py-44">
                <p className="text-xs font-semibold tracking-[0.3em] text-accent-2">OUR APPROACH</p>
                <h2 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-7xl sm:leading-[1.02]">
                    How do you want to <span className="font-serif font-normal italic text-accent-bright">feel</span>?
                </h2>
                <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-text/65 sm:text-xl">
                    Resona is not built around a genre. It is built around that question. Two modes, ten soundscapes and
                    four live stems, mixed until the sound matches your answer. No clinical claims, no algorithm guessing
                    for you.
                </p>

                <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
                    {STORES.map(({ label, Icon }) => (
                        <span
                            key={label}
                            className="flex items-center gap-3 rounded-2xl border border-white/15 bg-black/40 px-6 py-3.5 text-text/70 backdrop-blur"
                        >
                            <Icon className="h-7 w-7" />
                            <span className="text-left leading-tight">
                                <span className="block text-[10px] uppercase tracking-wider text-text/45">Coming soon on</span>
                                <span className="block text-base font-semibold">{label}</span>
                            </span>
                        </span>
                    ))}
                </div>
                <p className="mt-5 text-sm text-text/45">Free to start. No account needed to press play.</p>

                <p className="mt-10 text-xs text-text/35">
                    By using Resona, you agree to our{' '}
                    <a href={LEGAL_LINKS.terms} target="_blank" rel="noreferrer" className="underline hover:text-text/60">
                        Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href={LEGAL_LINKS.privacy} target="_blank" rel="noreferrer" className="underline hover:text-text/60">
                        Privacy Policy
                    </a>
                    .
                </p>
            </Reveal>
        </section>
    );
}
