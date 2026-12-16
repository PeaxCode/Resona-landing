'use client';

import { useEffect, useRef, useState } from 'react';

type RevealProps = {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    as?: 'div' | 'section' | 'li';
};

export default function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }: RevealProps) {
    const ref = useRef<HTMLElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '0px 0px -6% 0px', threshold: 0 },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <Tag
            ref={ref as React.Ref<never>}
            data-visible={visible}
            className={`reveal ${className}`}
            style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
        >
            {children}
        </Tag>
    );
}
