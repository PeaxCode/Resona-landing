import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { STEPS } from '@/lib/content';

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="relative border-y border-divider bg-surface/40">
            <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
                <Reveal>
                    <SectionHeading
                        eyebrow="HOW IT WORKS"
                        title="Not a playlist. A live mix, tuned to you."
                        description="From your first tap to a saved preset in under a minute."
                    />
                </Reveal>

                <ol className="relative mt-16 grid gap-6 md:grid-cols-3">
                    <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" />
                    {STEPS.map((step, index) => (
                        <Reveal as="li" key={step.number} delay={index * 120} className="relative">
                            <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-bg font-mono text-lg font-semibold text-accent-bright">
                                {step.number}
                            </span>
                            <h3 className="mt-7 text-xl font-bold">{step.title}</h3>
                            <p className="mt-3 max-w-sm leading-relaxed text-text/60">{step.description}</p>
                        </Reveal>
                    ))}
                </ol>
            </div>
        </section>
    );
}
