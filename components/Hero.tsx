'use client';

import { useEffect, useState } from 'react';
import AuroraBackground from '@/components/AuroraBackground';
import { HeadphonesIcon, PauseIcon, PlayIcon } from '@/components/icons';
import LiveWaves from '@/components/LiveWaves';
import ModeSwitch from '@/components/ModeSwitch';
import PhoneApp from '@/components/PhoneApp';
import { useSound } from '@/components/SoundProvider';
import { MODE_COPY, findActivity } from '@/lib/content';

export default function Hero() {
    const { mode, playing, togglePlay, activeId } = useSound();
    const copy = MODE_COPY[mode];
    const [tick, setTick] = useState(0);
    const word = copy.words[tick % copy.words.length];
    const activity = findActivity(activeId);

    useEffect(() => {
        const id = setInterval(() => setTick((current) => current + 1), 2600);
        return () => clearInterval(id);
    }, []);

    return (
        <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-16">
            <AuroraBackground />
            <LiveWaves className="absolute inset-x-0 bottom-0 -z-0 h-[58%] w-full" />
            <div className="grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" />

            <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:pb-28">
                <div>
                    <ModeSwitch />

                    <h1 className="mt-9 text-[2.75rem] font-bold leading-[1.02] tracking-tight text-text sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
                        Sound, tuned
                        <br />
                        for{' '}
                        <span
                            key={`${mode}-${word}`}
                            className="inline-block animate-word-in bg-gradient-to-r from-accent-bright via-accent-2 to-accent bg-clip-text pb-2 font-serif font-normal italic text-transparent"
                        >
                            {word}
                        </span>
                    </h1>

                    <p key={mode} className="mt-7 max-w-xl animate-word-in text-lg leading-relaxed text-text/65 sm:text-xl">
                        {copy.lead}
                    </p>

                    <div className="mt-10 flex flex-wrap items-center gap-4">
                        <button
                            type="button"
                            onClick={togglePlay}
                            className="group relative inline-flex items-center gap-3 rounded-full bg-text py-2 pl-2 pr-6 text-sm font-semibold text-bg transition-transform hover:scale-[1.03]"
                        >
                            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-deep text-white">
                                {!playing && <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent" />}
                                {playing ? <PauseIcon className="relative h-4 w-4" /> : <PlayIcon className="relative ml-0.5 h-4 w-4" />}
                            </span>
                            {playing ? 'Pause preview' : `Hear ${activity?.name ?? 'your mix'}`}
                        </button>
                        <a
                            href="#download"
                            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-text/85 transition-colors hover:border-white/35 hover:text-text"
                        >
                            Get Resona
                        </a>
                    </div>

                    <p className="mt-6 flex items-center gap-2 text-xs text-text/40">
                        <HeadphonesIcon className="h-4 w-4" />
                        Live preview built in your browser. Headphones recommended.
                    </p>
                </div>

                <div className="flex justify-center lg:justify-end">
                    <PhoneApp className="animate-float" />
                </div>
            </div>
        </section>
    );
}
