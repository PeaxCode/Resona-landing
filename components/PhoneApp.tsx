'use client';

import Equalizer from '@/components/Equalizer';
import { useSound } from '@/components/SoundProvider';
import WaveArt from '@/components/WaveArt';
import { activitiesFor, type Mode } from '@/lib/content';

/** A live, clickable replica of the app's home screen. Switches with the page mode. */
export default function PhoneApp({ className = '' }: { className?: string }) {
    const { mode, setMode, playing, activeId, playActivity } = useSound();
    const [primary, ...rest] = activitiesFor(mode);

    return (
        <div className={`relative ${className}`}>
            <div className="absolute -inset-12 -z-10 rounded-[3rem] bg-accent/30 blur-[80px] transition-colors" />
            <div className="relative w-[272px] rounded-[2.8rem] border border-white/12 bg-[#0b0b10] p-2.5 shadow-2xl shadow-black/70 sm:w-[300px]">
                <div className="relative overflow-hidden rounded-[2.3rem] bg-bg">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-accent/15 to-transparent" />

                    <div className="relative flex items-center justify-between px-6 pt-3.5 text-[11px] font-semibold text-white">
                        <span>9:41</span>
                        <span className="h-[22px] w-[84px] rounded-full bg-black" />
                        <span className="flex items-center gap-1">
                            <span className="h-2 w-3 rounded-[2px] bg-white/80" />
                            <span className="h-2.5 w-5 rounded-[3px] border border-white/60 p-[1.5px]">
                                <span className="block h-full w-3/4 rounded-[1px] bg-white" />
                            </span>
                        </span>
                    </div>

                    <div className="relative flex items-center justify-between px-5 pt-5">
                        <span className="text-[9px] font-semibold tracking-[0.35em] text-accent-2">RESONA</span>
                        <span className="rounded-lg border border-accent/50 px-2 py-1 text-[9px] font-semibold text-accent-2">
                            Upgrade Pro
                        </span>
                    </div>

                    <div className="relative mt-4 flex justify-center gap-6 text-[22px] font-semibold">
                        {(['focus', 'relax'] as Mode[]).map((option) => (
                            <button
                                key={option}
                                type="button"
                                onClick={() => setMode(option)}
                                className={`capitalize transition-colors ${mode === option ? 'text-accent-bright' : 'text-text/30 hover:text-text/50'}`}
                            >
                                {option}
                            </button>
                        ))}
                    </div>

                    <div key={mode} className="relative grid animate-word-in grid-cols-2 gap-2 px-3 pb-20 pt-4">
                        {[primary, ...rest].map((activity, index) => {
                            const isActive = activeId === activity.id;
                            return (
                                <button
                                    key={activity.id}
                                    type="button"
                                    onClick={() => playActivity(activity)}
                                    aria-label={`Play ${activity.name}`}
                                    className={`group relative overflow-hidden rounded-2xl border text-left transition-all ${
                                        index === 0 ? 'col-span-2 h-36' : 'h-[104px]'
                                    } ${isActive ? 'border-white/40' : 'border-white/10 hover:border-white/25'}`}
                                >
                                    <WaveArt
                                        gradientId={`phone-${activity.id}`}
                                        from={activity.from}
                                        to={activity.to}
                                        className="absolute inset-0 h-full w-full"
                                    />
                                    <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                                    {isActive && playing && (
                                        <Equalizer active className="absolute right-3 top-3 text-white" />
                                    )}
                                    <span className="absolute inset-x-0 bottom-0 p-3">
                                        <span className={`block font-semibold text-white ${index === 0 ? 'text-base' : 'text-[12px]'}`}>
                                            {activity.name}
                                        </span>
                                        <span className={`mt-0.5 block leading-snug text-white/70 ${index === 0 ? 'text-[10px]' : 'text-[8.5px]'}`}>
                                            {activity.description}
                                        </span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-around rounded-full border border-white/10 bg-[#15151d]/90 px-2 py-2 text-[8.5px] text-text/50 backdrop-blur">
                        <span className="rounded-full bg-accent px-3.5 py-1.5 font-semibold text-white">Home</span>
                        <span>Explore</span>
                        <span>Library</span>
                        <span>Settings</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
