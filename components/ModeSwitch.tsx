'use client';

import { MoonIcon, SunIcon } from '@/components/icons';
import { useSound } from '@/components/SoundProvider';
import type { Mode } from '@/lib/content';

const OPTIONS: { mode: Mode; label: string; Icon: typeof SunIcon }[] = [
    { mode: 'focus', label: 'Focus', Icon: SunIcon },
    { mode: 'relax', label: 'Relax', Icon: MoonIcon },
];

export default function ModeSwitch({ size = 'md', className = '' }: { size?: 'sm' | 'md'; className?: string }) {
    const { mode, setMode } = useSound();
    const small = size === 'sm';

    return (
        <div
            role="radiogroup"
            aria-label="Sound mode"
            className={`relative inline-grid grid-cols-2 rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-md ${className}`}
        >
            <span
                aria-hidden="true"
                className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-accent to-accent-deep shadow-[0_6px_30px_-6px_var(--color-accent)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ transform: mode === 'relax' ? 'translateX(100%)' : 'translateX(0)' }}
            />
            {OPTIONS.map(({ mode: option, label, Icon }) => {
                const selected = mode === option;
                return (
                    <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setMode(option)}
                        className={`relative z-10 flex items-center justify-center gap-2 rounded-full font-semibold transition-colors ${
                            small ? 'px-3.5 py-1.5 text-xs' : 'px-6 py-2.5 text-sm'
                        } ${selected ? 'text-white' : 'text-text/55 hover:text-text/85'}`}
                    >
                        <Icon className={small ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
                        {label}
                    </button>
                );
            })}
        </div>
    );
}
