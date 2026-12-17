'use client';

import Equalizer from '@/components/Equalizer';
import { CloseIcon, PauseIcon, PlayIcon, VolumeIcon } from '@/components/icons';
import { useSound } from '@/components/SoundProvider';
import { findActivity } from '@/lib/content';

export default function PlayerBar() {
    const { hasStarted, playing, togglePlay, activeId, mode, volume, setVolume, stop } = useSound();
    const activity = findActivity(activeId);

    return (
        <div
            className={`fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 transition-all duration-500 ${
                hasStarted ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-24 opacity-0'
            }`}
            aria-hidden={!hasStarted}
        >
            <div className="flex w-full max-w-md items-center gap-3 rounded-full border border-white/12 bg-[#101018]/85 py-2 pl-2 pr-3 shadow-2xl shadow-black/60 backdrop-blur-xl">
                <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={playing ? 'Pause preview' : 'Play preview'}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-deep text-white"
                >
                    {playing ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="ml-0.5 h-4 w-4" />}
                </button>

                <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 truncate text-sm font-semibold">
                        <Equalizer active={playing} className="text-accent-bright" />
                        <span className="truncate">{activity ? activity.name : 'Custom mix'}</span>
                    </p>
                    <p className="text-xs capitalize text-text/45">{mode} mode · live preview</p>
                </div>

                <label className="hidden items-center gap-2 sm:flex">
                    <VolumeIcon className="h-4 w-4 text-text/50" />
                    <span className="sr-only">Volume</span>
                    <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.01}
                        value={volume}
                        onChange={(event) => setVolume(Number(event.target.value))}
                        className="volume w-20"
                    />
                </label>

                <button
                    type="button"
                    onClick={stop}
                    aria-label="Close player"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-text/45 transition-colors hover:bg-white/10 hover:text-text"
                >
                    <CloseIcon className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
}
