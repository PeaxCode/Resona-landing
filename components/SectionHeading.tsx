type SectionHeadingProps = {
    eyebrow: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    align?: 'left' | 'center';
    className?: string;
};

export default function SectionHeading({ eyebrow, title, description, align = 'left', className = '' }: SectionHeadingProps) {
    const centered = align === 'center';

    return (
        <div className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''} ${className}`}>
            <p className="text-xs font-semibold tracking-[0.3em] text-accent-2">{eyebrow}</p>
            <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-text sm:text-5xl sm:leading-[1.05]">
                {title}
            </h2>
            {description && <p className="mt-5 text-pretty text-lg leading-relaxed text-text/60">{description}</p>}
        </div>
    );
}
