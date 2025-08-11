import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Benefits from '@/components/Benefits';
import Pricing from '@/components/Pricing';
import CoachBio from '@/components/CoachBio';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Payment from '@/components/Payment';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/sonner';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Pricing />
        <CoachBio />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <Payment />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </>
  );
}