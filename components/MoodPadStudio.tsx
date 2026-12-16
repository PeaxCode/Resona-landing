'use client';

import { useRef, useState } from 'react';
import Equalizer from '@/components/Equalizer';
import { PauseIcon, PlayIcon } from '@/components/icons';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { useSound } from '@/components/SoundProvider';
import { ACTIVITIES, STEMS, findActivity } from '@/lib/content';

export default function MoodPadStudio() {
    const { pad, mix, setPad, playing, togglePlay, activeId, playActivity } = useSound();
    const padRef = useRef<HTMLDivElement>(null);
    const [dragging, setDragging] = useState(false);
    const activity = findActivity(activeId);

    function applyPoint(clientX: number, clientY: number) {
        const rect = padRef.current?.getBoundingClientRect();
        if (!rect) return;
        setPad({
            x: Math.min(1, Math.max(0, (clientX - rect.left) / rect.width)),
            y: Math.min(1, Math.max(0, (clientY - rect.top) / rect.height)),
        });
    }

    function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
        event.currentTarget.setPointerCapture(event.pointerId);
        setDragging(true);
        applyPoint(event.clientX, event.clientY);
        if (!playing) togglePlay();
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
        const step = 0.05;
        const moves: Record<string, [number, number]> = {
            ArrowLeft: [-step, 0],
            ArrowRight: [step, 0],
            ArrowUp: [0, -step],
            ArrowDown: [0, step],
        };
        const move = moves[event.key];
        if (!move) return;
        event.preventDefault();
        setPad({
            x: Math.min(1, Math.max(0, pad.x + move[0])),
            y: Math.min(1, Math.max(0, pad.y + move[1])),
        });
    }

    return (
        <section id="mood-pad" className="relative scroll-mt-20 overflow-hidden border-y border-divider bg-surface/40 py-28 sm:py-36">
            <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-relax/10 blur-[120px]" />
            <div className="pointer-events-none absolute -right-40 top-1/4 h-[500px] w-[500px] rounded-full bg-focus/10 blur-[120px]" />

            <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
                <Reveal>
                    <SectionHeading
                        eyebrow="THE MOOD PAD"
                        title={
                            <>
                                One drag. <span className="font-serif font-normal italic text-accent-bright">Four stems</span> move
                                with you.
                            </>
                        }
                        description="Calm on the left, driven on the right. Bright at the top, deep at the bottom. Drag anywhere and listen to the mix follow your hand."
                    />
                </Reveal>

                <div className="mt-16 grid items-center gap-12 lg:grid-cols-[auto_1fr] lg:gap-20">
                    <Reveal className="mx-auto">
                        <div
                            ref={padRef}
                            role="slider"
                            tabIndex={0}
                            aria-label="Mood Pad"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={Math.round(pad.x * 100)}
                            aria-valuetext={`Calm to driven ${Math.round(pad.x * 100)}%, bright to deep ${Math.round(pad.y * 100)}%`}
                            onPointerDown={handlePointerDown}
                            onPointerMove={(event) => dragging && applyPoint(event.clientX, event.clientY)}
                            onPointerUp={(event) => {
                                event.currentTarget.releasePointerCapture(event.pointerId);
                                setDragging(false);
                            }}
                            onKeyDown={handleKeyDown}
                            className={`relative aspect-square w-[min(84vw,420px)] touch-none select-none overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c0c12] shadow-[inset_0_0_80px_rgba(0,0,0,0.6)] outline-none focus-visible:ring-2 focus-visible:ring-accent-bright ${
                                dragging ? 'cursor-grabbing' : 'cursor-grab'
                            }`}
                        >
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_50%,rgba(79,182,201,0.22),transparent_60%),radial-gradient(circle_at_100%_50%,rgba(165,148,255,0.25),transparent_60%)]" />
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:25%_25%]" />
                            <div className="absolute left-1/2 top-0 h-full w-px bg-white/10" />
                            <div className="absolute left-0 top-1/2 h-px w-full bg-white/10" />

                            {ACTIVITIES.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    tabIndex={-1}
                                    onPointerDown={(event) => event.stopPropagation()}
                                    onClick={() => playActivity(item)}
                                    className="group absolute -translate-x-1/2 -translate-y-1/2 p-2"
                                    style={{ left: `${item.pad.x * 100}%`, top: `${item.pad.y * 100}%` }}
                                    aria-label={`Jump to ${item.name}`}
                                >
                                    <span className="block h-1.5 w-1.5 rounded-full bg-white/35 transition-all group-hover:scale-150 group-hover:bg-white" />
                                    <span className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2 whitespace-nowrap text-[10px] text-white/0 transition-colors group-hover:text-white/80">
                                        {item.name}
                                    </span>
                                </button>
                            ))}

                            <div
                                className="pointer-events-none absolute h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-bright/35 blur-3xl transition-[left,top] duration-300 ease-out"
                                style={{ left: `${pad.x * 100}%`, top: `${pad.y * 100}%` }}
                            />
                            <div
                                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transition-[left,top] duration-300 ease-out"
                                style={{ left: `${pad.x * 100}%`, top: `${pad.y * 100}%` }}
                            >
                                {playing && <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent-bright" />}
                                <span className="relative block h-6 w-6 rounded-full border-2 border-white/80 bg-accent-bright shadow-[0_0_30px_var(--color-accent-bright)]" />
                            </div>

                            <span className="absolute left-1/2 top-4 -translate-x-1/2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/45">Bright</span>
                            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/45">Deep</span>
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[10px] font-semibold uppercase tracking-[0.25em] text-relax/80">Calm</span>
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-semibold uppercase tracking-[0.25em] text-focus/90">Driven</span>
                        </div>
                    </Reveal>

                    <Reveal delay={120}>
                        <div className="rounded-[2rem] border border-white/10 bg-bg/60 p-7 backdrop-blur sm:p-9">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-xs uppercase tracking-[0.2em] text-text/45">Current mix</p>
                                    <p className="mt-1 flex items-center gap-3 text-2xl font-bold">
                                        {activity ? activity.name : 'Your custom mix'}
                                        {playing && <Equalizer active className="text-accent-bright" />}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={togglePlay}
                                    aria-label={playing ? 'Pause preview' : 'Play preview'}
                                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-deep text-white shadow-[0_10px_40px_-10px_var(--color-accent)] transition-transform hover:scale-105"
                                >
                                    {playing ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="ml-0.5 h-5 w-5" />}
                                </button>
                            </div>

                            <div className="mt-9 space-y-6">
                                {STEMS.map((stem) => {
                                    const value = Math.round(mix[stem.key] * 100);
                                    return (
                                        <div key={stem.key}>
                                            <div className="flex items-baseline justify-between">
                                                <span className="text-sm font-semibold">{stem.label}</span>
                                                <span className="font-mono text-sm tabular-nums text-text/55">{value}%</span>
                                            </div>
                                            <p className="text-xs text-text/40">{stem.hint}</p>
                                            <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/[0.07]">
                                                <div
                                                    className="h-full rounded-full bg-gradient-to-r from-accent-deep to-accent-bright transition-[width] duration-300 ease-out"
                                                    style={{ width: `${value}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <p className="mt-8 border-t border-divider pt-6 text-sm leading-relaxed text-text/50">
                                In the app, this same gesture rides four studio-produced stems up and down in real time. Save
                                any spot as a preset and it is one tap away tomorrow.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
