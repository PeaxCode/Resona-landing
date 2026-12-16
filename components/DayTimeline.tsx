'use client';

import Equalizer from '@/components/Equalizer';
import { MoonIcon, SunIcon } from '@/components/icons';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { useSound } from '@/components/SoundProvider';
import { DAY_PLAN, findActivity } from '@/lib/content';

export default function DayTimeline() {
    const { playActivity, activeId, playing } = useSound();

    return (
        <section className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
            <Reveal>
                <SectionHeading
                    align="center"
                    eyebrow="A DAY WITH RESONA"
                    title={
                        <>
                            From the first task
                            <br className="hidden sm:block" /> to the{' '}
                            <span className="font-serif font-normal italic text-relax">last light.</span>
                        </>
                    }
                    description="Focus carries the working hours. Relax takes the evening. Same app, same Mood Pad, a different side of you."
                />
            </Reveal>

            <Reveal delay={100} className="relative mt-20">
                <div className="mb-10 flex items-center gap-4">
                    <SunIcon className="h-5 w-5 shrink-0 text-focus" />
                    <div className="h-[3px] flex-1 rounded-full bg-[linear-gradient(90deg,#a594ff_0%,#c3cf4d_35%,#a768f0_58%,#e08a5f_72%,#4fb6c9_86%,#5d6bd8_100%)] opacity-80" />
                    <MoonIcon className="h-5 w-5 shrink-0 text-relax" />
                </div>

                <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
                    {DAY_PLAN.map((slot) => {
                        const activity = findActivity(slot.activityId);
                        if (!activity) return null;
                        const isPlaying = playing && activeId === activity.id;
                        return (
                            <li key={slot.time}>
                                <button
                                    type="button"
                                    onClick={() => playActivity(activity)}
                                    className={`group flex h-full w-full flex-col rounded-3xl border p-5 text-left transition-all hover:-translate-y-1 ${
                                        isPlaying ? 'border-white/35 bg-white/[0.06]' : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20'
                                    }`}
                                >
                                    <span className="flex items-center justify-between">
                                        <span className="font-mono text-sm tabular-nums text-text/50">{slot.time}</span>
                                        <span
                                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                                                activity.mode === 'focus' ? 'bg-focus/15 text-focus' : 'bg-relax/15 text-relax'
                                            }`}
                                        >
                                            {activity.mode}
                                        </span>
                                    </span>
                                    <span
                                        className="mt-5 block h-1.5 w-10 rounded-full"
                                        style={{ background: `linear-gradient(90deg, ${activity.from}, ${activity.to})` }}
                                    />
                                    <span className="mt-4 flex items-center gap-2 text-lg font-bold">
                                        {activity.name}
                                        {isPlaying && <Equalizer active className="text-accent-bright" />}
                                    </span>
                                    <span className="mt-1 text-sm leading-relaxed text-text/55">{slot.note}</span>
                                    <span className="mt-auto pt-5 text-xs font-semibold text-text/40 transition-colors group-hover:text-text/80">
                                        {isPlaying ? 'Playing' : 'Tap to hear'}
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ol>
            </Reveal>
        </section>
    );
}
