import { BoltIcon, DownloadIcon, SlidersIcon, SplitIcon, TargetIcon, WaveIcon } from '@/components/icons';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { FEATURES, type Feature } from '@/lib/content';

const ICONS: Record<Feature['icon'], typeof BoltIcon> = {
    bolt: BoltIcon,
    sliders: SlidersIcon,
    target: TargetIcon,
    split: SplitIcon,
    download: DownloadIcon,
    wave: WaveIcon,
};

export default function FeatureGrid() {
    return (
        <section id="features" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-28 sm:px-8 sm:py-36">
            <Reveal>
                <SectionHeading eyebrow="WHAT'S INSIDE" title="Built around one loop: feel, tune, save." />
            </Reveal>

            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {FEATURES.map((feature, index) => {
                    const Icon = ICONS[feature.icon];
                    return (
                        <Reveal key={feature.title} delay={(index % 3) * 80}>
                            <div className="group relative h-full overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-white/[0.02] p-8 transition-colors hover:border-white/20">
                                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/0 blur-3xl transition-colors duration-500 group-hover:bg-accent/25" />
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent-bright">
                                    <Icon className="h-6 w-6" />
                                </span>
                                <h3 className="mt-6 text-lg font-bold">{feature.title}</h3>
                                <p className="mt-2 leading-relaxed text-text/60">{feature.description}</p>
                            </div>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}
