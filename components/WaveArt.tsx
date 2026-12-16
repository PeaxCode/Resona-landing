type WaveArtProps = {
    gradientId: string;
    from: string;
    to: string;
    className?: string;
    animated?: boolean;
};

// A stylized echo of the app's ambient wave art: same family of shape, not a pixel copy.
export default function WaveArt({ gradientId, from, to, className = '', animated = true }: WaveArtProps) {
    const layer = animated ? 'wave-layer' : '';
    return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="none" className={className} aria-hidden="true">
            <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0.3" y2="1">
                    <stop offset="0%" stopColor={from} stopOpacity={0.9} />
                    <stop offset="100%" stopColor={to} stopOpacity={1} />
                </linearGradient>
                <linearGradient id={`${gradientId}-line`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#fff" stopOpacity={0} />
                    <stop offset="50%" stopColor="#fff" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#fff" stopOpacity={0} />
                </linearGradient>
            </defs>
            <rect width="400" height="300" fill={`url(#${gradientId})`} />
            <g>
                <path
                    className={layer}
                    d="M-40,170 C30,128 100,196 165,163 C232,129 268,74 332,108 C372,129 402,152 440,136 L440,300 L-40,300 Z"
                    fill="black"
                    opacity={0.16}
                />
                <path
                    className={layer}
                    d="M-40,210 C50,178 130,226 195,196 C260,166 312,132 440,180 L440,300 L-40,300 Z"
                    fill="black"
                    opacity={0.22}
                />
                <path
                    className={layer}
                    d="M-40,246 C70,224 160,256 245,231 C312,211 362,222 440,214 L440,300 L-40,300 Z"
                    fill="black"
                    opacity={0.32}
                />
            </g>
            <path
                className={layer}
                d="M-40,170 C30,128 100,196 165,163 C232,129 268,74 332,108 C372,129 402,152 440,136"
                fill="none"
                stroke={`url(#${gradientId}-line)`}
                strokeWidth={1.2}
            />
        </svg>
    );
}
