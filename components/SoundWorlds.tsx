import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import WaveArt from '@/components/WaveArt';
import { SOUND_CATEGORIES } from '@/lib/content';

export default function SoundWorlds() {
    return (
        <section id="sound" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-28 sm:px-8 sm:py-36">
            <Reveal>
                <SectionHeading
                    eyebrow="UNDER THE HOOD"
                    title="Four sound worlds. Endless mixes."
                    description="Every track in the catalog belongs to one of four textures. The Mood Pad decides how much of it you hear, in Focus and in Relax."
                />
            </Reveal>

            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {SOUND_CATEGORIES.map((category, index) => (
                    <Reveal key={category.slug} delay={index * 80}>
                        <div className="group relative h-80 overflow-hidden rounded-[1.75rem] border border-white/10">
                            <WaveArt
                                gradientId={`sound-${category.slug}`}
                                from={category.colors[1]}
                                to={category.colors[2]}
                                className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-110"
                            />
                            <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                            <span className="absolute left-6 top-6 font-mono text-sm text-white/70">0{index + 1}</span>
                            <div className="absolute inset-x-0 bottom-0 p-6">
                                <h3 className="text-2xl font-bold text-white">{category.label}</h3>
                                <p className="mt-1.5 text-sm text-white/75">{category.description}</p>
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
