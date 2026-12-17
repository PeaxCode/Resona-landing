'use client';

import { useEffect, useRef } from 'react';
import { useSound } from '@/components/SoundProvider';
import { MODE_PALETTES, type Mode } from '@/lib/content';

type RGB = [number, number, number];

const hexToRgb = (hex: string): RGB => {
    const value = parseInt(hex.slice(1), 16);
    return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
};

const PALETTES: Record<Mode, RGB[]> = {
    focus: MODE_PALETTES.focus.map(hexToRgb),
    relax: MODE_PALETTES.relax.map(hexToRgb),
};

/** Layered, flowing waves drawn on canvas. They breathe with the audio when the preview is playing. */
export default function LiveWaves({ className = '' }: { className?: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { mode, getLevel } = useSound();
    const modeRef = useRef(mode);
    const levelRef = useRef(getLevel);

    useEffect(() => {
        modeRef.current = mode;
        levelRef.current = getLevel;
    }, [mode, getLevel]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext('2d');
        if (!canvas || !context) return;

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const colors: RGB[] = PALETTES.focus.map((c) => [...c] as RGB);
        let speed = 1;
        let amplitude = 1;
        let level = 0;
        let time = 0;
        let frame = 0;
        let visible = true;
        let last = performance.now();

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = canvas.clientWidth * dpr;
            canvas.height = canvas.clientHeight * dpr;
            context.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas);

        const draw = (now: number) => {
            const dt = Math.min(64, now - last) / 1000;
            last = now;
            const target = PALETTES[modeRef.current];
            const relax = modeRef.current === 'relax';

            // Ease colors, speed and amplitude toward the active mode.
            colors.forEach((color, index) => {
                for (let i = 0; i < 3; i += 1) color[i] += (target[index][i] - color[i]) * 0.035;
            });
            speed += ((relax ? 0.42 : 1) - speed) * 0.03;
            amplitude += ((relax ? 1.25 : 1) - amplitude) * 0.03;
            level += (levelRef.current() - level) * 0.12;
            time += dt * speed;

            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            context.clearRect(0, 0, width, height);

            const layers = 5;
            for (let layer = 0; layer < layers; layer += 1) {
                const [r, g, b] = colors[layer % colors.length];
                const base = height * (0.42 + layer * 0.1);
                const amp = height * 0.075 * amplitude * (1 + level * 1.8) * (1 - layer * 0.08);
                const f1 = (relax ? 0.0022 : 0.0034) + layer * 0.0004;
                const f2 = 0.0011 + layer * 0.0003;

                context.beginPath();
                context.moveTo(0, height);
                for (let x = 0; x <= width + 8; x += 8) {
                    const y =
                        base +
                        Math.sin(x * f1 + time * (0.9 + layer * 0.22) + layer * 1.7) * amp * 0.65 +
                        Math.sin(x * f2 - time * (0.5 + layer * 0.15) + layer) * amp * 0.55 +
                        Math.sin(x * 0.011 + time * 2.4) * amp * 0.08 * level;
                    context.lineTo(x, y);
                }
                context.lineTo(width, height);
                context.closePath();

                const gradient = context.createLinearGradient(0, base - amp, 0, height);
                gradient.addColorStop(0, `rgba(${r | 0},${g | 0},${b | 0},${0.34 - layer * 0.035})`);
                gradient.addColorStop(0.55, `rgba(${r | 0},${g | 0},${b | 0},${0.1})`);
                gradient.addColorStop(1, 'rgba(0,0,0,0)');
                context.fillStyle = gradient;
                context.fill();

                context.strokeStyle = `rgba(${r | 0},${g | 0},${b | 0},${0.45 - layer * 0.06})`;
                context.lineWidth = 1;
                context.stroke();
            }

            if (!reduceMotion && visible) frame = requestAnimationFrame(draw);
        };

        const intersection = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible && !reduceMotion) {
                cancelAnimationFrame(frame);
                last = performance.now();
                frame = requestAnimationFrame(draw);
            }
        });
        intersection.observe(canvas);
        frame = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            intersection.disconnect();
        };
    }, []);

    return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
