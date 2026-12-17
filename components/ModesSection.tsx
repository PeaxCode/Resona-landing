'use client';

import Equalizer from '@/components/Equalizer';
import { PauseIcon, PlayIcon } from '@/components/icons';
import ModeSwitch from '@/components/ModeSwitch';
import Reveal from '@/components/Reveal';
import { useSound } from '@/components/SoundProvider';
import WaveArt from '@/components/WaveArt';
import { MODE_COPY, STEMS, activitiesFor, mixFromPad, type Activity } from '@/lib/content';

export default function ModesSection() {
    const { mode } = useSound();
    const copy = MODE_COPY[mode];
    const activities = activitiesFor(mode);

    return (
        <section id="modes" className="relative mx-auto max-w-7xl scroll-mt-20 px-5 py-28 sm:px-8 sm:py-36">
            <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                    <p className="text-xs font-semibold tracking-[0.3em] text-accent-2">TWO MODES, ONE ENGINE</p>
                    <h2 key={mode} className="mt-4 animate-word-in text-balance text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.05]">
                        {copy.sectionTitle}
                    </h2>
                    <p className="mt-5 text-lg leading-relaxed text-text/60">{copy.sectionLead}</p>
                </div>
                <ModeSwitch className="self-start lg:self-auto" />
            </Reveal>

            <Reveal delay={80}>
                <div key={mode} className="mt-14 grid animate-word-in auto-rows-[230px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {activities.map((activity, index) => (
                        <div key={activity.id} className={index === 0 ? 'sm:col-span-2 lg:row-span-2' : ''}>
                            <ActivityCard activity={activity} featured={index === 0} />
                        </div>
                    ))}
                </div>
            </Reveal>
        </section>
    );
}

function ActivityCard({ activity, featured }: { activity: Activity; featured: boolean }) {
    const { playing, activeId, playActivity } = useSound();
    const isActive = activeId === activity.id;
    const isPlaying = isActive && playing;
    const mix = mixFromPad(activity.pad);

    return (
        <button
            type="button"
            onClick={() => playActivity(activity)}
            className={`group relative h-full w-full overflow-hidden rounded-[1.75rem] border text-left transition-all duration-500 hover:-translate-y-1 ${
                isActive ? 'border-white/40 shadow-[0_20px_60px_-20px_var(--color-accent)]' : 'border-white/10 hover:border-white/25'
            }`}
        >
            <WaveArt gradientId={`card-${activity.id}`} from={activity.from} to={activity.to} className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

            <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-all group-hover:scale-110 group-hover:bg-white group-hover:text-black">
                {isPlaying ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="ml-0.5 h-4 w-4" />}
            </span>

            <span className={`absolute inset-x-0 bottom-0 flex flex-col ${featured ? 'p-8' : 'p-6'}`}>
                {isPlaying && (
                    <span className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
                        <Equalizer active className="text-white" /> Now playing
                    </span>
                )}
                <span className={`font-bold text-white ${featured ? 'text-3xl sm:text-4xl' : 'text-xl'}`}>{activity.name}</span>
                <span className={`mt-1.5 max-w-sm text-white/75 ${featured ? 'text-base' : 'text-sm'}`}>{activity.description}</span>

                {featured && (
                    <span className="mt-6 grid max-w-md grid-cols-4 gap-3">
                        {STEMS.map((stem) => (
                            <span key={stem.key}>
                                <span className="block text-[10px] uppercase tracking-[0.15em] text-white/55">{stem.label}</span>
                                <span className="mt-1.5 block h-1 rounded-full bg-white/15">
                                    <span className="block h-full rounded-full bg-white/85" style={{ width: `${Math.round(mix[stem.key] * 100)}%` }} />
                                </span>
                            </span>
                        ))}
                    </span>
                )}
            </span>
        </button>
    );
}
