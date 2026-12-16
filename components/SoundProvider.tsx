'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { activitiesFor, mixFromPad, type Activity, type Mix, type Mode, type PadPoint } from '@/lib/content';
import { SoundEngine } from '@/lib/sound-engine';

type SoundContextValue = {
    mode: Mode;
    setMode: (mode: Mode) => void;
    playing: boolean;
    hasStarted: boolean;
    activeId: string | null;
    pad: PadPoint;
    mix: Mix;
    volume: number;
    togglePlay: () => void;
    playActivity: (activity: Activity) => void;
    setPad: (point: PadPoint) => void;
    setVolume: (volume: number) => void;
    stop: () => void;
    getLevel: () => number;
};

const SoundContext = createContext<SoundContextValue | null>(null);

export function useSound() {
    const value = useContext(SoundContext);
    if (!value) throw new Error('useSound must be used inside <SoundProvider>');
    return value;
}

export default function SoundProvider({ children }: { children: React.ReactNode }) {
    const engineRef = useRef<SoundEngine | null>(null);
    const [mode, setModeState] = useState<Mode>('focus');
    const [playing, setPlaying] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);
    const [activeId, setActiveId] = useState<string | null>('deep-work');
    const [pad, setPadState] = useState<PadPoint>(activitiesFor('focus')[0].pad);
    const [volume, setVolumeState] = useState(0.75);

    const mix = useMemo(() => mixFromPad(pad), [pad]);

    const getEngine = useCallback(() => {
        if (!engineRef.current && SoundEngine.isSupported()) engineRef.current = new SoundEngine();
        return engineRef.current;
    }, []);

    useEffect(() => {
        document.documentElement.dataset.mode = mode;
    }, [mode]);

    useEffect(() => () => engineRef.current?.dispose(), []);

    const startEngine = useCallback(
        (nextMode: Mode, nextPad: PadPoint) => {
            const engine = getEngine();
            if (!engine) return;
            void engine.start(nextMode, mixFromPad(nextPad));
            engine.setVolume(volume);
            setPlaying(true);
            setHasStarted(true);
        },
        [getEngine, volume],
    );

    const playActivity = useCallback(
        (activity: Activity) => {
            if (playing && activeId === activity.id) {
                engineRef.current?.stop();
                setPlaying(false);
                return;
            }
            setModeState(activity.mode);
            setActiveId(activity.id);
            setPadState(activity.pad);
            const engine = engineRef.current;
            if (playing && engine) {
                engine.setMode(activity.mode);
                engine.setMix(mixFromPad(activity.pad));
            } else {
                startEngine(activity.mode, activity.pad);
            }
        },
        [playing, activeId, startEngine],
    );

    const setMode = useCallback(
        (next: Mode) => {
            if (next === mode) return;
            const first = activitiesFor(next)[0];
            setModeState(next);
            setActiveId(first.id);
            setPadState(first.pad);
            if (playing) {
                engineRef.current?.setMode(next);
                engineRef.current?.setMix(mixFromPad(first.pad));
            }
        },
        [mode, playing],
    );

    const togglePlay = useCallback(() => {
        if (playing) {
            engineRef.current?.stop();
            setPlaying(false);
        } else {
            startEngine(mode, pad);
        }
    }, [playing, mode, pad, startEngine]);

    const setPad = useCallback((point: PadPoint) => {
        setPadState(point);
        setActiveId(null);
        engineRef.current?.setMix(mixFromPad(point));
    }, []);

    const setVolume = useCallback((next: number) => {
        setVolumeState(next);
        engineRef.current?.setVolume(next);
    }, []);

    const stop = useCallback(() => {
        engineRef.current?.stop();
        setPlaying(false);
        setHasStarted(false);
    }, []);

    const getLevel = useCallback(() => engineRef.current?.getLevel() ?? 0, []);

    const value = useMemo<SoundContextValue>(
        () => ({
            mode,
            setMode,
            playing,
            hasStarted,
            activeId,
            pad,
            mix,
            volume,
            togglePlay,
            playActivity,
            setPad,
            setVolume,
            stop,
            getLevel,
        }),
        [mode, setMode, playing, hasStarted, activeId, pad, mix, volume, togglePlay, playActivity, setPad, setVolume, stop, getLevel],
    );

    return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}
