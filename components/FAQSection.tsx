import { PlusIcon } from '@/components/icons';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { FAQ } from '@/lib/content';

export default function FAQSection() {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
    };

    return (
        <section id="faq" className="mx-auto grid max-w-7xl scroll-mt-20 gap-12 px-5 py-28 sm:px-8 sm:py-36 lg:grid-cols-[0.8fr_1.2fr]">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <Reveal>
                <SectionHeading
                    eyebrow="FAQ"
                    title="Questions, answered."
                    description="Anything else? The app has a help section, and we read every message."
                />
            </Reveal>

            <Reveal delay={100} className="divide-y divide-divider border-y border-divider">
                {FAQ.map((item) => (
                    <details key={item.q} className="group py-2">
                        <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-lg font-semibold transition-colors hover:text-accent-bright">
                            {item.q}
                            <PlusIcon className="faq-icon h-5 w-5 shrink-0 text-text/50 transition-transform duration-300" />
                        </summary>
                        <p className="max-w-2xl pb-6 leading-relaxed text-text/60">{item.a}</p>
                    </details>
                ))}
            </Reveal>
        </section>
    );
}
