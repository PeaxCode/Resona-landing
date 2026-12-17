import CTASection from '@/components/CTASection';
import Comparison from '@/components/Comparison';
import DayTimeline from '@/components/DayTimeline';
import FAQSection from '@/components/FAQSection';
import FeatureGrid from '@/components/FeatureGrid';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import Marquee from '@/components/Marquee';
import ModesSection from '@/components/ModesSection';
import MoodPadStudio from '@/components/MoodPadStudio';
import Nav from '@/components/Nav';
import PlayerBar from '@/components/PlayerBar';
import SoundWorlds from '@/components/SoundWorlds';

export default function Home() {
    return (
        <div className="flex flex-1 flex-col">
            <Nav />
            <main className="flex-1">
                <Hero />
                <Marquee />
                <ModesSection />
                <MoodPadStudio />
                <DayTimeline />
                <HowItWorks />
                <SoundWorlds />
                <FeatureGrid />
                <Comparison />
                <FAQSection />
                <CTASection />
            </main>
            <Footer />
            <PlayerBar />
        </div>
    );
}
