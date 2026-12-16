import { CheckIcon } from '@/components/icons';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { COMPARISON } from '@/lib/content';

export default function Comparison() {
    return (
        <section className="mx-auto max-w-5xl px-5 pb-28 sm:px-8 sm:pb-36">
            <Reveal>
                <SectionHeading
                    align="center"
                    eyebrow="WHY NOT JUST A PLAYLIST?"
                    title="Playlists play at you. Resona listens back."
                />
            </Reveal>

            <Reveal delay={100} className="mt-14 overflow-hidden rounded-[1.75rem] border border-white/10">
                <div className="grid grid-cols-[1.3fr_1fr_1fr] bg-white/[0.03] text-xs font-semibold uppercase tracking-[0.15em] sm:text-sm">
                    <span className="p-4 text-text/40 sm:p-6" />
                    <span className="p-4 text-text/45 sm:p-6">Playlists</span>
                    <span className="bg-accent/10 p-4 text-accent-bright sm:p-6">Resona</span>
                </div>
                {COMPARISON.map((row) => (
                    <div key={row.label} className="grid grid-cols-[1.3fr_1fr_1fr] border-t border-divider text-sm sm:text-base">
                        <span className="p-4 font-medium sm:p-6">{row.label}</span>
                        <span className="p-4 text-text/45 sm:p-6">{row.playlist}</span>
                        <span className="flex items-start gap-2 bg-accent/[0.06] p-4 font-semibold sm:p-6">
                            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-bright" />
                            {row.resona}
                        </span>
                    </div>
                ))}
            </Reveal>
        </section>
    );
}
