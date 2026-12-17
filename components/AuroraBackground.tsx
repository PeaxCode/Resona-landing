// Resona's signature aurora. Colors follow the active mode through CSS variables, so it glides on switch.
export default function AuroraBackground({ className = '' }: { className?: string }) {
    return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
            <div
                className="absolute -inset-[25%] animate-drift opacity-80 blur-[90px]"
                style={{
                    background: `
                        radial-gradient(circle at 22% 28%, color-mix(in oklab, var(--color-accent) 38%, transparent), transparent 34%),
                        radial-gradient(circle at 78% 18%, color-mix(in oklab, var(--color-accent-bright) 30%, transparent), transparent 32%),
                        radial-gradient(circle at 62% 68%, color-mix(in oklab, var(--color-accent-deep) 30%, transparent), transparent 38%),
                        radial-gradient(circle at 25% 82%, color-mix(in oklab, var(--color-accent) 22%, transparent), transparent 34%)
                    `,
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-bg/10 via-transparent to-bg" />
        </div>
    );
}
