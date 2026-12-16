type EqualizerProps = {
    active: boolean;
    className?: string;
    barClassName?: string;
};

export default function Equalizer({ active, className = '', barClassName = 'bg-current' }: EqualizerProps) {
    return (
        <span className={`inline-flex h-3.5 items-end gap-[2px] ${active ? '' : 'eq-paused'} ${className}`} aria-hidden="true">
            {[0, 1, 2, 3].map((bar) => (
                <span key={bar} className={`eq-bar block h-full w-[3px] rounded-full ${barClassName}`} />
            ))}
        </span>
    );
}
